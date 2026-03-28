class TarotSoundEngine {
  private ctx: AudioContext | null = null;

  private getContext() {
    if (typeof window === "undefined") {
      return null;
    }
    if (!this.ctx) {
      this.ctx = new window.AudioContext();
    }
    return this.ctx;
  }

  private tone(frequency: number, duration: number, type: OscillatorType, gain = 0.035) {
    const context = this.getContext();
    if (!context) {
      return;
    }

    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);

    gainNode.gain.setValueAtTime(0.0001, context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(gain, context.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + duration + 0.02);
  }

  playShuffle() {
    this.tone(180, 0.18, "triangle", 0.028);
    window.setTimeout(() => this.tone(230, 0.18, "triangle", 0.022), 80);
    window.setTimeout(() => this.tone(170, 0.22, "sine", 0.018), 160);
  }

  playSelect() {
    this.tone(250, 0.14, "sine", 0.03);
    window.setTimeout(() => this.tone(320, 0.2, "triangle", 0.026), 90);
  }

  playReveal() {
    this.tone(220, 0.2, "triangle", 0.03);
    window.setTimeout(() => this.tone(440, 0.26, "sine", 0.028), 100);
  }
}

const engine = new TarotSoundEngine();

export function playTarotSound(type: "shuffle" | "select" | "reveal", enabled: boolean) {
  if (!enabled || typeof window === "undefined") {
    return;
  }

  if (type === "shuffle") {
    engine.playShuffle();
    return;
  }

  if (type === "select") {
    engine.playSelect();
    return;
  }

  engine.playReveal();
}
