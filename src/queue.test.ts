import { describe, it, expect } from 'vitest';
import { FIFOQueue } from './queue';

const passenger = (id: string) => ({
  id,
  passengerName: `Passenger ${id}`,
  passengerEmail: `${id}@test.com`,
  trainId: 'T100',
  addedAt: new Date()
});

describe('FIFOQueue - Functional Tests', () => {

  it('should add a passenger to the queue', () => {
    const queue = new FIFOQueue();
    queue.enqueue(passenger('1'));

    expect(queue.size).toBe(1);
    expect(queue.isEmpty()).toBe(false);
  });

  it('should maintain FIFO order', () => {
    const queue = new FIFOQueue();
    queue.enqueue(passenger('1'));
    queue.enqueue(passenger('2'));

    expect(queue.dequeue()?.id).toBe('1');
    expect(queue.dequeue()?.id).toBe('2');
  });

  it('should return null when dequeuing an empty queue', () => {
    const queue = new FIFOQueue();
    expect(queue.dequeue()).toBeNull();
  });

  it('should report empty for a new queue', () => {
    const queue = new FIFOQueue();
    expect(queue.isEmpty()).toBe(true);
  });

  it('should convert queue to array in order', () => {
    const queue = new FIFOQueue();
    queue.enqueue(passenger('1'));
    queue.enqueue(passenger('2'));

    expect(queue.toArray().map(p => p.id)).toEqual(['1', '2']);
  });

  it('should be empty again after removing all passengers', () => {
    const queue = new FIFOQueue();
    queue.enqueue(passenger('1'));
    queue.dequeue();

    expect(queue.isEmpty()).toBe(true);
    expect(queue.size).toBe(0);
  });
});

describe('FIFOQueue - Non-functional (Performance)', () => {

  it('should handle 10,000 passengers in under 500ms', () => {
    const queue = new FIFOQueue();
    const start = performance.now();

    for (let i = 0; i < 10000; i++) {
      queue.enqueue(passenger(String(i)));
    }
    while (!queue.isEmpty()) {
      queue.dequeue();
    }

    const duration = performance.now() - start;
    expect(duration).toBeLessThan(500);
  });
});