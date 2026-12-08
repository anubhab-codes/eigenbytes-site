import Link from '@docusaurus/Link';
import {templates} from '@site/src/data/templates';
import Icon from './Icon';

export default function TemplateGrid() {
  return (
    <div className="eb-templates">
      {templates.map((template) => (
        <Link className="eb-template" to={template.href} key={template.title}>
          <div className="eb-template__top">
            <span className="eb-template__icon">
              <Icon name={template.icon} size={18} />
            </span>
            <span className="eb-template__tag">{template.tag}</span>
          </div>
          <h3 className="eb-template__title">{template.title}</h3>
          <p className="eb-template__desc">{template.description}</p>
        </Link>
      ))}
    </div>
  );
}
