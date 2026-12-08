import { it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { downloadLangpack, engineAllows, LANGPACK_ID } from '../src/langpack.js';

function crc32(buf) {
  let c = ~0;
  for (const b of buf) {
    c ^= b;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function makeZip(entries) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name);
    const raw = Buffer.from(e.data);
    const comp = zlib.deflateRawSync(raw);
    const crc = crc32(raw);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(8, 8);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(name.length, 26);
    const localFull = Buffer.concat([local, name, comp]);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(8, 10);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(comp.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    centrals.push(Buffer.concat([central, name]));
    locals.push(localFull);
    offset += localFull.length;
  }
  const cd = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, eocd]);
}

function vsix(version, engines) {
  return makeZip([{
    name: 'extension/package.json',
    data: JSON.stringify({ name: 'vscode-language-pack-zh-hans', version, engines: { vscode: engines } }),
  }]);
}

const OPEN = 'https://open-vsx.org/api/MS-CEINTL/vscode-language-pack-zh-hans';

function stubFetch(handler) {
  const real = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    return handler(String(url));
  };
  return { calls, restore() { globalThis.fetch = real; } };
}

it('engines caret: 1.131 allows VS Code 1.147, 1.148 does not', () => {
  assert.equal(engineAllows('^1.131.0', '1.147.0'), true);
  assert.equal(engineAllows('^1.128.0', '1.147.0'), true);
  assert.equal(engineAllows('^1.148.0', '1.147.0'), false);
});

it('falls back to the nearest lower engines-compatible pack when exact 1.147.0 is 404', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'czl-fb-'));
  const vendor = path.join(dir, 'vendor');
  await fs.mkdir(vendor);
  await fs.writeFile(path.join(vendor, `${LANGPACK_ID}-1.128.0.vsix`), vsix('1.128.0', '^1.128.0'));
  const stub = stubFetch((u) => {
    if (u.includes('/1.147.0/file/')) return new Response('missing', { status: 404 });
    if (u === OPEN) return Response.json({ allVersions: { latest: 'x', '1.148.0': 'x', '1.131.0': 'x', '1.128.0': 'x' } });
    if (u === `${OPEN}/1.131.0`) return Response.json({ engines: { vscode: '^1.131.0' } });
    if (u === `${OPEN}/1.148.0`) return Response.json({ engines: { vscode: '^1.148.0' } });
    if (u.includes('/1.131.0/file/')) return new Response(vsix('1.131.0', '^1.131.0'));
    if (u.includes('/1.148.0/file/')) return new Response(vsix('1.148.0', '^1.148.0'));
    return new Response('no', { status: 404 });
  });
  const logs = [];
  try {
    const got = await downloadLangpack({
      version: '1.147.0', vscodeVersion: '1.147.0',
      cacheDir: path.join(dir, 'cache'), vendorDir: vendor,
      onLog: (m) => logs.push(m),
    });
    assert.equal(path.basename(got), `${LANGPACK_ID}-1.131.0.vsix`);
    assert.match(logs.join('\n'), /1\.147\.0/);
    assert.match(logs.join('\n'), /1\.131\.0/);
    assert.equal(stub.calls.some((u) => u.includes('/1.148.0/file/')), false);
  } finally {
    stub.restore();
    await fs.rm(dir, { recursive: true, force: true });
  }
});

it('keeps the exact-version path when that language pack exists', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'czl-exact-'));
  const stub = stubFetch((u) => {
    if (u.includes('/1.130.0/file/')) return new Response(vsix('1.130.0', '^1.130.0'));
    throw new Error(`unexpected ${u}`);
  });
  try {
    const got = await downloadLangpack({
      version: '1.130.0', vscodeVersion: '1.130.0',
      cacheDir: path.join(dir, 'cache'), vendorDir: path.join(dir, 'vendor'),
    });
    assert.equal(path.basename(got), `${LANGPACK_ID}-1.130.0.vsix`);
    assert.deepEqual(stub.calls, [`${OPEN}/1.130.0/file/MS-CEINTL.vscode-language-pack-zh-hans-1.130.0.vsix`]);
  } finally {
    stub.restore();
    await fs.rm(dir, { recursive: true, force: true });
  }
});

it('on exact 404 with no compatible fallback, returns null instead of failing the run', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'czl-none-'));
  const stub = stubFetch((u) => {
    if (u.includes('/file/')) return new Response('missing', { status: 404 });
    if (u === OPEN) return Response.json({ allVersions: { '1.148.0': 'x' } });
    if (u === `${OPEN}/1.148.0`) return Response.json({ engines: { vscode: '^1.148.0' } });
    return new Response('missing', { status: 404 });
  });
  const logs = [];
  try {
    const got = await downloadLangpack({
      version: '1.147.0', vscodeVersion: '1.147.0',
      cacheDir: path.join(dir, 'cache'), vendorDir: path.join(dir, 'vendor'),
      onLog: (m) => logs.push(m),
    });
    assert.equal(got, null);
    assert.match(logs.join('\n'), /继续汉化/);
  } finally {
    stub.restore();
    await fs.rm(dir, { recursive: true, force: true });
  }
});

it('network failure without a local compatible pack still throws before install changes', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'czl-net-'));
  const stub = stubFetch(() => { throw new TypeError('fetch failed'); });
  try {
    await assert.rejects(
      downloadLangpack({
        version: '1.147.0', vscodeVersion: '1.147.0',
        cacheDir: path.join(dir, 'cache'), vendorDir: path.join(dir, 'vendor'),
      }),
      /fetch failed/,
    );
  } finally {
    stub.restore();
    await fs.rm(dir, { recursive: true, force: true });
  }
});
