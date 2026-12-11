import { ON_LOOPBACK, ON_RND, PRODUCTION_ORIGIN, PROMPT_ORIGIN } from './origin';

/**
 * Every link this page points at, in one place.
 *
 * Paths are relative to this origin, absolute URLs leave it; where each one lands is up
 * to the app on the other side, so nothing here needs to know about it.
 */

/**
 * Same-origin paths resolve against the page's own origin, which in production *is*
 * developer.taptap.cn — that keeps the artifact free of absolute URLs.
 *
 * Two exceptions:
 * - while prerendering (`__PRERENDER_INJECTED`) behave like production, so no absolute
 *   URL is baked into `dist/index.html`
 * - on loopback (`pnpm dev` / `pnpm preview`) those paths do not exist locally, so point
 *   them at production and the links stay clickable
 */
const ORIGIN = ON_LOOPBACK ? PRODUCTION_ORIGIN : '';
const path = (value: string): string => `${ORIGIN}${value}`;
// Production uses the published index until its docs Skill route is available.
const AGENT_GUIDE_PATH = ON_RND ? '/docs/skill.md' : '/llms.txt';

export const LINKS = {
  // Paths on this origin
  console: path('/console'),
  login: path('/auth/login?refer=%2F'),
  cli: path('/v3/cli/'),
  docs: path('/docs/'),
  // Ecosystem cards: the feature-intro doc behind each capability (see `sections/Ecosystem.vue`)
  docsCloudSave: path('/docs/sdk/tap-cloudsave/features/'),
  docsIap: path('/docs/sdk/tap-iap/overview/'),
  docsAchievement: path('/docs/sdk/achievement/features/'),
  docsLeaderboard: path('/docs/sdk/leaderboard/features/'),
  docsTapLogin: path('/docs/sdk/taptap-login/features/'),
  docsEmbeddedMoments: path('/docs/sdk/embedded-moments/features/'),
  tutorials: path('/tds-tutorials/list'),
  agents: path('/agents/'), // trailing slash: the bare path answers with a 301
  tdw: path('/tdw2026/'), // trailing slash: the bare path answers with a 302

  // External
  forum: 'https://www.taptap.cn/forum/g28',
  terms: 'https://www.taptap.cn/doc/terms/',
  privacy: 'https://www.taptap.cn/doc/privacy-policy/',
  spotlight: 'https://spotlight.taptap.cn/',

  // Growth partners
  adPlatform: 'https://biz.taptap.cn/',
  /** Same partner as `adPlatform`, kept as shipped in the navigation menu. */
  adPlatformMenu: 'https://biz.taptap.com/?currentLang=zh_CN',
  resExchange: 'https://rep.taptap.cn/',
  contentMarketing: 'https://tapu.taptap.cn/',
  adNetwork: 'https://www.dirichlet.cn/',

  // Footer legal
  icp: 'https://beian.miit.gov.cn',
  networkCultureLicense: 'https://www.taptap.cn/license/www.html',
  // The old `beian.gov.cn` entry point redirects here; link the https target directly.
  police: 'https://beian.mps.gov.cn/#/query/webSearch?code=31010402003255',
  antiSpam: 'https://www.shjbzx.cn/',
  reportCenter: 'https://www.12377.cn/',
  mailBusiness: 'mailto:cooperation@taptap.com',
  mailOperation: 'mailto:operation@taptap.com',
  docsPcStore: path('/docs/pc-store/'),
  docsSdk: path('/docs/sdk/'),
  // Use the published guide while the new docs routes are being rolled out.
  docsAppSetup: `${PRODUCTION_ORIGIN}/docs/sdk/access/get-ready/`,
  docsSdkApi: path('/docs/sdk/common/api/'),
  docsSdkUpgrade: path('/docs/sdk/access/v3-to-v4/'),
  docsBattle: path('/docs/sdk/tap-online-battle/features/'),
  docsTapdb: path('/docs/sdk/tapdb/features/'),
  docsIapServer: path('/docs/sdk/tap-iap/develop/server/'),
  docsCopyrightServer: path('/docs/sdk/copyright-verification/server/'),
  docsBuyout: path('/docs/store/operation/buyout/copyright-verification/'),
  docsDlc: path('/docs/store/operation/buyout/dlc-products/'),
  docsReserve: path('/docs/store/operation/teaser/reserve-handbook/'),
  docsTest: path('/docs/store/operation/test/test-handbook/'),
  docsEvents: path('/docs/store/operation/events/events-handbook/'),
  docsCommunity: path('/docs/store/operation/advanced-guide/community/overview/'),
  docsLongTerm: path('/docs/store/operation/long-term/long-term-handbook/'),
  docsMetrics: path('/docs/store/operation/metrics/'),
  docsCreateGame: path('/docs/store/release/publish/create-game/'),
  docsAccount: path('/docs/store/release/register/account-management/'),
  docsTaptapAd: path('/docs/store/taptap-ad/'),
  docsTapDownload: path('/docs/tap-download/'),
  docsLlms: path('/docs/llms.txt'),
  agentGuide: path(AGENT_GUIDE_PATH),
  agentGuideUrl: `${PROMPT_ORIGIN}${AGENT_GUIDE_PATH}`,
  agentGuideFile: ON_RND ? 'skill.md' : 'llms.txt',
  miniIntro: path('/minigameapidoc/quick-start/guide/minigames-intro/'),
  miniDoc: path('/minigameapidoc/quick-start/document-guide/'),
  miniMcp: path('/minigameapidoc/quick-start/mcp-guide/mcp-setup/'),
  miniAd: path('/minigameapidoc/quick-start/mcp-guide/ad-integration-guide/'),
  cliSkillEdit: path('/v3/cli/skills/taptap-app-edit/'),
  cliSkillDoc: path('/v3/cli/skills/taptap-cli.md'),
  publishH5: path('/agents/#publish'),
  publishMinigame: path('/minigameapidoc/quick-start/guide/minigames-intro/'),
  publishMaker: 'https://maker.taptap.cn/',
  publishPc: path('/docs/pc-store/'),
  publishMobile: path('/docs/store/release/publish/create-game/'),
  maker: 'https://maker.taptap.cn/',
  makerMcp: 'https://github.com/taptap/instant-games-open-mcp/blob/main/docs/MAKER.md',
  dirichletDocs: 'https://ssp.dirichlet.cn/docs/',
} as const;
