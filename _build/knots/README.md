# 3D knot lessons

Source of `assets/knots/knot-3d.js`, used by the knot guides and the purse part of the silk scarf guide.

- `src/engine/`: rope simulation from behnamazimi/knots (MIT, `LICENSE-knots.txt`), with only the four knots used here. Changed: worker import, colors of the table, step times.
- `src/palomar.ts` and `assets/knots/palomar.json`: from EmircanKartal/knotsofast (MIT, `LICENSE-knotsofast.txt`), redrawn for our player.
- `src/purse.ts`: our own model.

Build: `npm install && npm run typecheck && npm run build`.
