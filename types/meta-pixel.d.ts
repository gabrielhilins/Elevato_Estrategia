export type MetaPixelCommand = "init" | "track" | "trackCustom";

export interface MetaAdvancedMatchingData {
  em?: string;
  ph?: string;
  fn?: string;
  ln?: string;
}

export interface MetaPixelOptions {
  eventID?: string;
}

export type FbqFunction = {
  (command: "init", pixelId: string, userData?: MetaAdvancedMatchingData): void;
  (
    command: "track" | "trackCustom",
    eventName: string,
    params?: Record<string, unknown>,
    options?: MetaPixelOptions,
  ): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
    dataLayer?: Record<string, unknown>[];
  }
}
