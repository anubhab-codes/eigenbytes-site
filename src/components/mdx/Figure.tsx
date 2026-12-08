import type {ReactNode} from 'react';

type FigureProps = {
  src: string;
  alt: string;
  caption?: ReactNode;
};

export default function Figure({src, alt, caption}: FigureProps) {
  return (
    <figure className="eb-figure">
      <img src={src} alt={alt} loading="lazy" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
