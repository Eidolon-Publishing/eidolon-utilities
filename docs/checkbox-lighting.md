# Checkbox lighting controls

Eidolon's criteria engine owns authored light configuration. MATT checkboxes supply a visibility override through the existing hidden-light provider; they do not change the Scene's Lights criterion or overwrite light presets.

## Authoring contract

- Control Tiles carry `Checkbox`, `Tile`, `Settings`, and `Toggleable Lights` tags. MATT's `variables.state` is authoritative: only `unchecked` adds an override.
- `All` is a master marker, never a light selection tag. An unfiltered master has those four control tags plus `All` and its optional `Checked`/`Unchecked` display tag. It hides all criteria-managed AmbientLights in its Scene.
- Any additional tags remain exact, case-sensitive, all-tags-required filters. Existing `All, Light, Toggleable` controls therefore retain their legacy restricted scope. Authors migrating a master to all managed lights must remove those old filters explicitly.
- Individual group controls retain their filters (for example `Light, Toggleable, Interior`). A group without filters is ignored, not promoted to a master.
- Lights tagged `Disable Automation` or `Settings` are excluded from checkbox overrides. These exclusions do not disable ordinary criteria evaluation.
- Both direct `presets` and `lightCriteria` remain supported. Lights without a supported criteria base are not changed by this convention.

When a control changes, call `criteria.applyState({}, triggeringTile.parent)` through the existing module API. This serializes a refresh with criteria changes, recomputes the current authored state, and applies checkbox overrides. Releasing an override restores authored visibility, including ambience under a No Lights variant. It does not force every light on. Group controls remain independent of the master; MATT may separately coordinate their checked state.

The adapter must use the triggering TileDocument's parent Scene. Looking at `canvas.scene` or the viewed Scene can target the wrong document during remote execution. Hidden-light providers now receive that same Scene argument; existing zero-argument providers continue to work.

Errors from queued criteria updates propagate to the awaiting caller, including permission failures, without leaving an additional unhandled cleanup rejection. Subsequent calls can still run.

## Validation

`npm run test:run -- --maxWorkers=2 --minWorkers=1` covers selection, exclusions, target isolation, backward-compatible provider callbacks, both stored lighting formats, state restoration, repeated refreshes and permission rejection. Run `npm run architecture:check` and `npm run build` for module changes.

Real-host validation must cover MATT execution and persisted Foundry documents on v12, v13 and v14, followed by reload. The criteria-based adapter must not replace a shared legacy macro that still has callers with unmanaged lights; migrate reviewed scenes to the adapter explicitly.
