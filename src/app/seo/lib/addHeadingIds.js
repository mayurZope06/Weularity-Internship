export function addHeadingIds(html, headings) {
  let updatedHtml = html;

  headings.forEach((h) => {
    const regex = new RegExp(`<h${h.level}[^>]*>${h.text}<\\/h${h.level}>`);
    const replacement = `<h${h.level} id="${h.id}">${h.text}</h${h.level}>`;
    updatedHtml = updatedHtml.replace(regex, replacement);
  });

  return updatedHtml;
}
