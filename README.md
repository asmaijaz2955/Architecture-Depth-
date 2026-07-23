# Cohort

A React Native architecture demo: one app, three completely different
experiences (student / instructor / counselor), built as a Yarn workspaces
monorepo with a shared core and independently-ownable per-role feature
modules.

This exists to demonstrate how you'd structure a multi-tenant, multi-role
mobile app so that separate teams can own separate parts of it without
stepping on each other — not to be a real product. There's no backend; all
data is mocked. See **`ARCHITECTURE.md`** for the actual design write-up
(the main point of this repo), and for what's deliberately *not* built here
and why.

## Repo layout

```
apps/mobile/          the RN app shell — registers the 3 role modules, nothing else
packages/
  core/               theme, base UI kit, mocked auth, RBAC, API client, RootShell
  feature-student/    student role: Dashboard, Progress, Messages
  feature-instructor/ instructor role: Dashboard, Roster, Session notes
  feature-counselor/  counselor role: Caseload, Student detail, Referrals
```

## Running it

```sh
yarn install
cd apps/mobile/ios && bundle install && bundle exec pod install && cd ../../..   # iOS only
yarn start      # Metro
yarn ios        # or: yarn android
```

On launch you'll see a role picker (there's no real backend, so "signing in"
just means picking one of three fixed demo users). Pick a role to see that
role's feature module mount; use the "Sign out" button on that module's
first tab to go back to the picker and try another role.

## Everyday commands

```sh
yarn lint         # eslint across the whole monorepo
yarn typecheck    # tsc --noEmit in every workspace package
yarn test         # jest across every workspace package (root jest.config.js
                   # uses Jest's "projects" feature to run each package's
                   # own jest config)
```

Each package/app also has its own `lint`/`typecheck`/`test` scripts if you
want to run just one, e.g. `yarn workspace feature-student test`.

CI (`.github/workflows/ci.yml`) runs `lint` + `typecheck` + `test` on every
push/PR. No native build or E2E in CI — see `ARCHITECTURE.md` for why.
