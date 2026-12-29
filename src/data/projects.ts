export interface Project {
	name: string;
	blurb: string;
	year: 2025 | 2026;
	status: 'Active' | 'Shipped' | 'Live' | 'Preprint';
	/** Index into EXPERTS in lib/router.ts */
	expert: 0 | 1 | 2 | 3;
	tags: string[];
	links: { label: string; href: string }[];
	featured?: boolean;
}

const gh = (repo: string) => ({ label: 'Code', href: `https://github.com/fyunusa/${repo}` });

export const projects: Project[] = [
	{
		name: 'Sparse upcycling on a CPU',
		blurb: 'Dense Qwen2.5-0.5B turned into a 4-expert MoE on consumer hardware, with a failure analysis.',
		year: 2026, status: 'Preprint', expert: 0, featured: true,
		tags: ['PyTorch', 'Transformers', 'MoE'],
		links: [{ label: 'Story', href: '/research#moe' }, gh('moe-train')],
	},
	{
		name: 'RAG misalignment in academic text',
		blurb: 'An evaluation harness measuring the gap between what RAG retrieves and what it generates.',
		year: 2026, status: 'Active', expert: 0, featured: true,
		tags: ['Python', 'RAG', 'Evaluation'],
		links: [{ label: 'Story', href: '/research#rag' }, gh('rag-misalignment-academic-text')],
	},
	{
		name: 'LLMesh',
		blurb: 'PHP AI SDK that works everywhere, including Laravel: agents, tools, RAG, structured output.',
		year: 2026, status: 'Active', expert: 2, featured: true,
		tags: ['PHP', 'SDK', 'Agents'],
		links: [gh('llmesh'), { label: 'Packagist', href: 'https://packagist.org/packages/llmesh/core' }],
	},
	{
		name: 'Wazobia Agent',
		blurb: 'AI assistant for Nigerian languages, with RAG-driven institutional query and voice.',
		year: 2025, status: 'Shipped', expert: 1, featured: true,
		tags: ['FastAPI', 'RAG', 'Voice'],
		links: [{ label: 'Live', href: 'https://lnkd.in/exyywpep' }, gh('wazobia-agent-backend')],
	},
	{
		name: 'OmniFile',
		blurb: 'Local-first AI file manager for Mac and Windows: smart folders, offline transcription, deep search.',
		year: 2026, status: 'Shipped', expert: 2, featured: true,
		tags: ['Electron', 'Node.js', 'Vector search'],
		links: [gh('omni-file')],
	},
	{
		name: 'PromptGuard',
		blurb: 'Retries, fallback chains, type-safe validation, caching and cost tracking for LLM calls.',
		year: 2025, status: 'Shipped', expert: 2, featured: true,
		tags: ['Python', 'Reliability'],
		links: [{ label: 'PyPI', href: 'https://pypi.org/project/promptguard-pro/' }, gh('promptguard')],
	},
	{
		name: 'PromptLint',
		blurb: 'CLI that analyses prompts for clarity, cost and security, with real token counting.',
		year: 2025, status: 'Shipped', expert: 2,
		tags: ['Python', 'CLI'],
		links: [{ label: 'PyPI', href: 'https://pypi.org/project/promptlint/' }, gh('promptlint')],
	},
	{
		name: 'OSBTS',
		blurb: 'TypeScript generator for NestJS entities, DTOs, controllers and services with Swagger.',
		year: 2025, status: 'Shipped', expert: 1,
		tags: ['NestJS', 'TypeORM', 'Codegen'],
		links: [{ label: 'npm', href: 'https://www.npmjs.com/package/osbts' }],
	},
	{
		name: 'Aura CSS',
		blurb: 'Semantic, attribute-based CSS library with zero runtime.',
		year: 2026, status: 'Shipped', expert: 2,
		tags: ['CSS', 'npm'],
		links: [{ label: 'npm', href: 'https://www.npmjs.com/package/useaura' }, gh('aura')],
	},
	{
		name: 'DataForge AI',
		blurb: 'Browser tool that turns PDFs, text and conversations into clean AI training datasets.',
		year: 2025, status: 'Shipped', expert: 0,
		tags: ['Datasets', 'React'],
		links: [{ label: 'Live', href: 'https://lnkd.in/dFf8KBEM' }, gh('dataforge-ai')],
	},
	{
		name: 'Real Dev',
		blurb: 'Developer knowledge platform and live talk show.',
		year: 2026, status: 'Live', expert: 3,
		tags: ['Community', 'Video'],
		links: [{ label: 'YouTube', href: 'https://www.youtube.com/@real_dev_hq' }],
	},
	{
		name: 'AI Hub',
		blurb: 'Curated search over open-source models, datasets and engineering tools.',
		year: 2025, status: 'Shipped', expert: 0,
		tags: ['Search', 'Directory'],
		links: [{ label: 'Live', href: 'https://lnkd.in/dEeEgTsk' }],
	},
	{
		name: 'Public APIs',
		blurb: 'Discover free public APIs by category and authentication type.',
		year: 2025, status: 'Shipped', expert: 1,
		tags: ['APIs', 'Directory'],
		links: [{ label: 'Live', href: 'https://lnkd.in/dn8DNU3G' }],
	},
	{
		name: 'DevPlay Hub',
		blurb: 'Playful interactive animations and Easter eggs for engineering team breaks.',
		year: 2025, status: 'Shipped', expert: 3,
		tags: ['Frontend', 'Animation'],
		links: [{ label: 'Live', href: 'https://lnkd.in/duuWJJPD' }, gh('DevPlay')],
	},
];
