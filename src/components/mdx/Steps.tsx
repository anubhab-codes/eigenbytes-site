import type {ReactNode} from 'react';

export function Step({children}: {children: ReactNode}) {
  return <li className="eb-steps__item">{children}</li>;
}

export default function Steps({children}: {children: ReactNode}) {
  return <ol className="eb-steps">{children}</ol>;
}
