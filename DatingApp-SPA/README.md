# DatingApp SPA

Use Node 22.12+ on the 22.x line or Node 24. Run `npm ci` in this directory.

- `npm start` serves the development app on http://127.0.0.1:4200/ and connects to http://localhost:55314/api/.
- `npm run build` creates the production site in `dist/DatingApp-SPA`. Serve it at the origin root and route `/api/` to the backend.
- `npm run lint` checks TypeScript with ESLint.
- `npm test -- --watch=false --browsers=ChromeHeadless` runs Jasmine in Chrome.
- `npx playwright install chromium` installs the browser for `npm run e2e`. Alternatively, set `CHROME_BIN` to a local Chromium executable. Playwright starts its own development server.

## Dependency verification

Run `npm audit --package-lock-only --audit-level=high` for the CI threshold and `npm audit --omit=dev` for the production tree.
Use `npm ls cross-spawn webpack-dev-middleware tar` to inspect installed paths.
Angular's application builder removes the legacy webpack development middleware.
The tar override keeps pacote and node-gyp on a patched release while their dependency ranges still select tar 7. Recheck it when upgrading the CLI.
