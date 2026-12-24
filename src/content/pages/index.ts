import type {ComponentType} from 'react';
import type {Page} from '@/lib/site';
import About from './about';
import Accessibility from './accessibility';
import AiLab from './ai-lab';
import AiSociety from './ai-society';
import Contact from './contact';
import Events from './events';
import GetInvolved from './get-involved';
import HealthAccessDay from './health-access-day';
import HealthAccess from './health-access';
import HealthSystemsAssurance from './health-systems-assurance';
import Home from './home';
import Leadership from './leadership';
import Nondiscrimination from './nondiscrimination';
import OutlookOctober from './outlook-october';
import Outlook from './outlook';
import PrimaryCare from './primary-care';
import Privacy from './privacy';
import Research from './research';
import RuralEquity from './rural-equity';
import RuralGovernance from './rural-governance';
import {FullReview1, FullReview2} from './full-review';
import SecurityReview1 from './security-review-1';
import SecurityReview2 from './security-review-2';
import ShelfLife from './shelf-life';
import Support from './support';
import Terms from './terms';
import Work from './work';
import Workforce from './workforce';

export const content: Record<Page, ComponentType> = {
  about: About,
  accessibility: Accessibility,
  'ai-lab': AiLab,
  'ai-society': AiSociety,
  contact: Contact,
  events: Events,
  'get-involved': GetInvolved,
  'health-access-day': HealthAccessDay,
  'health-access': HealthAccess,
  'health-systems-assurance': HealthSystemsAssurance,
  home: Home,
  leadership: Leadership,
  nondiscrimination: Nondiscrimination,
  'outlook-october': OutlookOctober,
  outlook: Outlook,
  'primary-care': PrimaryCare,
  privacy: Privacy,
  research: Research,
  'rural-equity': RuralEquity,
  'rural-governance': RuralGovernance,
  'security-review-1': SecurityReview1,
  'security-review-2': SecurityReview2,
  'security-review-1-full': FullReview1,
  'security-review-2-full': FullReview2,
  'shelf-life': ShelfLife,
  support: Support,
  terms: Terms,
  work: Work,
  workforce: Workforce
};
