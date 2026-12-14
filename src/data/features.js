// Original interface illustrations in the brand colors. They show a concept, not real data.
import { FiActivity, FiAlertTriangle, FiCheckSquare, FiCrosshair, FiFolder, FiGrid } from 'react-icons/fi';
import dashboard from '../assets/features/dashboard.svg';
import risk from '../assets/features/risk.svg';
import threat from '../assets/features/threat.svg';
import insights from '../assets/features/insights.svg';
import compliance from '../assets/features/compliance.svg';
import records from '../assets/features/records.svg';

const f = (title, text, icon, image, alt, rows) => ({ title, text, icon, image, alt, rows });

export const features = [
  f('Dashboard experience', 'One starting point for your security programme.', FiGrid, dashboard, 'Overview screen with summary cards, an activity chart and a coverage ring',
    [['Open items', 'What still needs a decision or a fix.'], ['Recent activity', 'What changed since your last visit.'], ['Upcoming reviews', 'Dates to prepare for.']]),
  f('Risk visibility', 'See which risks matter and who owns them.', FiAlertTriangle, risk, 'Risk matrix beside a risk register',
    [['Risk register', 'Each risk recorded in one list.'], ['Owners', 'A named person for every risk.'], ['Treatment plans', 'What will be done, and by when.']]),
  f('Threat analysis', 'Put findings in the context of your systems.', FiCrosshair, threat, 'Network map of affected systems with a list of suggested fixes',
    [['Test findings', 'Results from security testing.'], ['Affected assets', 'The systems each finding touches.'], ['Suggested fixes', 'Next steps, ordered by risk.']]),
  f('Security insights', 'Turn monitoring and intelligence into next actions.', FiActivity, insights, 'Monitoring activity chart with an escalation and follow-up lists',
    [['Escalations', 'Alerts that need your attention.'], ['Leak notices', 'Exposed credentials or data.'], ['Recommendations', 'Practical actions to take.']]),
  f('Compliance management', 'Keep audit preparation in one place.', FiCheckSquare, compliance, 'ISO 27001 and SOC 2 readiness rings beside a control checklist',
    [['Controls', 'Requirements and their status.'], ['Policies', 'Current, approved versions.'], ['Evidence', 'Proof ready for your auditor.']]),
  f('Centralized information', 'Find security records without chasing files.', FiFolder, records, 'Folders for reports, documents and decisions above a file list',
    [['Reports', 'Assessment and monitoring reports.'], ['Documents', 'Plans, policies and procedures.'], ['Decisions', 'What was agreed, and why.']]),
];
