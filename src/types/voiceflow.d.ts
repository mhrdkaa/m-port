interface Voiceflow {
  chat: {
    load(config: Record<string, unknown>): void;
  };
}

declare global {
  interface Window {
    voiceflow?: Voiceflow;
  }
}

export {};