declare module 'mux.js' {
  export interface TransmuxedSegment {
    initSegment: Uint8Array
    data: Uint8Array
  }

  export class Transmuxer {
    constructor(options?: { keepOriginalTimestamps?: boolean; remux?: boolean })
    on(event: 'data', listener: (segment: TransmuxedSegment) => void): void
    on(event: 'done', listener: () => void): void
    push(data: Uint8Array): void
    flush(): void
    dispose?(): void
  }

  const muxjs: {
    mp4: {
      Transmuxer: typeof Transmuxer
    }
  }
  export default muxjs
}
