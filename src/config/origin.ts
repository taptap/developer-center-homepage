/**
 * Where this page is published, and whether it is currently rendering somewhere else.
 *
 * API calls stay relative. Local-preview navigation and copied prompts can use the
 * known site domains when they need an absolute URL.
 */
export const PRODUCTION_ORIGIN = 'https://developer.taptap.cn';
const RND_ORIGIN = 'https://developer.xdrnd.cn';

/** Prerendering runs on a local server but must behave like production. */
export const PRERENDERING = typeof window !== 'undefined' && window.__PRERENDER_INJECTED === true;

export const ON_RND = !PRERENDERING && typeof location !== 'undefined' && location.origin === RND_ORIGIN;

/** A copied prompt must remain usable when pasted outside the browser. */
export const PROMPT_ORIGIN = ON_RND ? RND_ORIGIN : PRODUCTION_ORIGIN;

/** `pnpm dev` / `pnpm preview`: the page runs on a bare static server, no app behind it. */
export const ON_LOOPBACK =
  !PRERENDERING &&
  typeof location !== 'undefined' &&
  /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/i.test(location.hostname);
