import { identity } from "@/lib/content/identity";
import { EditorSurface, Heading, CommentLine } from "./EditorSurface";

export function About() {
  return (
    <EditorSurface>
      <CommentLine>{"// about/about.md"}</CommentLine>
      <Heading>Intro</Heading>
      <p>{identity.intro}</p>
      <p className="mt-4 text-accent-link">{identity.status}</p>
      <p className="mt-1 text-text-muted">{identity.relocation}</p>
    </EditorSurface>
  );
}
