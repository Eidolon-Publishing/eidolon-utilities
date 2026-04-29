import { escapeHtml } from "../../time-triggers/core/utils.js";
import { resolveAllTargets, validateCinematicDeep } from "../runtime.js";

export function collectCinematicValidationIssues(
	data,
	{ resolveTargets = resolveAllTargets, validate = validateCinematicDeep } = {}
) {
	const { targets, unresolved } = resolveTargets(data);
	const diagnostics = validate(data, targets);

	return [
		...unresolved.map((sel) => ({ path: "targets", level: "warn", message: `Unresolved target: "${sel}"` })),
		...diagnostics,
	];
}

export function buildCinematicValidationDialogContent(issues, { escape = escapeHtml } = {}) {
	const lines = issues.map((diagnostic) => {
		const icon = diagnostic.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation";
		const color = diagnostic.level === "error" ? "#e74c3c" : "#f39c12";
		return `<li style="margin:0.3rem 0"><i class="fa-solid ${icon}" style="color:${color};margin-right:0.3rem"></i><strong>${escape(diagnostic.path)}</strong>: ${escape(diagnostic.message)}</li>`;
	});

	return `<p>${issues.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${lines.join("")}</ul>`;
}

export function validateCinematicFromEditor({
	data,
	DialogClass = globalThis.Dialog,
	notifications = globalThis.ui?.notifications,
	collectIssues = collectCinematicValidationIssues,
} = {}) {
	const issues = collectIssues(data);

	if (issues.length === 0) {
		notifications?.info?.("Cinematic validation passed — no issues found.");
		return { valid: true, issues };
	}

	new DialogClass({
		title: "Cinematic Validation",
		content: buildCinematicValidationDialogContent(issues),
		buttons: { ok: { label: "Close" } },
	}).render(true);
	return { valid: false, issues };
}
