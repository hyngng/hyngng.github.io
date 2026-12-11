// @swup/astro stores its instance on `window` when `globalInstance: true`
// (see astro.config.mjs).
declare global {
  interface Window {
    swup?: {
      navigate: (url: string) => void;
      scrollTo?: (offsetY: number, animate?: boolean) => void;
    };
  }
}

export {};
