export function getPersistedEmbeddedDocument(document, collectionName) {
  if (!document?.isEmbedded) return null;
  const parent = document.parent ?? null;
  if (!parent) return document;

  if (typeof parent.getEmbeddedDocument === "function") {
    const embedded = parent.getEmbeddedDocument(document.documentName, document.id);
    if (embedded) return embedded;
  }

  const collection = typeof collectionName === "string" ? parent[collectionName] : null;
  if (collection?.get) {
    const embedded = collection.get(document.id);
    if (embedded) return embedded;
  }

  return document;
}
