import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import crypto from 'node:crypto';
import zlib from 'node:zlib';

const run = promisify(execFile);
export const LANGPACK_ID = 'ms-ceintl.vscode-language-pack-zh-hans';
const CONFLICT_PATTERNS = [/cursor-language-pack/i, /language-pack-zh/i, /chinese/i];

// 语言包的 engines.vscode 要求 ^<maj>.<min>.0；选和 Cursor 内核 vscodeVersion 同 minor 的版本
export function langpackVersionFor(vscodeVersion) {
  const [maj, min] = String(vscodeVersion).split('.');
  return `${maj}.${min}.0`;
}

export function langpackUrl(version) {
  return `https://open-vsx.org/api/MS-CEINTL/vscode-language-pack-zh-hans/${version}/file/MS-CEINTL.vscode-language-pack-zh-hans-${version}.vsix`;
}

const OPEN_VSX_EXT = 'https://open-vsx.org/api/MS-CEINTL/vscode-language-pack-zh-hans';

// vendorDir：离线分发包里随附的 vsix（<vendorDir>/<id>-<version>.vsix），有就直接用，不联网
// 精确版本在 Open VSX 上 404 时，回退到 engines.vscode 允许当前内核的最近较低语言包（缓存 / 随附 / 远端列表）。
// 返回路径；精确版本缺失且没有安全回退时返回 null（调用方继续汉化，不装语言包）。
// 网络错误、非 404 的 HTTP 错误：若本地也没有兼容回退，仍抛错，避免在不知道精确包是否存在时改安装。
export async function downloadLangpack({ version, cacheDir, vendorDir, vscodeVersion, onLog }) {
  const log = onLog ?? (() => {});
  const target = vscodeVersion || version;
  const exact = await readLocalPack(version, cacheDir, vendorDir);
  if (exact) return exact;

  let exactStatus = null;
  let networkError = null;
  try {
    const res = await fetch(langpackUrl(version));
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      return await writeCache(cacheDir, version, buf);
    }
    exactStatus = res.status;
  } catch (e) {
    networkError = e;
  }

  const missing = exactStatus === 404;
  const fallback = await findCompatibleFallback({ version, target, cacheDir, vendorDir, allowRemote: missing });
  if (fallback) {
    const why = missing
      ? `Open VSX 没有精确版本的语言包 ${version}（HTTP 404）`
      : networkError
        ? `下载精确版本语言包 ${version} 失败（${networkError.message}）`
        : `下载精确版本语言包 ${version} 失败（HTTP ${exactStatus}）`;
    log(`⚠ ${why}，改用 engines 兼容的 ${fallback.version}（不是精确版本 ${version}）`);
    return fallback.path;
  }

  if (missing) {
    log(`⚠ Open VSX 没有语言包 ${version}（HTTP 404），也没有 engines 兼容的回退语言包；继续汉化，VS Code 内置界面可能仍是英文`);
    return null;
  }
  if (networkError) throw networkError;
  throw new Error(`下载语言包失败 ${version}: HTTP ${exactStatus}`);
}

async function readLocalPack(version, cacheDir, vendorDir) {
  const name = `${LANGPACK_ID}-${version}.vsix`;
  const dest = path.join(cacheDir, name);
  try { await fs.access(dest); return dest; } catch {}
  // 随附的 vsix 先拷到缓存目录再用：打包后它在 app.asar 里，Cursor 命令行（外部进程）读不到 asar 内路径
  if (vendorDir) {
    let buf = null;
    try { buf = await fs.readFile(path.join(vendorDir, name)); } catch {}
    if (buf) return writeCache(cacheDir, version, buf);
  }
  return null;
}

async function writeCache(cacheDir, version, buf) {
  const dest = path.join(cacheDir, `${LANGPACK_ID}-${version}.vsix`);
  await fs.mkdir(cacheDir, { recursive: true });
  await fs.writeFile(dest, buf);
  return dest;
}

function parseVersion(v) {
  const m = String(v).trim().match(/^(\d+)\.(\d+)\.(\d+)/);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

function cmpVersion(a, b) {
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

// 与 npm semver 对 ^1.x / ~1.x / >= 的常用子集一致。语言包 engines 形如 ^1.131.0：最低版本，主版本相同即可。
export function engineAllows(engine, vscodeVersion) {
  const target = parseVersion(vscodeVersion);
  if (!target) return false;
  const raw = String(engine ?? '').trim();
  if (!raw || raw === '*') return raw === '*';
  const m = raw.match(/^(\^|~|>=|=)?\s*v?(\d+\.\d+\.\d+)/);
  if (!m) return false;
  const base = parseVersion(m[2]);
  if (!base) return false;
  const op = m[1] || '=';
  const c = cmpVersion(target, base);
  if (op === '^') {
    if (base[0] === 0) return c >= 0 && target[0] === 0 && target[1] === base[1];
    return c >= 0 && target[0] === base[0];
  }
  if (op === '~') return c >= 0 && target[0] === base[0] && target[1] === base[1];
  if (op === '>=') return c >= 0;
  return c === 0;
}

async function readVsixEngines(file) {
  try {
    const buf = await readZipEntry(file, 'extension/package.json');
    if (!buf) return null;
    const pkg = JSON.parse(buf.toString('utf8'));
    return pkg?.engines?.vscode ?? null;
  } catch {
    return null;
  }
}

async function listLocalCandidates(cacheDir, vendorDir) {
  const out = [];
  for (const dir of [cacheDir, vendorDir]) {
    if (!dir) continue;
    let names = [];
    try { names = await fs.readdir(dir); } catch { continue; }
    for (const n of names) {
      const m = n.toLowerCase().match(new RegExp(`^${LANGPACK_ID.replace(/\./g, '\\.')}-(.+)\.vsix$`));
      if (!m) continue;
      out.push({ version: m[1], file: path.join(dir, n), local: true });
    }
  }
  return out;
}

async function listRemoteVersions() {
  const res = await fetch(OPEN_VSX_EXT);
  if (!res.ok) return [];
  const data = await res.json();
  const all = data?.allVersions;
  if (!all || typeof all !== 'object') return [];
  return Object.keys(all).filter((v) => parseVersion(v));
}

async function remoteEngines(version) {
  const res = await fetch(`${OPEN_VSX_EXT}/${version}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data?.engines?.vscode ?? null;
}

// 选 engines 兼容、且版本号不高于请求的精确版本的最近一个。更高版本即使 engines 碰巧允许也不用来冒充。
async function findCompatibleFallback({ version, target, cacheDir, vendorDir, allowRemote }) {
  const requested = parseVersion(version);
  const locals = await listLocalCandidates(cacheDir, vendorDir);
  const scored = [];
  for (const c of locals) {
    const pv = parseVersion(c.version);
    if (!pv || !requested) continue;
    if (cmpVersion(pv, requested) > 0) continue;
    if (c.version === version) continue; // 精确版本已在前面查过
    const engines = await readVsixEngines(c.file);
    if (!engineAllows(engines, target)) continue;
    scored.push({ version: c.version, pv, path: c.file, local: true });
  }
  scored.sort((a, b) => cmpVersion(b.pv, a.pv));
  const bestLocal = scored[0] ?? null;

  if (allowRemote) {
    let remote = [];
    try { remote = await listRemoteVersions(); } catch { remote = []; }
    remote = remote
      .map((v) => ({ v, pv: parseVersion(v) }))
      .filter((x) => x.pv && requested && cmpVersion(x.pv, requested) < 0)
      .sort((a, b) => cmpVersion(b.pv, a.pv));
    for (const { v, pv } of remote) {
      if (bestLocal && cmpVersion(pv, bestLocal.pv) <= 0) break;
      let engines = null;
      try { engines = await remoteEngines(v); } catch { engines = null; }
      if (!engineAllows(engines, target)) continue;
      try {
        const res = await fetch(langpackUrl(v));
        if (!res.ok) continue;
        const buf = Buffer.from(await res.arrayBuffer());
        const dest = await writeCache(cacheDir, v, buf);
        return { version: v, path: dest };
      } catch {
        continue;
      }
    }
  }

  if (!bestLocal) return null;
  // 拷到缓存，外部 CLI 才能读（vendor 可能在 asar 里）
  const buf = await fs.readFile(bestLocal.path);
  const dest = await writeCache(cacheDir, bestLocal.version, buf);
  return { version: bestLocal.version, path: dest };
}

async function readZipEntry(file, entryName) {
  const buf = await fs.readFile(file);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65535); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('not a zip');
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) throw new Error('bad central directory');
    const method = buf.readUInt16LE(off + 10);
    const compSize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const localOff = buf.readUInt32LE(off + 42);
    const name = buf.subarray(off + 46, off + 46 + nameLen).toString('utf8');
    if (name === entryName) {
      const lNameLen = buf.readUInt16LE(localOff + 26);
      const lExtraLen = buf.readUInt16LE(localOff + 28);
      const dataStart = localOff + 30 + lNameLen + lExtraLen;
      const data = buf.subarray(dataStart, dataStart + compSize);
      if (method === 0) return Buffer.from(data);
      if (method === 8) {
        return zlib.inflateRawSync(data);
      }
      throw new Error(`unsupported zip method ${method}`);
    }
    off += 46 + nameLen + extraLen + commentLen;
  }
  return null;
}

async function listDirs(dir) {
  try { return (await fs.readdir(dir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name); }
  catch { return []; }
}

export async function findInstalledLangpack(extensionsDir) {
  const hit = (await listDirs(extensionsDir)).find((n) => n.toLowerCase().startsWith(`${LANGPACK_ID}-`));
  if (!hit) return null;
  // 卸载后目录可能残留（Cursor 下次启动才清理），以 extensions.json 的登记为准
  let registry;
  try { registry = JSON.parse(await fs.readFile(path.join(extensionsDir, 'extensions.json'), 'utf8')); } catch { return path.join(extensionsDir, hit); }
  const entry = registry.find((e) => e.identifier?.id?.toLowerCase() === LANGPACK_ID);
  return entry ? path.join(extensionsDir, entry.relativeLocation ?? hit) : null;
}

// 社区汉化包与官方包同时启用会冲突；只报告，由上层决定
export async function findConflicts(extensionsDir) {
  return (await listDirs(extensionsDir)).filter(
    (n) => !n.toLowerCase().startsWith(`${LANGPACK_ID}-`) && CONFLICT_PATTERNS.some((re) => re.test(n)),
  );
}

const cliArgs = ({ extensionsDir, userDataDir }) => [
  '--extensions-dir', extensionsDir, ...(userDataDir ? ['--user-data-dir', userDataDir] : []),
];

// cliPath：Linux 是 <root>/bin/cursor；Windows/macOS 是 {cmd: Cursor 主程序, args: [out/cli.js], env: {ELECTRON_RUN_AS_NODE: '1'}}
function runCli(cliPath, args, opts) {
  opts = { windowsHide: true, ...opts }; // GUI 外壳没有控制台，避免 Windows 上闪黑框
  if (typeof cliPath === 'string') return run(cliPath, args, opts);
  return run(cliPath.cmd, [...(cliPath.args ?? []), ...args], { ...opts, env: { ...process.env, ...(cliPath.env ?? {}) } });
}

// 用 Cursor 自带 CLI 安装 VSIX：会正确写 extensions.json，比手工解压稳
export async function ensureLanguagePack({ cliPath, extensionsDir, userDataDir, vsixPath }) {
  const existing = await findInstalledLangpack(extensionsDir);
  if (existing) return { installed: false, extensionPath: existing };
  await runCli(cliPath, ['--install-extension', vsixPath, ...cliArgs({ extensionsDir, userDataDir })], { timeout: 120000 });
  const extensionPath = await findInstalledLangpack(extensionsDir);
  if (!extensionPath) throw new Error('语言包安装后未在 extensions 目录找到');
  return { installed: true, extensionPath };
}

// Cursor 主进程启动时只读 <userData>/languagepacks.json 决定用哪个语言包；这份清单由共享进程在
// "启动后"才按已装扩展重建。所以 CLI 刚装完语言包时清单里还没有 zh-cn，第一次重启仍是英文
// （原生菜单等 NLS 文案全英文），要再重启一次才生效。这里照 VS Code LanguagePacksCache 的格式自己登记：
// key = languageId，hash = md5(各扩展 uuid||id + version)，translations[id] = <扩展目录>/<path>。
export async function registerLanguagePack({ userDataDir, extensionPath }) {
  const manifest = JSON.parse(await fs.readFile(path.join(extensionPath, 'package.json'), 'utf8'));
  const id = `${manifest.publisher}.${manifest.name}`.toLowerCase();
  const file = path.join(userDataDir, 'languagepacks.json');
  let packs = {};
  try { packs = JSON.parse(await fs.readFile(file, 'utf8')) ?? {}; } catch {}
  const locales = [];
  for (const loc of manifest.contributes?.localizations ?? []) {
    if (!loc.languageId || !Array.isArray(loc.translations)) continue;
    const key = loc.languageId.toLowerCase();
    const pack = packs[key] ?? { hash: '', extensions: [], translations: {}, label: loc.localizedLanguageName ?? loc.languageName };
    const exts = (pack.extensions ?? []).filter((e) => e.extensionIdentifier?.id?.toLowerCase() !== id);
    exts.push({ extensionIdentifier: { id }, version: manifest.version });
    pack.extensions = exts;
    pack.translations ??= {};
    for (const t of loc.translations) pack.translations[t.id] = path.join(extensionPath, t.path);
    const md5 = crypto.createHash('md5');
    for (const e of exts) md5.update(e.extensionIdentifier.uuid || e.extensionIdentifier.id).update(e.version);
    pack.hash = md5.digest('hex');
    packs[key] = pack;
    locales.push(key);
  }
  if (!locales.length) throw new Error(`语言包没有 localizations 声明：${extensionPath}`);
  await fs.mkdir(userDataDir, { recursive: true });
  await fs.writeFile(file, JSON.stringify(packs));
  return { file, locales };
}

// 卸载时把我们登记的条目撤掉（Cursor 下次启动也会自己重建，这里只是不留指向已删目录的路径）
export async function unregisterLanguagePack({ userDataDir }) {
  const file = path.join(userDataDir, 'languagepacks.json');
  let packs;
  try { packs = JSON.parse(await fs.readFile(file, 'utf8')); } catch { return false; }
  let changed = false;
  for (const [key, pack] of Object.entries(packs ?? {})) {
    const exts = (pack.extensions ?? []).filter((e) => e.extensionIdentifier?.id?.toLowerCase() !== LANGPACK_ID);
    if (exts.length === (pack.extensions ?? []).length) continue;
    // 同一语言即使还有别的扩展，也整条删掉，交给 Cursor 启动时重建（translations 无法按扩展拆分）
    changed = true;
    delete packs[key];
  }
  if (changed) await fs.writeFile(file, JSON.stringify(packs));
  return changed;
}

export async function uninstallLanguagePack({ cliPath, extensionsDir, userDataDir }) {
  await runCli(cliPath, ['--uninstall-extension', LANGPACK_ID, ...cliArgs({ extensionsDir, userDataDir })], { timeout: 120000 });
}

// argv.json 是 JSONC（带注释），用行级正则改 "locale"，不破坏注释
// 末尾的 (?:…)：Cursor 首次启动往只有 locale 的 argv.json 里追加键时，逗号会单独落在下一行，一并去掉
const LOCALE_LINE = /^[ \t]*"locale"[ \t]*:[ \t]*"([^"]*)"[ \t]*,?[ \t]*\r?\n?(?:[ \t]*,[ \t]*\r?\n)?/m;

export async function readLocale(argvPath) {
  try { return (await fs.readFile(argvPath, 'utf8')).match(LOCALE_LINE)?.[1] ?? null; }
  catch { return null; }
}

// 设置/清除 locale，返回之前的值（null 表示原来没设）
export async function setLocale({ argvPath, locale }) {
  let txt;
  try { txt = await fs.readFile(argvPath, 'utf8'); } catch { txt = null; }
  if (txt === null) {
    if (locale === null) return null;
    await fs.mkdir(path.dirname(argvPath), { recursive: true });
    await fs.writeFile(argvPath, `{\n\t"locale": "${locale}"\n}\n`);
    return null;
  }
  const prev = txt.match(LOCALE_LINE)?.[1] ?? null;
  if (prev !== null) txt = txt.replace(LOCALE_LINE, '');
  if (locale !== null) {
    const m = txt.match(/^[ \t]*\{[ \t]*\r?\n/m);
    if (!m) throw new Error(`无法解析 ${argvPath}`);
    const at = m.index + m[0].length;
    const hasKeys = /^[ \t]*"/m.test(txt.slice(at));
    txt = txt.slice(0, at) + `\t"locale": "${locale}"${hasKeys ? ',' : ''}\n` + txt.slice(at);
  }
  await fs.writeFile(argvPath, txt);
  return prev;
}
