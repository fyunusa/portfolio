// Deliberately small fluid model of API -> queue -> workers -> database.

export const SLOTS_PER_WORKER = 50;
export const QUEUE_LIMIT = 5000;

export interface SimConfig {
	rps: number;
	workers: number;
	indexed: boolean;
	queue: boolean;
}

export type Status = 'HEALTHY' | 'DEGRADED' | 'ON FIRE';

export interface SimResult {
	depth: number;
	dropped: number;
	processed: number;
	latencyMs: number;
	capacity: number;
	status: Status;
}

export const serviceMs = (indexed: boolean) => (indexed ? 150 : 3000);

export const capacity = (config: SimConfig) =>
	(config.workers * SLOTS_PER_WORKER * 1000) / serviceMs(config.indexed);

export function step(depth: number, config: SimConfig, dt: number): SimResult {
	const cap = capacity(config);
	const waiting = (config.queue ? depth : 0) + config.rps * dt;
	const processed = Math.min(waiting, cap * dt);
	let backlog = waiting - processed;
	let dropped = 0;

	const limit = config.queue ? QUEUE_LIMIT : 0;
	if (backlog > limit) {
		dropped = backlog - limit;
		backlog = limit;
	}

	const wait = backlog === 0 ? 0 : cap === 0 ? Infinity : (backlog / cap) * 1000;
	const latencyMs = cap === 0 ? Infinity : serviceMs(config.indexed) + wait;
	const status: Status =
		dropped > 1e-6 || cap === 0 ? 'ON FIRE' : latencyMs > 1000 ? 'DEGRADED' : 'HEALTHY';

	return { depth: backlog, dropped, processed, latencyMs, capacity: cap, status };
}
