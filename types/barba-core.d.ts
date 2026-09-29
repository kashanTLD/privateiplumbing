declare module "@barba/core" {
  interface BarbaTransition {
    name?: string;
    once?: () => Promise<void> | void;
    leave?: () => Promise<void> | void;
    enter?: () => Promise<void> | void;
  }

  interface Barba {
    init(options?: {
      logLevel?: "off" | "error" | "warning" | "info" | "debug";
      prefetchIgnore?: boolean;
      cacheIgnore?: boolean;
      preventRunning?: boolean;
      prevent?: () => boolean;
      transitions?: BarbaTransition[];
    }): void;
    destroy(): void;
  }

  const barba: Barba;
  export default barba;
}
