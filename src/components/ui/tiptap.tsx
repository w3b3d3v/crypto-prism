"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Toolbar } from "./toolbar";
import { mergeAttributes } from "@tiptap/core";
import { Heading as OriginalHeading } from "@tiptap/extension-heading";
import Bold from "@tiptap/extension-bold";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import { Markdown } from "tiptap-markdown";

const CustomHeading = OriginalHeading.extend({
  renderHTML({ node, HTMLAttributes }) {
    switch (node.attrs.level) {
      case 1:
        return [
          "h1",
          mergeAttributes(HTMLAttributes, { class: "text-2xl font-bold" }),
          0,
        ];
      case 2:
        return [
          "h2",
          mergeAttributes(HTMLAttributes, { class: "text-lg font-bold" }),
          0,
        ];
      default:
        return [`h${node.attrs.level}`, HTMLAttributes, 0];
    }
  },
});

type TiptapProps = {
  content: string;
  onChange: (content: string) => void;
};

const Tiptap = ({ content, onChange }: TiptapProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure(),
      Markdown.configure({
        html: false,
        breaks: true,
        linkify: true,
      }),
      CustomHeading.configure({
        levels: [1, 2],
      }),
      Bold.configure({}),
      BulletList.configure({
        HTMLAttributes: { class: "list-disc pl-4" },
        itemTypeName: "listItem",
        keepMarks: true,
      }),
      OrderedList.configure({
        HTMLAttributes: { class: "list-decimal pl-4" },
        itemTypeName: "listItem",
        keepMarks: true,
      }),
      HorizontalRule.configure({
        HTMLAttributes: { class: "border-b border-gray-200" },
      }),
    ],
    content: content,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none ",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.storage.markdown.getMarkdown());
    },
  });

  return (
    <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none space-y-4">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};

export default Tiptap;
