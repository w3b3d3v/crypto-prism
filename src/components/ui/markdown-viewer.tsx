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
            <strong {...props}>{children}</strong>
          ),
          h1: ({ children, ...props }) => <h1 {...props}>{children}</h1>,
          h2: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
          ul: ({ children, ...props }) => <ul {...props}>{children}</ul>,
          ol: ({ children, ...props }) => <ol {...props}>{children}</ol>,
          hr: ({ ...props }) => <hr {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
