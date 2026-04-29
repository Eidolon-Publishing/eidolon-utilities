export async function confirmDialog({ title, content, defaultYes = false }) {
  const DialogV2 = globalThis.foundry?.applications?.api?.DialogV2;
  if (typeof DialogV2?.confirm === "function") {
    return DialogV2.confirm({
      window: { title },
      content,
      rejectClose: false
    });
  }

  const LegacyDialog = globalThis.Dialog;
  if (typeof LegacyDialog?.confirm !== "function") return false;

  return LegacyDialog.confirm({
    title,
    content,
    yes: () => true,
    no: () => false,
    defaultYes
  });
}
