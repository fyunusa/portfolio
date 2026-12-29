// A toy sparse-MoE router: keyword logits -> softmax(T) -> top-2 -> renormalise.

export interface Fact {
	triggers: string[];
	text: string;
	link?: { label: string; href: string };
}

export interface Expert {
	id: number;
	name: string;
	tagline: string;
	color: string;
	vocab: string[];
	fallback: Fact;
	facts: Fact[];
}

export const EXPERTS: Expert[] = [
	{
		id: 0,
		name: 'Researcher',
		tagline: 'MoE · RAG · evaluation',
		color: '#2434ff',
		vocab: ['research', 'paper', 'study', 'moe', 'mixture', 'rag', 'retrieval', 'model', 'train', 'eval', 'experiment', 'llm', 'ai', 'ml', 'science', 'benchmark', 'transformer', 'hallucination', 'publish'],
		fallback: {
			triggers: [],
			text: 'I study where AI systems quietly break. My latest case study upcycles Qwen2.5-0.5B into a 4-expert MoE on a CPU, and documents a failure the loss curve hid.',
			link: { label: 'Read the research', href: '/research' },
		},
		facts: [
			{
				triggers: ['rag', 'retrieval', 'hallucination', 'document', 'academic'],
				text: 'I am studying the gap between retrieval quality and generation faithfulness in RAG over academic text, using a reproducible evaluation harness. The paper is in progress.',
				link: { label: 'See the RAG study', href: '/research#rag' },
			},
			{
				triggers: ['moe', 'mixture', 'train', 'transformer', 'perplexity', 'gpu', 'cpu'],
				text: 'Held-out perplexity went 16.62 (dense) → 17.17 (my broken run) → 12.56 (fixed). One small model, single runs, and the paper says so.',
				link: { label: 'Replay the bug', href: '/research#moe' },
			},
		],
	},
	{
		id: 1,
		name: 'Backend',
		tagline: 'queues · Postgres · fintech',
		color: '#ff4a12',
		vocab: ['backend', 'api', 'slow', 'latency', 'database', 'postgres', 'sql', 'queue', 'rabbitmq', 'microservice', 'scale', 'server', 'node', 'nestjs', 'typescript', 'fintech', 'payment', 'migration', 'system', 'architecture', 'infrastructure', 'docker', 'crash', 'bug', 'fix', 'performance'],
		fallback: {
			triggers: [],
			text: 'Backend is where I live: event-driven Node.js/TypeScript microservices, RabbitMQ, PostgreSQL, and fintech systems that have to stay correct.',
			link: { label: 'Break my backend', href: '/#lab' },
		},
		facts: [
			{
				triggers: ['slow', 'latency', 'database', 'postgres', 'sql', 'performance', 'fix'],
				text: 'At MUST Company I cut API response time from 3s to 150ms through query and indexing work. You can flip that exact switch in the lab below.',
				link: { label: 'Flip the index', href: '/#lab' },
			},
			{
				triggers: ['migration', 'php', 'laravel', 'legacy', 'nestjs', 'microservice', 'architecture'],
				text: 'I planned and ran a legacy PHP (Laravel) → modular NestJS migration, with patterns and service templates the team could reuse.',
				link: { label: 'Career log', href: '/resume' },
			},
		],
	},
	{
		id: 2,
		name: 'Builder',
		tagline: 'open source · SDKs · tools',
		color: '#0a7d4f',
		vocab: ['build', 'built', 'project', 'show', 'tool', 'open', 'source', 'github', 'library', 'sdk', 'package', 'npm', 'pypi', 'ship', 'llmesh', 'aura', 'css', 'frontend', 'prompt', 'cli', 'php', 'laravel', 'contribute', 'code'],
		fallback: {
			triggers: [],
			text: 'I ship my own tools: LLMesh, Aura CSS, PromptGuard, PromptLint, OmniFile and OSBTS. I also contribute to urllib3 and Wagtail.',
			link: { label: 'Open the registry', href: '/projects' },
		},
		facts: [
			{
				triggers: ['llmesh', 'php', 'laravel', 'sdk', 'agent'],
				text: 'LLMesh is my PHP AI SDK: a framework-agnostic core with agents, tools, RAG and structured output, plus OpenAI, Anthropic and Laravel adapters.',
				link: { label: 'LLMesh on GitHub', href: 'https://github.com/fyunusa/llmesh' },
			},
			{
				triggers: ['prompt', 'reliability', 'retry', 'lint', 'cost'],
				text: 'PromptGuard adds retries, fallback chains and validation around LLM calls. PromptLint scores prompts for clarity, cost and security.',
				link: { label: 'Open the registry', href: '/projects' },
			},
			{
				triggers: ['css', 'aura', 'frontend', 'design'],
				text: 'Aura CSS is my zero-runtime, attribute-based CSS library, published on npm as useaura.',
				link: { label: 'Aura CSS on npm', href: 'https://www.npmjs.com/package/useaura' },
			},
		],
	},
	{
		id: 3,
		name: 'Human',
		tagline: 'Nigeria · mentor · hire me',
		color: '#d1127a',
		vocab: ['who', 'you', 'hire', 'hireable', 'job', 'work', 'available', 'contact', 'email', 'remote', 'team', 'lead', 'mentor', 'nigeria', 'language', 'hausa', 'talk', 'youtube', 'podcast', 'community', 'hello', 'hi', 'hey'],
		fallback: {
			triggers: [],
			text: 'I am Umar Farouk Yunusa, a Nigerian engineer and independent researcher at Bitwize Digital Limited, working remotely across EU and North American timezones.',
			link: { label: 'Read my model card', href: '/about' },
		},
		facts: [
			{
				triggers: ['hire', 'hireable', 'job', 'available', 'contact', 'email'],
				text: 'Let us talk: fyunusa.tech@gmail.com. I work async with EU and North American overlap.',
				link: { label: 'Email me', href: 'mailto:fyunusa.tech@gmail.com' },
			},
			{
				triggers: ['team', 'lead', 'mentor', 'manage'],
				text: 'I have led backend teams and mentored 15+ engineers on architecture, security and AI integration.',
				link: { label: 'Career log', href: '/resume' },
			},
			{
				triggers: ['talk', 'youtube', 'podcast', 'community'],
				text: 'I founded Real Dev, a developer knowledge platform and live talk show on YouTube.',
				link: { label: 'Watch Real Dev', href: 'https://www.youtube.com/@real_dev_hq' },
			},
			{
				triggers: ['language', 'hausa', 'yoruba', 'igbo', 'nigeria'],
				text: 'I speak English and Hausa, and built Wazobia Agent so AI can answer people in Nigerian languages.',
				link: { label: 'Wazobia on GitHub', href: 'https://github.com/fyunusa/wazobia-agent-backend' },
			},
		],
	},
];

export const TOP_K = 2;

export function tokenize(text: string): string[] {
	return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

// Short words must match exactly; longer ones also match inflections ("building").
function matches(token: string, word: string): boolean {
	return token === word || token === `${word}s` || (word.length >= 4 && token.startsWith(word));
}

function hits(tokens: string[], words: string[]): number {
	return tokens.filter((t) => words.some((w) => matches(t, w))).length;
}

export function softmax(logits: number[], temperature = 1): number[] {
	const scaled = logits.map((l) => l / Math.max(temperature, 0.05));
	const max = Math.max(...scaled);
	const exps = scaled.map((l) => Math.exp(l - max));
	const sum = exps.reduce((a, b) => a + b, 0);
	return exps.map((e) => e / sum);
}

export interface RouteResult {
	tokens: string[];
	probs: number[];
	picks: { expert: Expert; weight: number; fact: Fact }[];
}

export function route(
	text: string,
	{ temperature = 1, usage = [0, 0, 0, 0], balance = false } = {},
): RouteResult {
	const tokens = tokenize(text);
	const meanUsage = usage.reduce((a, b) => a + b, 0) / usage.length;
	const logits = EXPERTS.map((expert, i) => {
		// Specific fact triggers count on top of the expert's general vocabulary.
		const score = 1.4 * hits(tokens, expert.vocab) + 0.8 * hits(tokens, expert.facts.flatMap((f) => f.triggers));
		// Load balancing penalises experts that have been picked more than average.
		return balance ? score - 0.6 * (usage[i] - meanUsage) : score;
	});
	const probs = softmax(logits, temperature);
	const top = probs
		.map((p, id) => ({ id, p }))
		.sort((a, b) => b.p - a.p || a.id - b.id)
		.slice(0, TOP_K);
	const total = top.reduce((a, b) => a + b.p, 0);
	const picks = top.map(({ id, p }) => {
		const expert = EXPERTS[id];
		let fact = expert.fallback;
		let best = 0;
		for (const candidate of expert.facts) {
			const score = hits(tokens, candidate.triggers);
			if (score > best) {
				best = score;
				fact = candidate;
			}
		}
		return { expert, weight: p / total, fact };
	});
	return { tokens, probs, picks };
}
