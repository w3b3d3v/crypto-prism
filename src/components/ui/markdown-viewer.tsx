import ReactMarkdown from "react-markdown";

type MarkdownViewerProps = {
  content: string;
};

export const MarkdownViewer = ({ content }: MarkdownViewerProps) => {
  return (
    <div className="prose max-w-none">
      <ReactMarkdown
        components={{
          strong: ({ children, ...props }) => (
            <strong className="font-bold my-2" {...props}>
              {children}
            </strong>
          ),
          h1: ({ children, ...props }) => (
            <h1 className="text-2xl font-bold my-2" {...props}>
              {children}
            </h1>
          ),
          h2: ({ children, ...props }) => (
            <h2 className="text-lg font-bold my-2" {...props}>
              {children}
            </h2>
          ),
          ul: ({ children, ...props }) => (
            <ul className="list-disc ml-5 my-2" {...props}>
              {children}
            </ul>
          ),
          ol: ({ children, ...props }) => (
            <ol className="list-decimal ml-5 my-2" {...props}>
              {children}
            </ol>
          ),
          hr: ({ ...props }) => <hr className="border-t my-2" {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
