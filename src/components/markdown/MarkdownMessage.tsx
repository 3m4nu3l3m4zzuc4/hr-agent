import ReactMarkdown from "react-markdown";

export function MarkdownMessage({ content }: { content: string }) {
  return (
    <ReactMarkdown
      components={{
        table: ({ children }) => (
          <div className="my-4 overflow-x-auto rounded-2xl border border-stone-200 bg-white/70">
            <table className="min-w-full divide-y divide-stone-200 text-sm">
              {children}
            </table>
          </div>
        ),
        th: ({ children }) => (
          <th className="whitespace-nowrap bg-stone-100/80 px-4 py-3 text-left font-medium text-stone-700">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="whitespace-nowrap px-4 py-3 text-stone-700">{children}</td>
        ),
        p: ({ children }) => <p className="mb-3 leading-7 last:mb-0">{children}</p>,
        ul: ({ children }) => <ul className="mb-4 list-disc space-y-2 pl-5">{children}</ul>,
        strong: ({ children }) => <strong className="font-semibold text-stone-950">{children}</strong>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
