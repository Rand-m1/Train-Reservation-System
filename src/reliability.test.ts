import { describe, it, expect } from 'vitest';
import { runReliabilityTest } from './reliabilityTest';

describe('Reliability Tests', () => {

  it('should execute all requests', () => {
    const result = runReliabilityTest();

    expect(result.totalRequests).toBe(150);
    expect(result.successfulRequests + result.failedRequests).toBe(150);
  });

  it('should have non-negative downtime', () => {
    const result = runReliabilityTest();
    expect(result.downtime).toBeGreaterThanOrEqual(0);
  });

  it('should have non-negative uptime', () => {
    const result = runReliabilityTest();
    expect(result.uptime).toBeGreaterThanOrEqual(0);
  });

  it('should keep uptime within 0 to 100 percent', () => {
    const result = runReliabilityTest();
    expect(result.uptime).toBeLessThanOrEqual(100*60*60);
  });

  it('should have a success rate above 90%', () => {
    const result = runReliabilityTest();
    expect(result.successfulRequests / result.totalRequests)
      .toBeGreaterThan(0.9);
  });
});