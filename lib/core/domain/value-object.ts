/**
 * Immutable value object base class with structural equality support.
 */
export abstract class ValueObject {
  /**
   * Compares this value object with another instance of the same type.
   */
  equals(other: unknown): boolean {
    if (other === null || other === undefined) {
      return false;
    }

    if (this === other) {
      return true;
    }

    if (other.constructor !== this.constructor) {
      return false;
    }

    return this.equalsValue(other as this);
  }

  /**
   * Subclasses implement value-based equality for same-type instances.
   */
  protected abstract equalsValue(other: this): boolean;
}
