/** Tracks active runtime event subscribers for observability. */
class RuntimeSubscriberRegistry {
  private subscribers = 0;

  register(): void {
    this.subscribers += 1;
  }

  count(): number {
    return this.subscribers;
  }
}

export const runtimeSubscriberRegistry = new RuntimeSubscriberRegistry();
