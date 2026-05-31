import { AppState, type AppStateStatus } from 'react-native';

type BackgroundCallback = () => void;
type ForegroundCallback = (elapsedMs: number) => void;

export class BackgroundService {
  private backgroundTimestamp: number | null = null;
  private onBgCallbacks: Set<BackgroundCallback> = new Set();
  private onFgCallbacks: Set<ForegroundCallback> = new Set();
  private sub: ReturnType<typeof AppState.addEventListener> | null = null;

  start(): void {
    this.sub = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      if (nextState === 'background' || nextState === 'inactive') {
        this.backgroundTimestamp = Date.now();
        this.onBgCallbacks.forEach((cb) => cb());
      } else if (nextState === 'active' && this.backgroundTimestamp !== null) {
        const elapsed = Date.now() - this.backgroundTimestamp;
        this.backgroundTimestamp = null;
        this.onFgCallbacks.forEach((cb) => cb(elapsed));
      }
    });
  }

  stop(): void {
    this.sub?.remove();
    this.sub = null;
  }

  onBackground(cb: BackgroundCallback): () => void {
    this.onBgCallbacks.add(cb);
    return () => this.onBgCallbacks.delete(cb);
  }

  onForeground(cb: ForegroundCallback): () => void {
    this.onFgCallbacks.add(cb);
    return () => this.onFgCallbacks.delete(cb);
  }
}
