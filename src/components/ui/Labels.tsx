// Honesty labels. AI renders and real Ashton work are always captioned
// differently and never share a gallery.

export function RenderLabel({ className = "" }: { className?: string }) {
  return <span className={`annot ${className}`}>Illustrative render</span>;
}

// label: "Ashton project" for finished work; "Sample board" or "Work in
// progress" for pieces that are not finished floors.
export function ProjectCaption({
  caption,
  className = "",
  label = "Ashton project",
}: {
  caption: string;
  className?: string;
  label?: string;
}) {
  return (
    <span className={`annot ${className}`}>
      {label} <span aria-hidden="true">/</span> {caption}
    </span>
  );
}

const KIND_LABEL = { project: "Ashton project", sample: "Sample board", wip: "Work in progress" } as const;
export const captionLabel = (kind: keyof typeof KIND_LABEL) => KIND_LABEL[kind];
