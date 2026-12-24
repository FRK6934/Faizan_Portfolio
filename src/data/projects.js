// Source: NIT_Warangal_Resume.pdf.
// Add 2-4 more projects here as you build them; the section renders whatever is in this list.

const projects = [
  {
    name: 'Papeer',
    slug: 'papeer',
    category: 'RAG',
    summary: 'AI document & web research assistant',
    description:
      'A conversational RAG assistant for exploring, verifying and chatting with documents and web pages using LLMs.',
    highlights: [
      'Routes each query through LangGraph to one of three workflows (retrieval, claim verification or direct answering) based on detected intent.',
      'Benchmarked with LangSmith tracing: 4.4s–21.3s latency at ~$0.0005 per query, pinpointing retrieval’s dual agent-tool round trips as the main latency and cost bottleneck.',
    ],
    stats: [
      { value: '3', label: 'Intent-routed workflows' },
      { value: '4.4–21.3s', label: 'Latency (LangSmith)' },
      { value: '~$0.0005', label: 'Cost per query' },
    ],
    stack: ['LangGraph', 'LangChain', 'LangSmith', 'Qdrant', 'Supabase', 'Python'],
    links: {
      source: 'https://github.com/FRK6934/Papeer_Backend',
      live: null, // TODO: add live demo URL if deployed
    },
    image: null, // TODO: add a screenshot to src/assets and import it here
  },
  {
    name: 'Azure AI Agent',
    slug: 'azure-ai-agent',
    category: 'AI Agent',
    summary: 'Expense tracking assistant',
    description:
      'An LLM-powered expense tracking agent built with Semantic Kernel and Azure OpenAI, using automatic tool calling.',
    highlights: [
      'Built a Semantic Kernel agent powered by Azure OpenAI (GPT-4o) with automatic function calling to retrieve and manage expense transactions through MCP tools.',
      'Developed a custom MCP expense server backed by Supabase and exposed the agent through a FastAPI REST API for real-time expense tracking and querying.',
    ],
    stats: [
      { value: 'GPT-4o', label: 'Model (Azure OpenAI)' },
      { value: 'MCP', label: 'Custom tool server' },
      { value: 'REST', label: 'FastAPI interface' },
    ],
    stack: ['Python', 'Semantic Kernel', 'Azure OpenAI', 'MCP', 'FastAPI', 'Supabase'],
    links: {
      source: 'https://github.com/FRK6934/Azure_AI_Agent-Frontend',
      live: null, // TODO: add live demo URL if deployed
    },
    image: null, // TODO: add a screenshot to src/assets and import it here
  },
]

export default projects
