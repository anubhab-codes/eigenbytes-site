import type {ReactNode} from 'react';
import Icon from '../Icon';

type CalloutType = 'info' | 'tip' | 'warning' | 'danger';

const variants: Record<CalloutType, {icon: string; label: string}> = {
  info: {icon: 'Info', label: 'Note'},
  tip: {icon: 'Lightbulb', label: 'Tip'},
  warning: {icon: 'TriangleAlert', label: 'Warning'},
  danger: {icon: 'CircleAlert', label: 'Careful'},
};

type CalloutProps = {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
};

export default function Callout({type = 'info', title, children}: CalloutProps) {
  const variant = variants[type];
  return (
    <div className={`eb-callout eb-callout--${type}`}>
      <span className="eb-callout__icon">
        <Icon name={variant.icon} size={15} />
      </span>
      <div>
        <p className="eb-callout__title">{title ?? variant.label}</p>
        <div className="eb-callout__body">{children}</div>
      </div>
    </div>
  );
}
