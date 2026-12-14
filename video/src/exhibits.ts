// Registry: one entry per exhibit. Each exhibit file owns its component + length.
import ProArchery, { SECONDS as PA } from './exhibits/ProArchery';
import ProArcheryShop, { SECONDS as PAS } from './exhibits/ProArcheryShop';
import MyArchery, { SECONDS as MA } from './exhibits/MyArchery';
import CampaignForge, { SECONDS as CF } from './exhibits/CampaignForge';
import OpenCode, { SECONDS as OC } from './exhibits/OpenCode';
import Blazz, { SECONDS as BZ } from './exhibits/Blazz';

export const EXHIBITS = [
  { id: 'pro-archery', component: ProArchery, seconds: PA },
  { id: 'pro-archery-shop', component: ProArcheryShop, seconds: PAS },
  { id: 'myarchery', component: MyArchery, seconds: MA },
  { id: 'campaignforge', component: CampaignForge, seconds: CF },
  { id: 'opencode', component: OpenCode, seconds: OC },
  { id: 'blazz', component: Blazz, seconds: BZ },
] as const;
