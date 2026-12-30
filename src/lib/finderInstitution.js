// An organisation the visitor typed in the Solution Finder. The list only
// suggests names: whatever they type counts, picked from the list or not.
// Used by the browser and the server, so both accept the same names.
export function typedInstitution(text) {
  const name = String(text ?? "").replace(/\s+/g, " ").trim().slice(0, 180);
  const characters = name.match(/[\p{L}\p{N}]/gu)?.length ?? 0;
  return characters >= 2 ? { id: "", name } : null;
}
