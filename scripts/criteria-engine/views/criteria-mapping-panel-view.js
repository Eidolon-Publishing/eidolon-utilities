function addClassNames(element, classNames) {
  const list = Array.isArray(classNames) ? classNames : [classNames];
  for (const className of list) {
    if (typeof className === "string" && className) {
      element.classList.add(...className.split(/\s+/).filter(Boolean));
    }
  }
}

export function createCriteriaMappingPanelShell({
  fieldsetClasses,
  legendText,
  descriptionText,
  controlsClassName,
  buttonClassName,
  statusClassNames,
  setBaseButton = {},
  createButton = {}
}) {
  const fieldset = document.createElement("fieldset");
  addClassNames(fieldset, fieldsetClasses);

  const legend = document.createElement("legend");
  legend.textContent = legendText;
  fieldset.appendChild(legend);

  const description = document.createElement("p");
  description.classList.add("notes");
  description.textContent = descriptionText;
  fieldset.appendChild(description);

  const controlsRow = document.createElement("div");
  controlsRow.classList.add(controlsClassName);

  const makeDefaultButton = createPanelButton({
    classNames: buttonClassName,
    ...setBaseButton
  });
  controlsRow.appendChild(makeDefaultButton);

  const addMappingButton = createPanelButton({
    classNames: buttonClassName,
    ...createButton
  });
  controlsRow.appendChild(addMappingButton);

  fieldset.appendChild(controlsRow);

  const statusLine = document.createElement("p");
  addClassNames(statusLine, statusClassNames);
  fieldset.appendChild(statusLine);

  return {
    fieldset,
    controlsRow,
    makeDefaultButton,
    createButton: addMappingButton,
    statusLine
  };
}

export function createCriteriaMappingSwitcherPanel({
  selectId,
  regionClasses,
  switcherClassName,
  switcherLabelClassName,
  switcherControlsClassName,
  selectClassName,
  buttonClassName,
  menuClassName,
  menuToggleClassName,
  menuListClassName,
  menuItemClassName,
  emptyStateClasses,
  selectLabel,
  applyLabel,
  emptyStateText,
  moreActionsLabel,
  filterElement = null,
  selectAction = null,
  applyAction = null,
  menuAction = null,
  menuItems = []
}) {
  const switcherRegion = document.createElement("div");
  addClassNames(switcherRegion, regionClasses);

  const switcher = document.createElement("div");
  switcher.classList.add(switcherClassName);

  const switcherLabel = document.createElement("label");
  switcherLabel.classList.add(switcherLabelClassName);
  switcherLabel.htmlFor = selectId;
  switcherLabel.textContent = selectLabel;
  switcher.appendChild(switcherLabel);

  if (filterElement?.nodeType === 1) {
    switcher.appendChild(filterElement);
  }

  const switcherControls = document.createElement("div");
  switcherControls.classList.add(switcherControlsClassName);
  switcher.appendChild(switcherControls);

  const mappingSelect = document.createElement("select");
  mappingSelect.id = selectId;
  mappingSelect.classList.add(selectClassName);
  if (selectAction) mappingSelect.dataset.action = selectAction;
  switcherControls.appendChild(mappingSelect);

  const applyButton = document.createElement("button");
  applyButton.type = "button";
  if (applyAction) applyButton.dataset.action = applyAction;
  applyButton.classList.add(buttonClassName, "secondary");
  applyButton.textContent = applyLabel;
  switcherControls.appendChild(applyButton);

  const { actionsMenu, actionsSummary, buttons } = createCriteriaMappingActionsMenu({
    menuClassName,
    menuToggleClassName,
    menuListClassName,
    menuItemClassName,
    moreActionsLabel,
    menuAction,
    menuItems
  });
  switcherControls.appendChild(actionsMenu);

  switcherRegion.appendChild(switcher);

  const switcherEmptyState = document.createElement("p");
  addClassNames(switcherEmptyState, emptyStateClasses);
  switcherEmptyState.textContent = emptyStateText;
  switcherRegion.appendChild(switcherEmptyState);

  return {
    switcherRegion,
    switcher,
    switcherEmptyState,
    switcherControls,
    mappingSelect,
    applyButton,
    actionsMenu,
    actionsSummary,
    menuButtons: buttons
  };
}

function createPanelButton({ label, classNames, action = null, ariaExpanded = null }) {
  const button = document.createElement("button");
  button.type = "button";
  if (action) button.dataset.action = action;
  addClassNames(button, classNames);
  button.textContent = label;
  if (ariaExpanded !== null) {
    button.setAttribute("aria-expanded", String(ariaExpanded));
  }
  return button;
}

function createCriteriaMappingActionsMenu({
  menuClassName,
  menuToggleClassName,
  menuListClassName,
  menuItemClassName,
  moreActionsLabel,
  menuAction,
  menuItems
}) {
  const actionsMenu = document.createElement("details");
  actionsMenu.classList.add(menuClassName);
  if (menuAction) actionsMenu.dataset.action = menuAction;

  const actionsSummary = document.createElement("summary");
  actionsSummary.classList.add(menuToggleClassName);
  actionsSummary.innerHTML = '<i class="fa-solid fa-ellipsis-vertical" inert=""></i>';
  actionsSummary.setAttribute("aria-label", moreActionsLabel);
  actionsSummary.dataset.tooltip = moreActionsLabel;
  actionsMenu.appendChild(actionsSummary);

  const menuList = document.createElement("div");
  menuList.classList.add(menuListClassName);
  actionsMenu.appendChild(menuList);

  const buttons = {};
  for (const item of menuItems) {
    const button = document.createElement("button");
    button.type = "button";
    if (item.action) button.dataset.action = item.action;
    button.classList.add(menuItemClassName);
    if (item.danger) button.classList.add("danger");
    button.textContent = item.label;
    menuList.appendChild(button);
    if (item.key) buttons[item.key] = button;
  }

  return { actionsMenu, actionsSummary, menuList, buttons };
}
