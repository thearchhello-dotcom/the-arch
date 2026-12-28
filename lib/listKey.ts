/**
 * A short key for a piece, for the address of a sent list (OurList.tsx).
 * Made from the product id rather than its place in the edit, so adding or
 * reordering pieces later never changes what an old list asks for.
 */
export function listKey(id: string): string {
  let h = 5381;
  for (let i = 0; i < id.length; i++) h = ((h * 33) ^ id.charCodeAt(i)) >>> 0;
  return h.toString(36).slice(-5).padStart(5, "0");
}
