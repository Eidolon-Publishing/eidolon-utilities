import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SCRIPT_ROOT = path.join(ROOT, "scripts");

const ALLOWED_VIOLATIONS = [
];

const IMPORT_RE =
	/import\s+[^"']*?from\s+["']([^"']+)["']|import\s+["']([^"']+)["']|import\s*\(\s*["']([^"']+)["']\s*\)/g;
const RUNTIME_CONSOLE_OUTPUT_RE = /\bconsole\.(log|debug|dir|group|groupCollapsed|groupEnd|warn|error)\s*\(/;
const HOOK_REGISTRATION_RE = /\bHooks\.(on|once)\s*\(/;
const HOOK_GUARD_RE = /\bcreateHookRegistrationGuard\b/;

function listJavaScriptFiles(dir) {
	const files = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...listJavaScriptFiles(fullPath));
		} else if (entry.isFile() && entry.name.endsWith(".js")) {
			files.push(fullPath);
		}
	}
	return files;
}

function toRepoPath(filePath) {
	return path.relative(ROOT, filePath).split(path.sep).join("/");
}

function getLayer(filePath) {
	const parts = toRepoPath(filePath).split("/");
	if (parts.includes("views")) return "view";
	if (parts.includes("ui")) return "ui";
	if (parts.includes("controllers")) return "controller";
	if (parts.includes("model")) return "model";
	if (parts.includes("core")) return "core";
	return "other";
}

function resolveImport(fromFile, specifier) {
	if (!specifier.startsWith(".")) return null;

	const base = path.normalize(path.join(path.dirname(fromFile), specifier));
	const candidates = [
		base,
		`${base}.js`,
		path.join(base, "index.js"),
	];

	return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) ?? null;
}

function isBoundaryViolation(fromLayer, toLayer) {
	if (fromLayer !== "core" && fromLayer !== "model") return false;
	return toLayer === "ui" || toLayer === "view" || toLayer === "controller";
}

function violationKey({ from, to }) {
	return `${from} -> ${to}`;
}

function collectViolations() {
	const violations = [];
	for (const file of listJavaScriptFiles(SCRIPT_ROOT)) {
		const source = fs.readFileSync(file, "utf8");
		for (const match of source.matchAll(IMPORT_RE)) {
			const specifier = match[1] ?? match[2] ?? match[3];
			const target = resolveImport(file, specifier);
			if (!target) continue;

			const fromLayer = getLayer(file);
			const toLayer = getLayer(target);
			if (!isBoundaryViolation(fromLayer, toLayer)) continue;

			violations.push({
				from: toRepoPath(file),
				to: toRepoPath(target),
				fromLayer,
				toLayer,
			});
		}
	}
	return violations;
}

function collectRuntimeConsoleOutputViolations() {
	const violations = [];
	for (const file of listJavaScriptFiles(SCRIPT_ROOT)) {
		const source = fs.readFileSync(file, "utf8");
		const lines = source.split(/\r?\n/);
		for (let index = 0; index < lines.length; index += 1) {
			if (!RUNTIME_CONSOLE_OUTPUT_RE.test(lines[index])) continue;
			violations.push({
				file: toRepoPath(file),
				line: index + 1,
				source: lines[index].trim(),
			});
		}
	}
	return violations;
}

function isFeatureRegistrationFile(file) {
	const repoPath = toRepoPath(file);
	return /^scripts\/[^/]+\/(?:index|hooks)\.js$/.test(repoPath);
}

function collectHookGuardViolations() {
	const violations = [];
	for (const file of listJavaScriptFiles(SCRIPT_ROOT)) {
		if (!isFeatureRegistrationFile(file)) continue;
		const source = fs.readFileSync(file, "utf8");
		if (!HOOK_REGISTRATION_RE.test(source)) continue;
		if (HOOK_GUARD_RE.test(source)) continue;
		violations.push(toRepoPath(file));
	}
	return violations;
}

const violations = collectViolations();
const consoleOutputViolations = collectRuntimeConsoleOutputViolations();
const hookGuardViolations = collectHookGuardViolations();
const allowedByKey = new Map(ALLOWED_VIOLATIONS.map((entry) => [violationKey(entry), entry]));
const violationsByKey = new Map(violations.map((entry) => [violationKey(entry), entry]));

const newViolations = violations.filter((entry) => !allowedByKey.has(violationKey(entry)));
const staleAllowlist = ALLOWED_VIOLATIONS.filter((entry) => !violationsByKey.has(violationKey(entry)));
const allowedDebt = violations.filter((entry) => allowedByKey.has(violationKey(entry)));

if (allowedDebt.length > 0) {
	console.log(`Architecture guard: ${allowedDebt.length} allowed boundary debt item(s):`);
	for (const entry of allowedDebt) {
		const allowed = allowedByKey.get(violationKey(entry));
		console.log(`  - ${entry.fromLayer}->${entry.toLayer}: ${entry.from} -> ${entry.to}`);
		console.log(`    ${allowed.reason}`);
	}
}

if (newViolations.length > 0) {
	console.error("\nArchitecture guard failed: new core/model upward dependencies found.");
	for (const entry of newViolations) {
		console.error(`  - ${entry.fromLayer}->${entry.toLayer}: ${entry.from} -> ${entry.to}`);
	}
}

if (staleAllowlist.length > 0) {
	console.error("\nArchitecture guard failed: stale allowlist entries found.");
	for (const entry of staleAllowlist) {
		console.error(`  - ${entry.from} -> ${entry.to}`);
	}
}

if (consoleOutputViolations.length > 0) {
	console.error("\nArchitecture guard failed: raw runtime console output calls found.");
	for (const entry of consoleOutputViolations) {
		console.error(`  - ${entry.file}:${entry.line} ${entry.source}`);
	}
	console.error("Use the shared logger from scripts/common/observability/logger.js instead.");
}

if (hookGuardViolations.length > 0) {
	console.error("\nArchitecture guard failed: unguarded feature hook registration files found.");
	for (const file of hookGuardViolations) {
		console.error(`  - ${file}`);
	}
	console.error("Use createHookRegistrationGuard from scripts/common/foundry/hook-registration.js.");
}

if (
	newViolations.length > 0
	|| staleAllowlist.length > 0
	|| consoleOutputViolations.length > 0
	|| hookGuardViolations.length > 0
) {
	process.exitCode = 1;
} else {
	console.log("Architecture guard passed: MVC boundaries, hook guards, and runtime logging policy are clean.");
}
