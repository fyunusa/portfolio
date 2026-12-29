export interface Role {
	hash: string;
	title: string;
	company: string;
	period: string;
	place: string;
	summary: string;
	points: string[];
}

export const experience: Role[] = [
	{
		hash: 'HEAD',
		title: 'Independent AI Researcher & Engineer',
		company: 'Bitwize Digital Limited',
		period: 'Present',
		place: 'Nigeria · Remote',
		summary: 'research: MoE upcycling, RAG evaluation',
		points: [
			'Reproduced sparse upcycling (dense → 4-expert MoE) end to end on CPU-only hardware and wrote up the failure analysis.',
			'Studying retrieval–generation misalignment in RAG over institutional and academic text.',
		],
	},
	{
		hash: 'a3f9c1e',
		title: 'Lead Backend Engineer',
		company: 'MUST Company',
		period: 'Mar 2024 – May 2026',
		place: 'South Korea · Remote · Fintech',
		summary: 'perf: event-driven fintech platform, 3s → 150ms',
		points: [
			'Promoted to Backend Lead on a new team after about a year as a Laravel full-stack developer.',
			'Architected and led a Node.js/TypeScript microservices fintech platform with RabbitMQ for async transaction processing.',
			'Planned and executed the migration of legacy Laravel services to modular Node.js/TypeScript.',
			'Optimised PostgreSQL queries and indexing, taking API response time from 3s to 150ms.',
			'Mentored 5 backend engineers on microservice design and security.',
		],
	},
	{
		hash: '7c2e0b4',
		title: 'Backend & AI Engineer',
		company: 'Manaknight Digital',
		period: 'Jan 2023 – Mar 2025',
		place: 'Ontario, Canada · Remote',
		summary: 'feat: production RAG for fintech documents',
		points: [
			'Engineered production RAG pipelines with OpenAI, Claude, Gemini and Cohere over Pinecone and ChromaDB.',
			'Built FastAPI and Node.js APIs with Celery + Redis background processing and sub-100ms average latency.',
			'Designed multi-tenant architecture on a shared codebase with 85%+ test coverage and full CI/CD.',
		],
	},
	{
		hash: '51bd8a0',
		title: 'Technical Lead (part-time)',
		company: 'Edawhtechnologies',
		period: 'Jan 2023 – Apr 2024',
		place: 'Ibadan, Nigeria',
		summary: 'chore: own architecture and mentoring',
		points: ['Oversaw client delivery, architecture decisions and mentoring for the local engineering team.'],
	},
	{
		hash: '29e4d77',
		title: 'Full-Stack Developer',
		company: 'Edawhtechnologies',
		period: 'Mar 2021 – Dec 2022',
		place: 'Ibadan, Nigeria',
		summary: "feat: Nigeria's national COVID travel portal",
		points: [
			"Architected the backend for Nigeria's national COVID travel portal and a high-concurrency media platform.",
			'Delivered MVPs from concept to production in 3–6 months and introduced code review that cut bugs by 40%.',
		],
	},
	{
		hash: '0000001',
		title: 'WordPress Developer',
		company: 'GEM Centre for Human Capital Development',
		period: 'Oct 2019 – Oct 2021',
		place: 'Oyo State, Nigeria',
		summary: 'init: first commit',
		points: ['Built institutional platforms with custom themes, plugins, OAuth2/JWT auth, data pipelines and RBAC.'],
	},
];
