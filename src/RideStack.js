export class RideStack {
  constructor(initialItems = [], maxSize = 50) {
    this.items = [...initialItems];
    this.maxSize = maxSize;
  }

  // O(1) - Push a new element onto the top of the stack
  push(element) {
    if (this.items.length >= this.maxSize) {
      this.items.shift();
    }
    this.items.push(element);
    return this.size();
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

  // Returns items ordered from Top (most recent) -> Bottom
  toLifoArray() {
    return [...this.items].reverse();
  }
}
