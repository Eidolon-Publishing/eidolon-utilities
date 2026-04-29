export function appendInteractionOptions(section, config) {
	const optionsHeading = document.createElement("div");
	optionsHeading.classList.add("ti-section-heading");
	const optionsH = document.createElement("h3");
	optionsH.textContent = "Options";
	optionsHeading.appendChild(optionsH);
	section.appendChild(optionsHeading);

	const cursorGroup = document.createElement("div");
	cursorGroup.classList.add("form-group");
	const cursorLabel = document.createElement("label");
	cursorLabel.textContent = "Pointer cursor on hover";
	const cursorCheck = document.createElement("input");
	cursorCheck.type = "checkbox";
	cursorCheck.classList.add("ti-cursor-check");
	cursorCheck.checked = config.cursor ?? false;
	cursorGroup.append(cursorLabel, cursorCheck);
	section.appendChild(cursorGroup);
}

export function appendMacroField(section, config) {
	const macroHint = document.createElement("p");
	macroHint.classList.add("idle-anim__hint");
	macroHint.textContent = "Execute a macro when clicked. Drag a macro here or paste its UUID.";
	section.appendChild(macroHint);

	const macroRow = document.createElement("div");
	macroRow.classList.add("form-group", "ti-macro");

	const macroLabel = document.createElement("label");
	macroLabel.textContent = "Macro";
	macroRow.appendChild(macroLabel);

	const macroInput = document.createElement("input");
	macroInput.type = "text";
	macroInput.classList.add("ti-macro__uuid");
	macroInput.placeholder = "Drag a macro here or paste UUID";
	macroInput.value = config.macro ?? "";
	macroRow.appendChild(macroInput);

	const macroClearBtn = document.createElement("button");
	macroClearBtn.type = "button";
	macroClearBtn.classList.add("ti-macro__clear");
	macroClearBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
	macroClearBtn.title = "Clear macro";
	macroClearBtn.addEventListener("click", () => { macroInput.value = ""; });
	macroRow.appendChild(macroClearBtn);

	bindMacroDrop(macroRow, macroInput);
	section.appendChild(macroRow);
}

export function appendPreviewActions(section) {
	const actions = document.createElement("div");
	actions.classList.add("idle-anim__actions");

	const previewBtn = document.createElement("button");
	previewBtn.type = "button";
	previewBtn.classList.add("idle-anim__preview");
	previewBtn.innerHTML = '<i class="fa-solid fa-play"></i> Preview';

	actions.append(previewBtn);
	section.appendChild(actions);
}

function bindMacroDrop(macroRow, macroInput) {
	macroRow.addEventListener("dragover", (event) => {
		event.preventDefault();
		event.dataTransfer.dropEffect = "link";
	});
	macroRow.addEventListener("drop", (event) => {
		event.preventDefault();
		try {
			const raw = event.dataTransfer.getData("text/plain");
			const data = JSON.parse(raw);
			if (data.type === "Macro" && data.uuid) {
				macroInput.value = data.uuid;
			}
		} catch {
			// Not valid JSON; ignore.
		}
	});
}
