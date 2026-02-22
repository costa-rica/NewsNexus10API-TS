# NewsNexus10API - Type Script

## Overview

This project is the migration of the NewsNexus10API project to TypeScript

## Tests

Testing currently uses Jest, with Supertest for endpoint smoke checks.

1. test suites currently in this repo
- `tests/smoke/app.bootstrap.test.ts`
  - verifies app boot and basic health routes
  - checks `GET /health` returns `200`
  - checks `GET /` returns `200`
- `tests/middleware/globalSecurity.test.ts`
  - verifies input sanitization behavior for params, query, and body
  - checks protection logic for script/traversal style input
- `tests/middleware/fileSecurity.test.ts`
  - verifies safe file and directory path validation helpers
  - checks valid and invalid extension/path cases
- `tests/middleware/rateLimiting.test.ts`
  - verifies rate limiting behavior for login attempts
  - checks that repeated failed calls are blocked with `429`

2. run all tests
- command: `npm test`

3. run endpoint smoke tests only
- command: `npm run test:endpoints`

4. run smoke + middleware tests together
- command: `npm test -- --testPathPatterns="tests/smoke|tests/middleware"`

5. test file organization
- all tests are stored under root `/tests`
- helper utilities are under `/tests/helpers`
- migration adds new domain tests incrementally (users, articles, reports, analysis, admin)
