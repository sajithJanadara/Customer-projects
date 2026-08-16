export function serialize<T extends Record<string, unknown>>(doc: T): T & { id: string } {
  const source = doc as T & { _id?: { toString(): string } | string; __v?: unknown };
  const id = source._id?.toString() ?? '';
  const result = { ...source, id } as T & { id: string };
  delete (result as Record<string, unknown>)._id;
  delete (result as Record<string, unknown>).__v;
  return result;
}

export function serializeMany<T extends Record<string, unknown>>(docs: T[]) {
  return docs.map(serialize);
}
