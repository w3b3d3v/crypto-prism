import { Tiptap } from "@/components/ui";

type EditPromptStepProps = {
  content: string;
  onChange: (newContent: string) => void;
};

export const EditPromptStep = ({ content, onChange }: EditPromptStepProps) => {
  return (
    <div>
      <Tiptap content={content} onChange={onChange} />
    </div>
  );
};
