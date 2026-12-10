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
test('generated engine worker and WASM are present',()=>{
 const dir='public/engine'; const wrapper=fs.readFileSync(dir+'/stockfish.js','utf8');
 const match=wrapper.match(/importScripts\("\.\/([^"\n]+)"\)/); assert.ok(match);
 assert.ok(fs.statSync(dir+'/'+match[1]).size>0);
 const wasm=fs.readdirSync(dir).filter(f=>f.endsWith('.wasm')); assert.ok(wasm.length>0);
 assert.ok(wasm.some(f=>fs.readFileSync(dir+'/'+f).subarray(0,4).equals(Buffer.from([0,97,115,109]))));
});
