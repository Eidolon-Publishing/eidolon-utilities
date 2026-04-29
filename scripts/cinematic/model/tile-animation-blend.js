import { getAnimationTarget } from "./animation-target.js";
import {
	blendAnimationTargetState,
	captureAnimationTargetState
} from "./animation-target-state.js";

export function captureTileAnimationBlendStart(placeable) {
	const mesh = getAnimationTarget(placeable);
	return {
		blendFrom: captureAnimationTargetState(mesh),
		blendElapsed: 0
	};
}

export function applyTileAnimationBlendFrame({
	placeable,
	blendFrom,
	blendElapsed,
	dt,
	blendFrames,
	logger = console
}) {
	if (!blendFrom) return { blendFrom, blendElapsed };

	const nextElapsed = blendElapsed + dt;
	const t = Math.min(nextElapsed / blendFrames, 1);
	if (t >= 1) {
		const tileId = placeable.document?.id ?? "?";
		logger.log?.(`%c[TileAnimator ${tileId}] blend complete`, "color: #88FF88");
		return { blendFrom: null, blendElapsed: nextElapsed };
	}

	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { blendFrom, blendElapsed: nextElapsed };

	logBlendFrame({ placeable, mesh, blendFrom, blendElapsed: nextElapsed, dt, t, logger });
	blendAnimationTargetState(mesh, blendFrom, t);
	logBlendResult({ mesh, blendElapsed: nextElapsed, dt, logger });

	return { blendFrom, blendElapsed: nextElapsed };
}

function logBlendFrame({ placeable, mesh, blendFrom, blendElapsed, dt, t, logger }) {
	if (blendElapsed > dt * 3) return;
	const tileId = placeable.document?.id ?? "?";
	const frame = Math.round(blendElapsed / dt);
	const eased = 1 - (1 - t) ** 3;
	logger.log?.(
		`  [blend ${tileId} f${frame}] t=${t.toFixed(3)} eased=${eased.toFixed(3)} | behaviour→scale=(${mesh.scale.x.toFixed(4)},${mesh.scale.y.toFixed(4)}) alpha=${mesh.alpha.toFixed(4)} | blendFrom→scale=(${blendFrom.scaleX.toFixed(4)},${blendFrom.scaleY.toFixed(4)}) alpha=${blendFrom.alpha.toFixed(4)}`
	);
}

function logBlendResult({ mesh, blendElapsed, dt, logger }) {
	if (blendElapsed > dt * 3) return;
	logger.log?.(
		`  [blend result] scale=(${mesh.scale.x.toFixed(4)},${mesh.scale.y.toFixed(4)}) alpha=${mesh.alpha.toFixed(4)} pos=(${mesh.position.x.toFixed(2)},${mesh.position.y.toFixed(2)})`
	);
}
