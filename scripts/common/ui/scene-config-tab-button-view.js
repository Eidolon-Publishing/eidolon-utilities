export function setSceneConfigButtonContent(button, label, { tabIcon, v2 }) {
  if (!tabIcon) {
    button.textContent = label;
    return;
  }
  const existingIcon = button.querySelector("i")?.cloneNode(true);
  button.textContent = "";
  const icon = existingIcon ?? document.createElement("i");
  if (!existingIcon) {
    icon.className = tabIcon;
    if (v2) icon.inert = true;
  }
  button.append(icon, " ");
  if (v2) {
    const span = document.createElement("span");
    span.textContent = label;
    button.append(span);
  } else {
    button.append(document.createTextNode(label));
  }
}
