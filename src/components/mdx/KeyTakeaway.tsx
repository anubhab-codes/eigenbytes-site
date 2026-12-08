import type {ReactNode} from 'react';

type KeyTakeawayProps = {
  label?: string;
  children: ReactNode;
};

export default function KeyTakeaway({label = 'Key takeaway', children}: KeyTakeawayProps) {
  return (
    <div className="eb-keytakeaway">
      <div className="eb-keytakeaway__label">{label}</div>
      <div className="eb-keytakeaway__body">{children}</div>
    </div>
  );
}
