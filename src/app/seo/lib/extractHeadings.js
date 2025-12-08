export function extractHeadings(html) {
  const headingRegex = /<h(2|3)[^>]*>(.*?)<\/h(2|3)>/gi;
  const headings = [];

  let match;
  while ((match = headingRegex.exec(html)) !== null) {
    const level = Number(match[1]);
    const text = match[2].replace(/<[^>]+>/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    headings.push({ level, text, id });
  }

  return headings;
}
