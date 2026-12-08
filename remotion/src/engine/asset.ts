import {staticFile} from 'remotion';
// Inside Remotion (Studio / render) files come from public/. In the standalone preview player page,
// window.__ASSET_BASE is set so the same files load relative to the page.
export const asset = (p: string): string => {
  const base = (globalThis as {__ASSET_BASE?: string}).__ASSET_BASE;
  return base !== undefined ? base + p : staticFile(p);
};
