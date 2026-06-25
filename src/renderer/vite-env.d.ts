/// <reference types="vite/client" />

import type { CozyPomodoroApi } from "../preload";

declare global {
  interface Window {
    cozyPomodoro: CozyPomodoroApi;
  }
}
