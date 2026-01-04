export const publishedPaper = {
  title:
    "Pixel Saturation Applied for Cloud Cover Estimation in Ground based All Sky Images",
  authors: ["Anusha Shetty", "Co-authors"],
  publications: [
    {
      venue: "PNR Journal",
      year: "2023",
      link: "https://www.pnrjournal.com/index.php/home/article/view/812/631",
    },
    {
      venue: "ICEAT 2022 Conference Proceedings",
      year: "2022",
      link: "https://www.scribd.com/document/862369588/ICEAT-2022-Proceedings",
      section: "Section 233",
    },
  ],
  keyFindings: [
    "Achieved 92.49% accuracy in cloud cover estimation",
    "Successfully tested on SHWIMSEG dataset across full cloud cover range (0-100%)",
    "Validated on real-world images from PYRA300C camera module",
    "Demonstrated direct correlation between cloud cover and precipitation under suitable condictions",
  ],
  methodology:
    "Pixel saturation-based approach for analyzing groud-based all-sky images",
  tools: ["Computer Vision", "Image Processing", "PYRA300C Camera", "Python"],
};

export const researchTopics = [
  {
    id: 1,
    title: "LangChain",
    category: "GenAI Frameworks",
    status: "Applied in PoC",
    period: "Continuous",
    motivation:
      "Exploring LangChain for building LLM-powered applications. Researching on the genai framework capabilities, integrations, and best practices.",
    keyLearnings: [
      "Retrieval-Augmented Generation (RAG) implementation using LangChain",
      "Usage of various LLM providers (OpenAI, Azure OpenAI, HuggingFace, Gemini, Nvidia)",
      "Integration with vector databases (Pinecone, FAISS, Qdrant)",
      "Prompt engineering and optimization techniques",
      "Chains, Agents, and Tool usage in LangChain",
    ],
    applications: [
      "LLM application development: Build applications that combine language models with prompts, tools, and external data sources.",
      "Retrieval-augmented generation (RAG): Connect LLMs to documents, databases, and vector stores for grounded responses.",
      "Agent-based systems: Create agents that can reason, plan, and use tools to complete tasks autonomously.",
      "Workflow orchestration: Chain multiple LLM calls and processing steps into structured pipelines.",
      "Integration ecosystem: Easily integrate with many models, APIs, databases, and cloud services for rapid development.",
    ],
    // technologies: ["LangGraph", "LangChain", "Python"],
    resources: ["https://docs.langchain.com/oss/python/langchain/overview"],
    relatedProjects: [
      "GenAI Chatbot Accelerator for XR",
      "Multi-agent Orchestration",
    ],
  },
  {
    id: 2,
    title: "LangGraph",
    category: "GenAI Frameworks",
    status: "Applied in PoC",
    period: "Continuous",
    motivation:
      "Exploring the graph-based approach for building LLM-powered applications. Researching on the genai framework capabilities, integrations, and best practices.",
    keyLearnings: [
      "Multi agent orchestration using LangGraph",
      "Usage of various LLM providers (OpenAI, Azure OpenAI, HuggingFace, Gemini, Nvidia)",
      "Node and edge concepts in LangGraph",
      "Build complex workflows using graph structures",
    ],
    applications: [
      "Stateful agent workflows: Build multi-step, stateful AI agents with explicit control over memory and execution flow.",
      "Multi-agent coordination: Define graphs where multiple agents collaborate, delegate tasks, and pass context between nodes.",
      "Complex decision logic: Implement branching, loops, and conditional paths for advanced reasoning and task execution.",
      "Reliable production agents: Add checkpoints, retries, and human-in-the-loop steps for safer, more controllable deployments.",
      "Agent lifecycle management: Track and manage agent state across long-running or asynchronous workflows.",
    ],
    // technologies: ["LangGraph", "LangChain", "Python"],
    resources: ["https://docs.langchain.com/oss/python/langgraph/overview"],
    relatedProjects: ["Multi-agent Orchestration"],
  },
  {
    id: 3,
    title: "Yolo",
    category: "Computer Vision",
    status: "Applied in PoC",
    period: "2023 - 2024",
    motivation:
      "Exploring Yolo for building computer vision applications. Researching on the Yolo framework capabilities, integrations, and best practices.",
    keyLearnings: [
      "Ultralytics provides easy-to-use implementations of Yolo models",
      "Usage of various pre-trained Yolo models for object detection",
      "Custom training and fine-tuning of Yolo models on specific datasets",
      "Integration with Python applications for real-time object detection",
      "Used makesense.ai for data annotation and labeling",
      "Explored model optimization techniques for better performance",
    ],
    applications: [
      "Real-time object detection: Detect and classify objects in images and video streams with high speed and accuracy.",
      "Video analytics & surveillance: Monitor people, vehicles, and activities for security, traffic, and safety applications.",
      "Autonomous systems: Enable perception for robots, drones, and self-driving vehicles.",
      "Industrial inspection: Identify defects, anomalies, or missing components in manufacturing and quality control.",
      "Custom computer vision solutions: Train and deploy custom models for domain-specific detection tasks using labeled datasets.",
    ],
    // technologies: ["LangGraph", "LangChain", "Python"],
    resources: [
      "https://docs.ultralytics.com/yolov5/",
      "https://www.makesense.ai/",
      "https://docs.ultralytics.com/models/yolov8/",
    ],
    relatedProjects: ["Car Dashboard Icon - Object Detection"],
  },
  {
    id: 4,
    title: "Langflow",
    category: "Automation Tools",
    status: "Exploration",
    period: "2023 - 2024",
    motivation:
      "Exploring Langflow for building multi-agent workflows with no-code. Researching on the Langflow framework capabilities, integrations, and best practices.",
    keyLearnings: [
      "Visual interface for designing and managing LLM workflows",
      "Drag-and-drop functionality for creating complex chains and agents",
      "Integration with various LLM providers and tools",
    ],
    applications: [
      "Visual LLM workflow design: Build and modify LLM and agent pipelines using a drag-and-drop, no-code/low-code interface.",
      "Rapid prototyping: Quickly experiment with prompts, chains, agents, and tools without writing extensive code.",
      "RAG application development: Design and test retrieval-augmented generation workflows with vector databases and document loaders.",
      "Framework integration: Works on top of LangChain and integrates with multiple LLMs, embeddings, and data sources.",
      "Deployment & collaboration: Export workflows as APIs or Python code, making it easier to deploy and share AI applications.",
    ],
    // technologies: ["LangGraph", "LangChain", "Python"],
    resources: ["https://docs.langflow.org/"],
    relatedProjects: ["Tried to build a simple chatbot application"],
  },
  {
    id: 5,
    title: "AgentIQ",
    category: "GenAI Frameworks",
    status: "Applied in PoC",
    period: "Continuous",
    motivation:
      "Exploring AgentIQ for building multi-agent workflows with no-code. Researching on the AgentIQ framework capabilities, integrations, and best practices.",
    keyLearnings: [
      "Creation of YAML based agent definitions.",
      "Easy creation of tools and agents using predefined templates.",
      "Well defined react agents, tool calling agents, etc.",
    ],
    applications: [
      "Multi-agent orchestration: Connect and coordinate AI agents built on different frameworks into a single, unified workflow.",
      "Enterprise AI integration: Enable scalable, reusable agentic workflows for tasks like customer support, document processing, and knowledge retrieval.",
      "Performance profiling & optimization: Monitor latency, token usage, and tool performance to optimize efficiency and reduce compute costs.",
      "Observability & debugging: Provide end-to-end visibility into agent interactions using telemetry and monitoring tools.",
      "Evaluation & reliability: Test, benchmark, and validate agent workflows (including RAG systems) to ensure accuracy and consistency in production.",
    ],
    // technologies: ["LangGraph", "LangChain", "Python"],
    resources: [
      "https://docs.nvidia.com/nemo/agent-toolkit/1.0/",
      "https://docs.nvidia.com/nemo/agent-toolkit/1.3/index.html",
      "https://github.com/NVIDIA/NeMo-Agent-Toolkit",
    ],
    relatedProjects: ["Multi-agent Orchestration"],
  },
  {
    id: 6,
    title: "MCP Tools and Servers",
    category: "Cloud AI/ Remote AI",
    status: "Exploration",
    period: "Continuous",
    motivation:
      "Exploring MCP Tools and Servers for building multi-agent workflows. Researching on the MCP capabilities to integrate with various AI frameworks and tools.",
    keyLearnings: [
      "Creation of MCP server instances by hosting tools that are domain based.",
      "Integration of MCP clients in the agent frameworks to enable tool usage.",
    ],
    applications: [
      "Standardized tool integration for AI agents: MCP tools let AI systems invoke real‑world actions (like querying databases, calling APIs, writing files, triggering workflows) in a consistent, machine‑readable way",
      "Bridging LLMs to external systems: MCP servers act as intermediaries that expose tools and data sources to AI clients, enabling models to fetch real‑time information and perform tasks outside their training data",
      "Enterprise automation: Use MCP servers to automate workflows across cloud services, CRM systems, IT infrastructure, analytics platforms, and other business‑critical systems.",
      "Security and access control: MCP servers can enforce authentication and authorization rules for external interactions, helping ensure agents only perform permitted actions.",
      "Scalable multi‑tool architectures: Aggregate and orchestrate many tools (locally or remotely) under a unified MCP interface, simplifying tool discovery and use across distributed environments.",
    ],
    // technologies: ["LangGraph", "LangChain", "Python"],
    resources: ["https://modelcontextprotocol.io/docs/getting-started/intro"],
    relatedProjects: ["Multi-agent Orchestration"],
  },
];
