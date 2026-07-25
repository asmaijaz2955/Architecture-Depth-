# Cohort

A React Native architecture demo: three separately deployable apps (student /
instructor / counselor), built as a Yarn workspaces monorepo with a shared
core and independently-ownable per-role feature modules.

This exists to demonstrate how you'd structure a multi-tenant, multi-role
mobile product so that separate teams can own separate parts of it — right
down to shipping their own app to their own store listing on their own
schedule — without stepping on each other. There's no backend; all data is
mocked. See **`ARCHITECTURE.md`** for the actual design write-up (the main
point of this repo), and for what's deliberately *not* built here and why.

## Repo layout

```
apps/
  student/            RN app shell for the student role — bundle id com.cohort.student
  instructor/         RN app shell for the instructor role — bundle id com.cohort.instructor
  counselor/          RN app shell for the counselor role — bundle id com.cohort.counselor
packages/
  core/               theme, base UI kit, mocked auth, RBAC, API client, RootShell
  feature-student/    student role: Dashboard, Progress, Messages
  feature-instructor/ instructor role: Dashboard, Roster, Session notes
  feature-counselor/  counselor role: Caseload, Student detail, Referrals
```

Each `apps/*` shell only depends on `core` plus its one matching `feature-*`
package — it's a distinct native project (own Xcode project/scheme, own
Android `applicationId`) that can be built, versioned, and released to the
App Store / Play Store independently of the other two.

## Running it

```sh
yarn install

# pick one:
cd apps/student/ios && bundle install && bundle exec pod install && cd ../../..
cd apps/instructor/ios && bundle install && bundle exec pod install && cd ../../..
cd apps/counselor/ios && bundle install && bundle exec pod install && cd ../../..

yarn start:student      # Metro (or start:instructor / start:counselor)
yarn ios:student        # or android:student (swap :student for :instructor / :counselor)
```

On launch you'll see a single-role sign-in screen (there's no real backend,
so "signing in" just means confirming that role's one fixed demo user).
Use the "Sign out" button on that module's first tab to return to it.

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
