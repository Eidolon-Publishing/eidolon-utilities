/** Locate only combatants belonging to the token being transferred. */
export function getTeleportCombatants(token, combats = []) {
	const matches = [];
	for (const combat of combats) {
		const ids = Array.from(combat.combatants).filter((combatant) => {
			const sceneId = combatant.sceneId ?? combat.scene?.id ?? combat.scene;
			return sceneId === token.parent.id && combatant.tokenId === token.id;
		}).map((combatant) => combatant.id);
		if (ids.length) matches.push({ combat, ids });
	}
	return matches;
}
