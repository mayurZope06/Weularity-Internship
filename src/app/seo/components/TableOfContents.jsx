export default function TableOfContents({ headings }) {
  if (!headings.length) return null;

  return (
    <div className="mb-10 p-6 bg-gray-50 border border-gray-200 rounded-xl">
      <h2 className="text-xl text-black font-semibold mb-4">
        Table of Contents
      </h2>
      <ul className="space-y-2 text-blue-600">
        {headings.map((h) => (
          <li
            key={h.id}
            className={`${h.level === 3 ? "ml-4 text-sm" : "text-base"}`}
          >
            <a href={`#${h.id}`} className="hover:underline">
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
