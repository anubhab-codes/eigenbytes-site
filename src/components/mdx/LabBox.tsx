import type {ReactNode} from 'react';

type LabBoxProps = {
  label?: string;
  children: ReactNode;
};

export default function LabBox({label = 'Try it locally', children}: LabBoxProps) {
  return (
    <div className="eb-labbox">
      <div className="eb-labbox__label">{label}</div>
      <div className="eb-labbox__body">{children}</div>
    </div>
  );
}
