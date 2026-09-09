# Teleport compatibility and verification

Eidolon keeps its v12/v13 transport separate from native v14 placement and movement. Elevator and directional Region behaviors use the shared transport boundary; no author data migration or additional player control is required for this fix.

## Native behavior

- A destination Region's single Level is authoritative. A same-scene Region spanning several Levels can retain the token's current Level. An ambiguous cross-scene destination is rejected before writes; the author must assign its destination Region to one Level.
- Elevators land at a finite authored Region bottom, including descending trips. An ephemeral landing plane supplies that constraint to core without altering the persisted Region. Unbounded elevators and directional teleports use core's depth-aware elevation clamping. Random placement and snapping remain enabled; existing allowance for occupied destinations is retained.
- Same-scene movement uses core Region teleportation. Cross-scene movement uses core's non-persisting placement API, then confirms destination creation and combat reference updates before deleting the origin. Vetoed/partial combat updates and vetoed origin deletion restore references and remove the staged destination when recovery succeeds.
- A cross-scene token in combat is executed by an eligible GM, since players cannot update Combatant scene/token references. Other executor selection and confirmation behavior is unchanged. The requesting player follows the destination scene and Level; unrelated views are left alone.
- Concurrent native requests for one token share the in-flight operation. Completion is checked against actual destination membership. View synchronization errors are reported separately from completed document movement.

Unknown write outcomes and failed recovery retain potentially necessary token copies and report both UUIDs. This is explicit recovery within a live session; it does not provide a persistent recovery journal or promise automatic resumption after a browser crash. Do not blindly retry a transfer reported as requiring review.

## Why cross-scene transfer owns combat continuity

The 14.367 real-host probe found that core Region teleport left a scene-bound Combatant pointing at the original scene/token. It also found that a `preUpdateCombatant` hook veto could be omitted from a native modification batch while token creation/deletion still proceeded. Eidolon therefore confirms each required reference change while retaining the origin, and compensates before removing that origin on a rejected step. It does not patch Foundry internals or introduce build-specific monkey patches.

Core API references: https://foundryvtt.com/api/v14/classes/foundry.documents.RegionDocument.html and https://foundryvtt.com/api/v14/functions/foundry.documents.modifyBatch.html . The licensed 14.367 runtime and real cancellation probe are the authority for the observed behavior above.

## Repeatable checks

Run in the module repository, gently:

```sh
nice -n 10 npm run test:run -- --maxWorkers=2 --minWorkers=1
nice -n 10 npm run architecture:check
nice -n 10 npm run build
```

Install that build, compatible Tagger/MATT versions and a system with an Actor type in an isolated licensed host. The runtime harness verifies the exact world, runtime and served bundle hash before creating fixtures. It enables the three module dependencies if necessary and retains named synthetic scenes, Actors, a player user and a combat for inspection. The player test expects ordinary PLAYER permissions without token creation/deletion. It does not touch production worlds or publish anything when pointed at the documented isolated test host.

```sh
FOUNDRY_TEST_URL=http://127.0.0.1:30024 \
FOUNDRY_TEST_WORLD=tower-target-v14-367 \
FOUNDRY_TEST_VERSION=14.367 \
FOUNDRY_TEST_OUTPUT=/tmp/eidolon-transport-v14.json \
nice -n 10 node scripts/verify-teleport-runtime.mjs

FOUNDRY_TEST_REPORT=/tmp/eidolon-transport-v14.json \
FOUNDRY_EVENT_OUTPUT=/tmp/eidolon-movement-v14.json \
nice -n 10 node scripts/verify-teleport-movement-events.mjs
```

Optional GM credentials: `FOUNDRY_TEST_GM` (defaults to `Gamemaster`) and `FOUNDRY_TEST_PASSWORD`. Use corresponding explicit host/world/version values for v12 and v13. Run once per host at a time and use distinct output paths. The event probe requires a passing transport report; it tests grid-aligned cardinal direction filtering, automatic elevator entry and forced-arrival loop prevention. The ordinary transport probe covers up/down travel, destination rejection, cross-scene ID collisions/combat continuity, reload, owning-player movement and GM execution/player following. The v14 probe additionally verifies native Level selection and a vetoed combat update with recovery.

These are synthetic transport/behavior checks. They do not qualify every Eidolon subsystem or the complete tower package. The module manifest remains verified for v13 until broader v14 module qualification is complete.

## 2026-09-09 verification record

Pending source work was committed first as `5351cab`; the teleport fix was developed directly in the module folder. The legacy transport is byte-identical to that baseline except its exported function name. All 741 unit tests, the architecture guard, build, script syntax checks and `git diff --check` passed.

| Exact runtime | System | Transport checks | Movement-event checks |
| --- | --- | ---: | ---: |
| 12.331 | dnd5e 3.3.1 | 13 passed | 5 passed |
| 13.350 | variant-hub-test 0.0.1 | 13 passed | 5 passed |
| 14.367 | dnd5e 5.3.3 | 17 passed | 5 passed |

All three hosts served the verified bundle SHA-256 `c409936a23cdb2a29a2346799f617bcdcdc2fba59f6bf0fc8f46347f7e249e6d`. Transport reports recorded no uncaught page errors. The v14 rejection checks cover destination creation, combat update and origin deletion vetoes. The event checks cover cardinal entry filtering, directional exit, elevator activation and forced-arrival loop prevention.

Private reports, logs and their hash index are retained in `/home/talanor/projects/talanor/foundry-variant-hub/.tmp/worktrees/scene-compatibility/.tmp/eidolon-teleport-2026-09-09`. Local dependency installation required `npm ci --ignore-scripts --no-bin-links --no-audit --no-fund` because the module's mounted filesystem does not support executable symlinks. The probes use the installed Chromium channel; neither package manifests nor the lockfile changed.
