export class RideStack {
  constructor(initialItems = [], maxSize = 50) {
    this.items = [...initialItems];
    this.maxSize = maxSize;
  }

  isFull() {
    return this.items.length >= this.maxSize;
  }

  // O(1) - Push onto top of stack; returns false if Stack Overflow occurs
  push(element) {
    if (this.isFull()) {
      return false;
    }
    this.items.push(element);
    return true;
  }

  // O(1) - Pop and return the top element (LIFO)
  pop() {
    if (this.isEmpty()) return null;
    return this.items.pop();
  }

  // O(1) - Peek at the top element without removing it
  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  clear() {
    this.items = [];
  }

  toLifoArray() {
    return [...this.items].reverse();
  }
}
