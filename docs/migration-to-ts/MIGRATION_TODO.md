# MIGRATION_TODO

This checklist is organized into migration phases with stop points so we validate build health and API behavior continuously. The goal is to avoid large unverified rewrites and keep each phase shippable.

## 1. Phase 0 - Project bootstrap and test harness

- [x] Initialize Node project files for the TS repo (`package.json`, `.env.example`, `.gitignore`).
- [x] Add TypeScript + Jest toolchain dependencies.
- [x] Add scripts in `package.json`.
- [x] Add `tsconfig.json` with incremental migration settings (`allowJs: true`, `strict: false` initially).
- [x] Add Jest config for TS + Node runtime.
- [x] Keep tests at root in `/tests`.
- [x] Add initial test folders:
- [x] `/tests/smoke`
- [x] `/tests/helpers`
- [x] Add first smoke test file for app boot.

Stop point A - build and test gate

1. Run build test.
- Command: `npm run build`
- Pass condition: TypeScript compiles with no blocking errors.
2. Run Jest test suite.
- Command: `npm test`
- Pass condition: smoke test(s) pass.
3. Run endpoint smoke check.
- Command: `npm run test:endpoints` (or equivalent script using supertest)
- Pass condition: health/index endpoint returns expected status.
- [x] Stop point A completed.

## 2. Phase 1 - App shell migration

- [x] Migrate entry points first:
- [x] `src/server.js` -> `src/server.ts`
- [x] `src/app.js` -> `src/app.ts`
- [x] Add Express request augmentation for `req.user` in a global type file.
- [x] Add centralized env loader with typed config.
- [x] Ensure router mounting works exactly as in JS app.

Stop point B - build and endpoint gate

1. Run build test.
- Command: `npm run build`
- Pass condition: compile success after app shell migration.
2. Run endpoint tests.
- Command: `npm run test:endpoints`
- Pass condition: core routes mount and return non-500 responses on smoke calls.
3. Run regression smoke test.
- Command: `npm test`
- Pass condition: all Phase 0 tests still pass.
- [x] Stop point B completed.

## 3. Phase 2 - Foundational utilities and middleware

- [x] Migrate utility modules with low domain coupling.
- [ ] Migrate middleware:
- [x] `src/middleware/fileSecurity.js`
- [x] `src/middleware/rateLimiting.js`
- [x] `src/middleware/globalSecurity.js`
- [x] Add unit tests for sanitization, file path validation, and rate-limit middleware behavior.

Stop point C - build and middleware endpoint gate

1. Run build test.
- Command: `npm run build`
- Pass condition: migrated middleware compiles.
2. Run focused tests.
- Command: `npm test -- --testPathPatterns="tests/smoke|tests/middleware"`
- Pass condition: middleware tests pass.
3. Run endpoint tests for routes using middleware.
- Command: `npm run test:endpoints`
- Pass condition: authenticated and unauthenticated behaviors still match expectations.
- [x] Stop point C completed.

## 4. Phase 3 - External adapters and news org modules

- [x] Migrate adapters for RSS/XML and remote API calls.
- [x] Add typed response normalizers for external services.
- [x] Migrate Google RSS request/build/store path end to end.
- [x] Add tests for parser behavior and error-path responses.

Stop point D - build and integration endpoint gate

1. Run build test.
- Command: `npm run build`
- Pass condition: all adapter modules compile.
2. Run adapter tests.
- Command: `npm test -- --testPathPatterns="tests/news-orgs|tests/smoke"`
- Pass condition: parser and request-shaping tests pass.
3. Run endpoint tests for Google RSS routes.
- Command: `npm run test:endpoints`
- Pass condition: `/google-rss/make-request` and `/google-rss/add-to-database` test paths pass.
- [x] Stop point D completed.

## 5. Phase 4 - Auth, users, and shared route patterns

- [x] Migrate auth module and users routes.
- [x] Type JWT payload, auth middleware, and request body validators.
- [x] Add tests for register, login, reset-password, and auth failure cases.

Stop point E - build and auth endpoint gate

1. Run build test.
- Command: `npm run build`
- Pass condition: auth and users modules compile.
2. Run auth tests.
- Command: `npm test -- --testPathPatterns="tests/users|tests/smoke"`
- Pass condition: auth and users tests pass.
3. Run endpoint tests.
- Command: `npm run test:endpoints`
- Pass condition: auth-protected routes reject/allow as expected.
- [x] Stop point E completed.

## 6. Phase 5 - SQL-heavy article/report domain

- [x] Migrate `src/modules/queriesSql.js` with explicit row interfaces.
- [x] Migrate `src/routes/articles.js` in slices.
- [x] Migrate `src/routes/reports.js` and report generators.
- [x] Add tests for response contract stability (`articles`).
- [x] Add tests for response contract stability (`reports`).

Stop point F - build and contract endpoint gate

1. Run build test.
- Command: `npm run build`
- Pass condition: SQL-heavy modules compile.
2. Run contract tests.
- Command: `npm test -- --testPathPatterns="tests/articles|tests/reports|tests/smoke"`
- Pass condition: JSON shape assertions pass for key endpoints.
3. Run endpoint tests.
- Command: `npm run test:endpoints`
- Pass condition: target article/report endpoints return expected status and keys.
- [x] Stop point F completed.

## 7. Phase 6 - Analysis and LLM routes

- [x] Migrate `analysis/llm01`, `analysis/llm02`, `analysis/llm04`, `analysis/state-assigner`, and `analysis/deduper` routes.
- [x] Introduce runtime validation for dynamic LLM payloads.
- [x] Type AI key-value mapping logic into discriminated unions.
- [x] Add tests for success and failure payload paths.

Stop point G - build and analysis endpoint gate

1. Run build test.
- Command: `npm run build`
- Pass condition: analysis modules compile without `any` leaks in new code.
2. Run analysis tests.
- Command: `npm test -- --testPathPatterns="tests/analysis|tests/smoke"`
- Pass condition: LLM/state assigner/deduper tests pass.
3. Run endpoint tests.
- Command: `npm run test:endpoints`
- Pass condition: analysis endpoints pass smoke and error-path checks.
- [x] Stop point G completed.

## 8. Phase 7 - Admin DB and generic table operations (last)

- [x] Migrate `src/routes/adminDb.js` and `src/modules/adminDb.js`.
- [x] Add typed table registry for safe `tableName` access.
- [x] Add CSV coercion and validation layer before bulk insert.
- [x] Add tests for backup, import, row CRUD, and table CRUD behaviors.

Stop point H - build and admin endpoint gate

1. Run build test.
- Command: `npm run build`
- Pass condition: admin modules compile.
2. Run admin tests.
- Command: `npm test -- --testPathPatterns="tests/admin|tests/smoke"`
- Pass condition: backup/import/delete tests pass.
3. Run endpoint tests.
- Command: `npm run test:endpoints`
- Pass condition: admin-db endpoint smoke + failure checks pass.
- [x] Stop point H completed.

## 9. Phase 8 - Strictness hardening and cleanup

- [x] Turn on `noImplicitAny`.
- [x] Fix resulting errors.
- [x] Turn on `strictNullChecks`.
- [x] Fix resulting errors.
- [x] Turn on full `strict` mode.
- [x] Remove leftover `.js` files or keep only intentional ones.
- [x] Remove temporary migration shims and dead code.

Stop point I - final gate

1. Run full build.
- Command: `npm run build`
- Pass condition: strict TS compile passes.
2. Run full tests.
- Command: `npm test`
- Pass condition: all tests pass.
3. Run endpoint regression.
- Command: `npm run test:endpoints`
- Pass condition: all endpoint smoke/contract checks pass.
- [x] Stop point I completed.

## 10. Testing directory plan

- [x] Keep root-level test directory as source of truth: `/tests`.
- [ ] Add these folders over time:
- [x] `/tests/smoke`
- [x] `/tests/users`
- [x] `/tests/articles`
- [x] `/tests/reports`
- [x] `/tests/analysis`
- [x] `/tests/admin`
- [x] `/tests/news-orgs`
- [x] `/tests/middleware`
- [x] `/tests/helpers`

## 11. Suggested minimum npm scripts

- [x] `build`: compile TypeScript.
- [x] `test`: run Jest suite.
- [x] `test:watch`: run Jest in watch mode.
- [x] `test:endpoints`: run endpoint smoke/contract tests under `/tests`.
- [x] `dev`: start app in TS dev mode.

## 12. Working agreement for each PR/step

1. Keep changes scoped to one phase or one sub-phase.
2. Convert code and tests together.
3. Do not move to next phase until the current stop point passes.
4. Record any temporary type escape (`unknown`, `as`, `@ts-expect-error`) in PR notes and schedule cleanup before Phase 8.
