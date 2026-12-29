import { test } from 'node:test';
import assert from 'node:assert/strict';
import { route } from '../src/lib/router.ts';
import { step, QUEUE_LIMIT } from '../src/lib/sim.ts';

test('router sends prompts to the matching expert with top-2 weights summing to 1', () => {
	const cases: [string, string][] = [
		['What do you research?', 'Researcher'],
		['Can you fix our slow API?', 'Backend'],
		['Show me something you built', 'Builder'],
		['Are you hireable?', 'Human'],
	];
	for (const [prompt, expected] of cases) {
		const { picks } = route(prompt);
		assert.equal(picks[0].expert.name, expected, prompt);
		assert.equal(picks.length, 2);
		assert.ok(Math.abs(picks[0].weight + picks[1].weight - 1) < 1e-9);
	}
});

test('router handles empty input and lets load balancing move work off a hot expert', () => {
	assert.ok(route('').probs.every((p) => Math.abs(p - 0.25) < 1e-9));
	const hot = route('slow api', { usage: [0, 10, 0, 0], balance: true });
	assert.notEqual(hot.picks[0].expert.name, 'Backend');
});

test('sim: indexing fixes latency, the queue absorbs bursts, no queue drops them', () => {
	const base = { rps: 40, workers: 3, indexed: false, queue: true };
	assert.equal(step(0, base, 1).latencyMs, 3000);
	assert.equal(step(0, { ...base, indexed: true }, 1).status, 'HEALTHY');

	const burst = { ...base, rps: 500 };
	const queued = step(0, burst, 1);
	assert.equal(queued.dropped, 0);
	assert.equal(queued.depth, 450);
	assert.equal(step(0, { ...burst, queue: false }, 1).dropped, 450);
	assert.equal(step(QUEUE_LIMIT, burst, 1).status, 'ON FIRE');
	assert.equal(step(0, { ...base, workers: 0 }, 1).latencyMs, Infinity);
});
