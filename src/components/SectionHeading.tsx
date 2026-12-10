import type { ReactNode } from "react";

type Props = {
  index: string;
  title: string;
  emphasis: string;
  id?: string;
  aside?: ReactNode;
};

/** "(01) Impact, in numbers" — numbered title with an italic serif accent. */
export default function SectionHeading({ index, title, emphasis, id, aside }: Props) {
  return (
    <div className="section-head reveal">
      <h2 className="section-title" id={id}>
        <span className="section-index">({index})</span>
        {title} <em className="serif-accent">{emphasis}</em>
      </h2>
      {aside}
    </div>
  );
}
