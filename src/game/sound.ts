class DungeonAudio {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureCtx(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainVal = 0.08
  ) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playStep(sneak = false) {
    this.playTone(sneak ? 85 : 115, 55, 0.06, 'sine', sneak ? 0.02 : 0.045);
  }

  playSwing(heavy = false) {
    this.playTone(heavy ? 240 : 340, heavy ? 70 : 105, heavy ? 0.22 : 0.14, 'sawtooth', 0.06);
  }

  playBow(heavy = false) {
    this.playTone(heavy ? 310 : 390, heavy ? 140 : 190, heavy ? 0.19 : 0.13, 'triangle', 0.08);
    setTimeout(() => this.playTone(680, 260, 0.09, 'sine', 0.045), 35);
  }

  playSheathe(drawn: boolean) {
    this.playTone(drawn ? 420 : 580, drawn ? 640 : 280, 0.12, 'triangle', 0.055);
  }

  playHit() {
    this.playTone(165, 52, 0.12, 'square', 0.09);
  }

  playBlock() {
    this.playTone(620, 410, 0.16, 'triangle', 0.09);
  }

  playHurt() {
    this.playTone(140, 62, 0.19, 'sawtooth', 0.1);
  }

  playCast() {
    this.playTone(320, 740, 0.25, 'sine', 0.08);
  }

  playDoor() {
    this.playTone(125, 82, 0.26, 'triangle', 0.07);
  }

  playSecret() {
    this.playTone(92, 62, 0.45, 'sawtooth', 0.07);
  }

  playPickup() {
    this.playTone(480, 720, 0.11, 'sine', 0.06);
  }

  playChime() {
    this.playTone(523, 659, 0.16, 'sine', 0.07);
    setTimeout(() => this.playTone(659, 784, 0.22, 'sine', 0.07), 90);
  }

  playUiClick() {
    this.playTone(410, 310, 0.045, 'triangle', 0.035);
  }
}

export const soundFx = new DungeonAudio();
