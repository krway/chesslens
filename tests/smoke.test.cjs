const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {Chess}=require('chess.js');

test('PGN replay and export preserve final position',()=>{
 const game=new Chess(); game.loadPgn('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 *');
 assert.equal(game.history().length,6);
 const copy=new Chess(); copy.loadPgn(game.pgn()); assert.equal(copy.fen(),game.fen());
});
test('checkmate is recognized',()=>{
 const game=new Chess(); game.loadPgn('1. f3 e5 2. g4 Qh4# 0-1'); assert.equal(game.isCheckmate(),true);
});
test('generated engine worker and matching WASM are present',()=>{
 const dir='public/engine';
 const worker=fs.readFileSync(dir+'/stockfish.js');
 const original=fs.readdirSync(dir).find(f=>/lite-single.*\.js$/.test(f));
 assert.ok(original,'original worker missing');
 assert.ok(worker.length>0);
 assert.deepEqual(worker,fs.readFileSync(dir+'/'+original));
 const wasm=fs.readdirSync(dir).filter(f=>f.startsWith(original.slice(0,-3))&&f.endsWith('.wasm'));
 assert.ok(wasm.length>0,'matching WASM missing');
 for(const name of wasm){
  const bytes=fs.readFileSync(dir+'/'+name);
  assert.ok(bytes.subarray(0,4).equals(Buffer.from([0,97,115,109])));
  assert.deepEqual(fs.readFileSync(dir+'/stockfish'+name.slice(original.length-3)),bytes);
 }
});
