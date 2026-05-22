export const projects = [
  {
    id: 1,
    title: "GenAI Chatbot Accelerator for XR",
    category: "GenAI",
    type: "Accelerator",
    description:
      "An accelerator platform that integrates document embeddings to enable users to query and interact with their own documents intelligently. The platform also allows users to choose their preferred LLM provider, offering flexibility and customization based on performance, cost, or capability.",
    technologies: [
      "Python",
      "LangChain",
      "Azure OpenAI",
      "Gemini",
      "NVIDIA build",
      "FastAPI",
      "Uvicorn",
      "FAISS Vector DB",
    ],
    duration: "2023",
    role: "Software Engineer @ PSL",
    keyFeatures: [
      "Document embedding and semantic search",
      "Choice of LLM provider (OpenAI, Nvidia, Gemini, etc.)",
      "Unified API for consistent LLM interactions",
      "High-performance embedding and retrieval pipeline",
      "User-friendly document upload and management",
      "Interactive chat-style query interface",
      "Source snippet extraction for transparency",
    ],
    impact:
      "This accelerator significantly improves how users interact with complex or large documents by enabling fast, intelligent, and natural-language querying. It enhances productivity and accessibility by eliminating the need to manually search through files, allowing users to retrieve precise insights instantly. With support for multiple LLM providers, the platform offers flexibility to balance cost, speed, and accuracy, ultimately improving decision-making with more context-aware and reliable responses.",
    challenges:
      "Building such a system comes with notable challenges, including ensuring consistent performance and response quality across different LLM providers, each of which may behave differently. Protecting user data is also critical, especially when handling sensitive documents that require strict security and privacy measures. Additionally, scaling vector databases, managing storage, and maintaining fast embedding pipelines can become complex as data volume grows. Finally, variability in document structure and content can affect how accurately the system understands and retrieves information.",
    award: "Bravo Individual Award",
  },
  {
    id: 2,
    title: "Spam website Detector",
    category: "GenAI",
    type: "Accelerator",
    description:
      "The system takes a seed URL provided by the user and automatically extracts relevant keywords from its content. Using these keywords, it searches the web for similar websites and analyzes their content. An LLM is then used to evaluate multiple factors—such as tag matching, tech stack similarity, and overall content relevance—to generate detailed scores. Based on these scores and the comprehensive report produced by the LLM, the system determines whether the website should be flagged.",
    technologies: [
      "Python",
      "Website Scraping",
      "IP Determiner",
      "Azure OpenAI",
      "FastAPI",
      "Uvicorn",
    ],
    duration: "2023",
    role: "Software Engineer @ PSL",
    keyFeatures: [
      "Automated keyword extraction from the seed URL",
      "Web search for similar or related websites",
      "LLM-based evaluation of tag match, tech stack similarity, and content similarity",
      "Scoring system with detailed LLM-generated analysis",
      "Automatic flagging of websites based on overall similarity and risk indicators",
    ],
    impact:
      "This system streamlines the process of identifying websites that resemble or mimic a given source, making it easier to detect potential duplicates, suspicious sites, or competitors. By leveraging LLM-driven analysis, it provides deeper and more accurate comparisons than simple keyword matching, improving decision-making. The automated scoring and flagging mechanism also enhances efficiency by reducing manual review efforts.",
    challenges:
      "Building this system requires overcoming complex issues such as reliably extracting meaningful keywords from diverse website structures and ensuring accurate similarity assessments across varied content types. Web search results may introduce noise or irrelevant sites, requiring intelligent filtering. LLM-based evaluations can be computationally expensive, and maintaining consistent scoring across different website types can be challenging. Additionally, handling dynamic or JavaScript-heavy sites adds technical complexity.",
    award: null,
  },
  {
    id: 3,
    title: "Car Dashboard Icon - Object Detection",
    category: "Computer Vision",
    type: "PoC",
    description:
      "This project focuses on building an intelligent system that detects and explains car dashboard warning indicators using computer vision and large language models. The system captures images or video frames of a car dashboard, identifies the blinking indicator using a YOLO-based object detection model, and determines the specific warning light. Once the indicator is recognized, its label is passed to a Large Language Model (LLM), which generates a clear explanation of the issue, the possible causes, and recommended actions to resolve it. The goal of this project is to assist drivers in understanding vehicle warnings quickly and accurately without referring to manuals.",
    technologies: [
      "YOLO",
      "Python",
      "Large Language Model",
      "FastAPI",
      "Uvicorn",
    ],
    duration: "2023",
    role: "Software Engineer @ PSL",
    keyFeatures: [
      "Real-time Object Detection: Utilizes the YOLO (You Only Look Once) model to detect and classify dashboard warning indicators from live or recorded input.",
      "Blinking Indicator Recognition: Focuses specifically on detecting active (blinking) warning lights to avoid false positives.",
      "AI-Powered Explanation: Integrates an LLM to provide human-readable explanations of detected indicators.",
      "Actionable Guidance: Suggests possible reasons for the warning and recommended steps to resolve the issue.",
    ],
    impact:
      "This project significantly improves driver awareness and safety by providing instant, easy-to-understand explanations of car dashboard warning indicators without requiring users to consult vehicle manuals or external resources. By combining real-time object detection with AI-generated explanations, the system enables drivers to quickly identify potential vehicle issues and take timely corrective actions. It demonstrates a practical application of computer vision and large language models working together to solve a real-world problem, highlighting the usefulness of AI in enhancing user experience and decision-making in automotive systems.",
    challenges:
      "The project faced several challenges, including handling variations in dashboard designs across different car models, dealing with inconsistent lighting conditions and glare that affected detection accuracy, and reliably identifying only active blinking indicators to avoid false detections. Collecting a diverse and well-labeled dataset of dashboard icons was time-consuming, and optimizing the YOLO model to achieve accurate real-time performance while maintaining efficiency posed additional technical constraints.",
    award: "Bravo Team Award",
  },
  {
    id: 4,
    title: "Multi-agent Orchestration",
    category: "Agentic AI",
    type: "PoC",
    description:
      "Built multi-agent setup using different frameworks:\n 1. AWS Orchestrator \n 2. Autogen \n 3. LangGraph \n 4. Google ADK \n 5. Semantic Kernel",
    technologies: ["Python", "Langchain", "FastAPI", "Uvicorn"],
    duration: "",
    role: "Software Engineer @ PSL",
    keyFeatures: [
      "Built a scalable multi-agent orchestration system using AWS Orchestrator, AutoGen, LangGraph, Google ADK, and Semantic Kernel",
      "Enabled agent collaboration, task delegation, and stateful workflow execution across heterogeneous frameworks",
      "Implemented tool calling, shared memory, and dynamic task routing in a framework-agnostic architecture",
    ],
    impact:
      "Improved automation and task parallelization for complex workflows by enabling coordinated collaboration among multiple AI agents, resulting in more adaptable and scalable intelligent systems.",
    challenges:
      "Addressed cross-framework interoperability, consistent state and context management, and debugging of distributed multi-agent behaviors in cloud-scale environments.",
    award: "Bravo Team Award",
  },
  {
    id: 5,
    title: "Insurance Chatbot",
    category: "GenAI",
    type: "Hackathon",
    description:
      "Built an insurance chatbot that can answer user queries related to insurance policies, claims, and coverage. The chatbot uses a large language model to understand user questions and provide accurate and helpful responses based on the retrieved information.",
    technologies: [
      "Python",
      "Langchain",
      "FastAPI",
      "Uvicorn",
      "RAG",
      "Vector DB",
      "FAISS",
    ],
    duration: "",
    role: "Software Engineer @ PSL",
    keyFeatures: [
      "Used RAG (Retrieval-Augmented Generation) to enhance the chatbot's ability to provide accurate and contextually relevant responses by retrieving information from a vector database (FAISS) containing insurance-related documents and FAQs.",
      "Implemented a user-friendly interface for users to interact with the chatbot, allowing them to ask questions about insurance policies, claims, and coverage.",
      "Used LLM to understand user queries and generate helpful responses, improving customer support and engagement in the insurance domain.",
      "Used langchain to manage the conversation flow and integrate various components of the chatbot, ensuring a seamless user experience.",
    ],
    impact:
      "Improved customer support and engagement in the insurance domain by providing accurate and contextually relevant responses to user queries.",
    challenges:
      "Ensuring to avoid hallucinations and providing accurate information from the vector database, as well as managing the conversation flow effectively to handle a wide range of insurance-related queries.",
    award: null,
  },
];
