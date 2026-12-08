import CaseStudyPage from '@site/src/components/CaseStudyPage';
import {caseStudies} from '@site/src/data/caseStudies';

export default function Page() {
  return <CaseStudyPage study={caseStudies[0]} />;
}
