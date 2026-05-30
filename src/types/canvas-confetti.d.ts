declare module 'canvas-confetti' {
  interface ConfettiOptions {
    particleCount?: number;
    spread?: number;
    origin?: {
      x?: number;
      y?: number;
    };
    colors?: string[];
    gravity?: number;
    scalar?: number;
  }

  function confetti(options?: ConfettiOptions): Promise<unknown>;
  export default confetti;
}
