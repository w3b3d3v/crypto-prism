"use client";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Markdown } from "tiptap-markdown";

interface HtmlViewerProps {
  content: string;
}

export const HtmlViewer = ({ content }: HtmlViewerProps) => {
  const editor = useEditor({
    editable: false,
    extensions: [
      StarterKit.configure(),
      Markdown.configure({
        html: false,
        breaks: true,
        linkify: true,
      }),
    ],
    content: content,
  });

  if (!editor) {
    return null;
  }

  return <EditorContent editor={editor} />;
};
