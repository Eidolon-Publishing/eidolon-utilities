export function findFooterElement(container) {
  if (!(container instanceof HTMLElement)) return null;

  const selectors = [
    ":scope > footer.sheet-footer",
    ":scope > footer.form-footer",
    ":scope > .sheet-footer",
    ":scope > .form-footer",
    ":scope > footer"
  ];

  for (const selector of selectors) {
    const candidate = container.querySelector(selector);
    if (candidate instanceof HTMLElement) return candidate;
  }

  return null;
}
