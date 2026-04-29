export function canControlTime(gameObj = globalThis.game) {
  return Boolean(gameObj?.user?.isGM && gameObj.user.active !== false);
}

export function isCombatDocumentActive(combat, gameObj = globalThis.game) {
  if (!combat) return false;
  if (combat.active === true) return true;
  if (combat.active === false) return false;

  const active = gameObj?.combats?.active;
  if (active?.id === combat.id) return true;

  if (gameObj?.combat?.id === combat.id) {
    return gameObj.combat.active ?? true;
  }

  return false;
}

export function hasCombatStarted(combat) {
  if (!combat) return false;
  if (typeof combat.started === "boolean") return combat.started;
  return (combat.round ?? 0) > 0;
}

export function isCombatRunning(gameObj = globalThis.game) {
  const combats = Array.isArray(gameObj?.combats?.contents) ? gameObj.combats.contents : [];
  for (const combat of combats) {
    if (isCombatDocumentActive(combat, gameObj) && hasCombatStarted(combat)) {
      return true;
    }
  }

  const fallback = gameObj?.combat;
  if (fallback && isCombatDocumentActive(fallback, gameObj) && hasCombatStarted(fallback)) {
    return true;
  }

  return false;
}

export function hydrateRoundTracking(processedRounds, gameObj = globalThis.game) {
  processedRounds.clear();
  const combats = Array.isArray(gameObj?.combats?.contents) ? gameObj.combats.contents : [];
  for (const combat of combats) {
    if (combat?.id) {
      processedRounds.set(combat.id, Math.max(combat.round ?? 0, 1));
    }
  }
}

export function resolveCombatRoundChange({ combat, round, processedRounds, secondsPerRound }) {
  const roundValue =
    typeof round === "number" && Number.isFinite(round)
      ? round
      : typeof combat?.round === "number" && Number.isFinite(combat.round)
      ? combat.round
      : 0;

  const effectiveRound = roundValue > 0 ? roundValue : 1;
  const previous = processedRounds.get(combat.id);
  const baseline = previous ? Math.max(previous, 1) : 1;
  const completedRounds = effectiveRound > 1 ? Math.max(effectiveRound - baseline, 0) : 0;

  return {
    effectiveRound,
    completedRounds,
    delta: completedRounds * secondsPerRound
  };
}
