# ChessLens

Free-tier Next.js chess game review. Import PGN or recent public Chess.com/Lichess games, replay, save locally, export PGN, and run Stockfish in a browser worker.

## Local setup
Use Node.js 22 and run `npm install`, `npm run build`, then `npm start`. The build stages Stockfish 17.1 lite single-threaded JS/WASM assets in public/engine. For development run `node scripts/engine.cjs` before `npm run dev`.

## Review
Load a PGN, select Analyze game, and navigate the evaluation graph or move list. Evaluations are White-relative, depth 12. Classifications and accuracy are heuristic, not official Chess.com metrics. Saved games and result statistics are local to this browser. PGN export preserves the parsed game.

Gemini coaching is optional. Supply a key in the password field when requesting coaching; it is sent to the server for the request, not saved in the library. Never commit keys. Public game imports depend on provider availability.

## Verification checklist
- Build and start; open the home page.
- Analyze the sample Scholar's Mate; verify the final position is mate and the graph has eight positions.
- Load a custom FEN PGN and verify the starting board.
- Save a game twice; verify deduplication and result counts after reload.
- Export PGN and reimport it.
- Try public imports for both providers and an invalid username.
- Verify optional coaching with a valid key and graceful errors without one.

## Hosting
Render free web service: build `npm install && npm run build`, start `npm start`. No database required. Free services may cold-start.
