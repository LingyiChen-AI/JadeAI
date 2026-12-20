/**
 * Public-share serialization guard.
 *
 * The share endpoint must not rely on the renderer to hide sections: hidden
 * content would still be readable straight from the JSON response. Sections
 * the owner marked invisible are dropped here, before anything leaves the
 * server.
 */
export function filterHiddenSections<T extends { sections?: Array<{ visible?: boolean | null }> }>(
  resume: T,
): T {
  if (!Array.isArray(resume.sections)) return resume;
  return {
    ...resume,
    sections: resume.sections.filter((section) => section.visible !== false),
  };
}
