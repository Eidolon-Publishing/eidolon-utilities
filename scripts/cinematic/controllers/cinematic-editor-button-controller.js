export const CINEMATIC_EDITOR_TOOL_NAME = "eidolonCinematicEditor";

export function getSceneControlList(controls) {
	if (Array.isArray(controls)) return controls;
	if (controls instanceof Map) return Array.from(controls.values());
	if (controls && typeof controls === "object") return Object.values(controls);
	return [];
}

export function getPreferredEditorControl(controlList) {
	return controlList.find((control) => control?.name === "tiles")
		?? controlList.find((control) => control?.name === "tokens" || control?.name === "token")
		?? controlList[0]
		?? null;
}

export function hasSceneControlTool(tools, toolName = CINEMATIC_EDITOR_TOOL_NAME) {
	if (Array.isArray(tools)) return tools.some((tool) => tool?.name === toolName);
	if (tools instanceof Map) return tools.has(toolName);
	if (tools && typeof tools === "object") return Object.prototype.hasOwnProperty.call(tools, toolName);
	return false;
}

export function addSceneControlTool(target, tool) {
	const tools = target.tools;
	if (Array.isArray(tools)) tools.push(tool);
	else if (tools instanceof Map) tools.set(tool.name, tool);
	else if (tools && typeof tools === "object") tools[tool.name] = tool;
	else target.tools = [tool];
}

export function registerCinematicEditorButton({
	controls,
	isGM,
	openEditor,
	toolName = CINEMATIC_EDITOR_TOOL_NAME,
} = {}) {
	if (!isGM) return false;

	const list = getSceneControlList(controls);
	if (!list.length) return false;

	const target = getPreferredEditorControl(list);
	if (!target || hasSceneControlTool(target.tools, toolName)) return false;

	addSceneControlTool(target, {
		name: toolName,
		title: "Cinematic Editor",
		icon: "fa-solid fa-film",
		button: true,
		toggle: false,
		visible: true,
		onClick: openEditor,
	});
	return true;
}
