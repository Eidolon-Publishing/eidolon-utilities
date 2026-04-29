import {
	resetCriteriaCategorySelections,
	setCriteriaCategorySelections
} from "../../criteria-engine/views/criteria-category-selection-view.js";

export function openWallCriteriaMappingEditor({
	controller,
	creationSection,
	categoryList,
	mapping = null
}) {
	if (mapping) {
		controller.beginEdit(mapping.id);
		setCriteriaCategorySelections(categoryList, mapping.categories);
	} else {
		controller.beginCreate();
		resetCriteriaCategorySelections(categoryList);
	}
	creationSection.hidden = false;
}

export function hideWallCriteriaMappingEditor({ controller, creationSection, categoryList }) {
	creationSection.hidden = true;
	controller.cancelEdit();
	resetCriteriaCategorySelections(categoryList);
}
