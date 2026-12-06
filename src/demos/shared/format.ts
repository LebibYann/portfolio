/** Fills {placeholders}. Demo texts are plain strings: island props are serialized, so no functions. */
export function format(template: string, values: Readonly<Record<string, string | number>>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
