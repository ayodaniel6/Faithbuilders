import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";

/** Post text as Markdown, keeping the line breaks that prayers rely on. */
export function PostBody({ text }: { text: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm, remarkBreaks]}>{text}</Markdown>
  );
}
