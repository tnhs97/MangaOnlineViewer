import type { ReactiveController, ReactiveControllerHost } from 'lit';

export class TitleController implements ReactiveController {
  host: ReactiveControllerHost;
  value: string | undefined;

  private element: HTMLElement | undefined;
  private text: string | undefined;
  private readonly canvasContext: CanvasRenderingContext2D | null = null;
  private readonly resizeObserver: ResizeObserver;

  constructor(host: ReactiveControllerHost) {
    this.host = host;
    host.addController(this);
    const canvas = document.createElement('canvas');
    this.canvasContext = canvas.getContext('2d');
    this.resizeObserver = new ResizeObserver(() => this.update());
  }

  hostConnected() {
    // Logic is initiated by the host via `observe`
  }

  hostDisconnected() {
    this.resizeObserver.disconnect();
  }

  observe(element: HTMLElement, text: string) {
    if (!element || !text) {
      return;
    }
    this.element = element;
    this.text = text;
    this.resizeObserver.disconnect();
    this.resizeObserver.observe(this.element);
    this.update();
  }

  private update() {
    if (!this.element || !this.text || !this.canvasContext) {
      if (this.value !== this.text) {
        this.value = this.text;
        this.host.requestUpdate();
      }
      return;
    }

    const style = window.getComputedStyle(this.element);
    this.canvasContext.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

    const fullText = this.text;
    const containerWidth = this.element.clientWidth;
    const textWidth = this.canvasContext.measureText(fullText).width;

    if (textWidth <= containerWidth) {
      if (this.value !== fullText) {
        this.value = fullText;
        this.host.requestUpdate();
      }
      return;
    }

    const ellipsis = '...';
    const ellipsisWidth = this.canvasContext.measureText(ellipsis).width;
    const targetWidth = Math.max(0, containerWidth - ellipsisWidth);

    // Binary search for max symmetric prefix/suffix length in O(log L) instead of O(L)
    let lo = 0;
    let hi = Math.floor(fullText.length / 2);
    let best = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const width =
        this.canvasContext.measureText(fullText.substring(0, mid)).width +
        this.canvasContext.measureText(fullText.substring(fullText.length - mid)).width;
      if (width <= targetWidth) {
        best = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }

    const nextValue =
      best > 0
        ? `${fullText.substring(0, best)}${ellipsis}${fullText.substring(fullText.length - best)}`
        : ellipsis;
    if (this.value !== nextValue) {
      this.value = nextValue;
      this.host.requestUpdate();
    }
  }
}
