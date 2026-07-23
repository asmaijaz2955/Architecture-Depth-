# Architecture

This document is the actual point of this repo: not "here's an app with
three roles," but "here's how I'd structure a multi-role mobile product so
that separate teams can build and ship their part of it without constantly
touching each other's code."

## 1. The problem this is solving

A product like an education platform with student / instructor / counselor
roles tends to grow the same way, badly, if nobody draws boundaries early:

- **Screen bloat.** One `HomeScreen.tsx` accretes `if (role === 'student')`
  branches until it's unreadable and untestable.
- **Accidental coupling.** A component built for the instructor dashboard
  quietly starts getting reused (and modified) by the counselor screens,
  and now nobody can change it without checking every consumer.
- **No clear owner.** When everything lives in one flat `screens/` folder,
  it's not obvious whose job it is to review a change to the roster screen,
  or who's on the hook when it breaks.
- **Permission logic scattered ad hoc.** "Can this role see this thing"
  checks get copy-pasted inline wherever someone happens to need one, with
  no single source of truth for what each role can actually do.

None of this shows up in a two-screen demo. It shows up at the point where
three different squads are all shipping features into the same app on
overlapping timelines — which is exactly the situation a multi-role product
is in from fairly early on.

## 2. The pattern

```
┌─────────────────────────────────────────────────────────┐
│ apps/mobile  (the shell — thin, and stays thin)          │
│                                                           │
│   src/App.tsx: builds MODULES = [studentModule,            │
│            instructorModule, counselorModule]              │
│            and renders <RootShell modules={MODULES} />     │
└───────────────────────────┬───────────────────────────────┘
                             │  (the shell only ever imports
                             │   RoleModule descriptors — never
                             │   another package's screens)
┌───────────────────────────▼───────────────────────────────┐
│ packages/core  (shared, cross-cutting, owned by a platform │
│ team)                                                       │
│                                                              │
│  theme/    ui/       auth/         rbac/    api/  navigation/│
│  tokens   Button,   AuthContext,   can()    apiClient RootShell│
│           Card, …   RoleSwitcher                              │
└───────────────────────────┬────────────────────────────────┘
                             │ RootShell reads the signed-in
                             │ user's role and mounts the
                             │ matching module's Navigator
        ┌────────────────────┼────────────────────┐
        ▼                    ▼                    ▼
┌───────────────┐   ┌──────────────────┐  ┌───────────────────┐
│feature-student │   │feature-instructor│  │feature-counselor  │
│                │   │                  │  │                   │
│ StudentNavigator│  │InstructorNavigator│ │CounselorNavigator │
│ 3 screens       │  │ 3 screens         │  │ 3 screens         │
│ exports         │  │ exports           │  │ exports           │
│ studentModule   │  │ instructorModule  │  │ counselorModule   │
└────────────────┘   └──────────────────┘  └───────────────────┘
```

The rule that makes this work: **feature packages depend only on `core`,
never on each other.** If `feature-instructor` needs something
`feature-counselor` has, that thing belongs in `core`, not in a
cross-import between feature packages. That one rule is what keeps three
teams from ending up entangled.

### The composition seam: `RoleModule`

```ts
// packages/core/src/moduleRegistry.ts
export type RoleModule = {
  role: Role;
  displayName: string;
  Navigator: ComponentType;
};
```

Every feature package exports exactly one of these
(`packages/feature-student/src/index.ts` exports `studentModule`, etc).
`RootShell` (`packages/core/src/navigation/RootShell.tsx`) takes an array of
them, looks at the signed-in user's role, and renders that module's
`Navigator` inside a single `NavigationContainer`. `RootShell` itself never
imports a feature package — it only knows the `RoleModule` shape. Adding a
fourth role means: build `feature-parent`, export a `parentModule`, add it
to the array in `apps/mobile/src/App.tsx`. Nothing inside `core` or the other
three feature packages changes.

### RBAC as a first-class, testable thing

`packages/core/src/rbac/can.ts` is a plain `can(role, action): boolean`
lookup table (see `can.test.ts` for the unit tests). It's used inside
screens for permission-*aware UI*, not just permission-aware *routing* —
e.g. `feature-instructor`'s `DashboardScreen` renders a locked-state card
instead of silently hiding the "counselor notes" section, so the gate is
visible when you run the app, not just a code-review detail. The point:
authorization logic lives in one importable, unit-testable place instead of
being reinvented per screen.

## 3. Team ownership mapping

This is the part that's actually about *leading a team*, not just writing
code:

| Package | Owned by | Can ship independently? |
|---|---|---|
| `packages/core` | Platform/infra team | No — changes here are cross-cutting by definition and need the other teams' sign-off (it's the shared contract) |
| `apps/mobile` | Platform/infra team | Rarely changes — adding a role is the main reason to touch it |
| `packages/feature-student` | Student squad | Yes, as long as it only imports from `core` |
| `packages/feature-instructor` | Instructor squad | Yes, same condition |
| `packages/feature-counselor` | Counselor/support squad | Yes, same condition |

In practice this means: the student squad can add a new screen, change
their navigator's tab order, or restructure their own mock data, and open a
PR that CI can verify (lint/typecheck/test) without needing a review from
whoever owns the counselor screens. The only PRs that need cross-team
review are ones touching `core` — which is exactly the set of changes that
*should* get wider review, since they affect everyone.

## 4. What's deliberately not built here, and why

Being explicit about scope cuts is part of the design, not a gap I didn't
notice:

- **Literal micro-frontend / Module Federation.** The original ask for this
  repo used that phrase. What's built here is the RN-idiomatic architectural
  equivalent — independent modules composed at one seam — using a Yarn
  workspaces monorepo, not literal runtime-loaded remote bundles. True
  Module Federation for React Native exists via
  [Re.Pack](https://re-pack.dev) (a Webpack-based Metro replacement) and
  would let each `feature-*` package ship as an independently deployable
  bundle — updatable without an app-store review, and buildable/releasable
  on its own CI pipeline. That's a real, heavier next step: it changes the
  bundler, the native build config, and how you reason about shared
  dependencies (they'd need to be federated "shared" modules with version
  negotiation). Worth doing once a feature module's release cadence
  actually needs to be decoupled from the app's; not worth the setup risk
  and reduced verifiability for a demo repo.
- **Nx or Turborepo.** At three feature packages, plain Yarn workspaces is
  simpler to read and has nothing extra to configure. Once this monorepo
  has enough packages that `yarn test`/`yarn typecheck` running everything
  on every change gets slow, Turborepo's task-level caching (skip re-running
  a package's tests if nothing it depends on changed) is the natural next
  addition — it layers on top of the existing workspace structure rather
  than replacing it.
- **Detox E2E.** Reserved for a separate, dedicated testing-strategy repo
  (Jest + React Native Testing Library + Detox + a real CI matrix with
  macOS runners). Bundling that project's whole scope into this one would
  dilute both. This repo's tests are unit + component level: RBAC logic,
  one shared component, and a render-smoke-test per feature module's
  navigator.
- **A real backend / persisted auth.** `packages/core/src/api/apiClient.ts`
  is a one-method stand-in (`get(path, mockData)` that resolves after a
  short delay) — the point is to prove that features call through one
  seam, not to build a networking layer. Swapping in a real HTTP client
  means changing this one file, not every screen.

## 5. How to run it

See `README.md`.
