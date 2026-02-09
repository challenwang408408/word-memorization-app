import 'fake-indexeddb/auto';

class TestBroadcastChannel {
  public readonly name: string;

  public onmessage: ((this: BroadcastChannel, ev: MessageEvent) => unknown) | null = null;
  public onmessageerror: ((this: BroadcastChannel, ev: MessageEvent) => unknown) | null = null;

  constructor(name: string) {
    this.name = name;
  }

  public postMessage(...args: unknown[]): void {
    void args;
  }

  public close(...args: unknown[]): void {
    void args;
  }

  public addEventListener(...args: unknown[]): void {
    void args;
  }

  public removeEventListener(...args: unknown[]): void {
    void args;
  }

  public dispatchEvent(event: Event): boolean {
    void event;
    return true;
  }
}

type BroadcastChannelConstructor = new (name: string) => BroadcastChannel;

const bcGlobal = globalThis as unknown as { BroadcastChannel?: BroadcastChannelConstructor };

bcGlobal.BroadcastChannel = TestBroadcastChannel as unknown as BroadcastChannelConstructor;
