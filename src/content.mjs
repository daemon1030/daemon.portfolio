export const profile = {
  name: 'Dongmin Shin', koreanName: '신동민',
  email: 'daemon1030@naver.com', github: 'https://github.com/daemon1030',
  intro: 'I build explainable, efficient\nsystems with AI.',
  bio: [
    'I’m Dongmin, an undergraduate student in Computer Science and Artificial Intelligence at Dongguk University. I build AI-powered software and explore how models work.',
    'My interests include reliable LLM agents, vision-language models, and model interpretability. This is where I share what I build, test, and learn.'
  ],
  activities: [
    { date: 'Jul — Dec 2026', name: 'SKALA', detail: 'AI & software engineering training at SK AI Leader Academy' },
    { date: 'Jun 2023 — Feb 2024', name: 'GRAPE', detail: 'Founding team member of an intercollegiate club; helped establish its operations and studied cybersecurity fundamentals' },
    { date: '2022 — Present', name: 'Dongguk University', detail: 'B.S. candidate in Computer Science and Artificial Intelligence; on leave after completing the first semester of junior year' }
  ]
};
export const projects = [
  {
    slug: 'corporate-card', title: 'Corporate Card Misuse Detection', date: '2026.10 — Present',
    context: 'SKALA · In progress', tags: ['LLM Agents', 'Rule-based Screening', 'Evaluation'],
    github: 'https://github.com/skala-group-6/royal-inspector/tree/minkyojung/corporate-card-audit-analysis',
    summary: 'Combining explicit rules and LLM-based policy interpretation to assess corporate card transactions.',
    sections: [
      { title: 'The problem', paragraphs: ['Corporate card policies contain both clear rules and conditions that require contextual judgment. This project explores how to combine deterministic screening with language model interpretation while keeping the assessment process controllable and easier to maintain.'] },
      { title: 'What I’m working on', items: ['Developing a pipeline that combines rule-based checks with LLM-based interpretation of policy conditions.', 'Structuring policy assessment so that changes to policy can be reflected and reviewed more easily.', 'Designing an evaluation using real transaction data, with recall, specificity, and false-negative rate as key measures.'] },
      { title: 'Current focus', paragraphs: ['The project is ongoing. A central evaluation question is how often misuse is incorrectly classified as legitimate. I am treating this as a system reliability problem, with particular attention to making missed cases visible during evaluation.'] }
    ]
  },
  {
    slug: 'vlm-logit-lens', title: 'Layer-wise VLM Analysis with Logit Lens', date: '2026.09 — Present',
    context: 'Independent research · In progress', tags: ['Qwen3-VL', 'MLX', 'Logit Lens', 'Python'],
    github: 'https://github.com/daemon1030/VLM_LogitLens',
    summary: 'Inspecting how token predictions change across the layers of a vision-language model on Apple Silicon.',
    sections: [
      { title: 'The question', paragraphs: ['When a vision-language model generates an explanation and an answer, where do the eventual output tokens begin to appear among its predictions? I built a tool to inspect intermediate representations and compare token candidates across layers.'] },
      { title: 'What I built', items: ['A hidden-state capture pipeline for dense Qwen3-VL using mlx_vlm on Apple Silicon, with Qwen3-VL-4B as the main model.', 'Logit Lens analysis that projects layer representations into token predictions and tracks candidate scores, probabilities, and ranks.', 'Saved hidden states, generated text, token records, and run metadata, with CSV and JSONL outputs for comparison.'] },
      { title: 'Observations & next questions', paragraphs: ['In exploratory runs, I observed Chinese-language token candidates in intermediate readouts and changes in the ranks of eventual answer tokens. These are clues about the representations exposed by Logit Lens; they do not directly establish the model’s reasoning process.', 'I am investigating whether early emergence of answer tokens can help identify computation worth examining for efficiency. Layer redundancy and potential speedups remain questions to test.'] }
    ]
  },
  {
    slug: 'nanochat', title: 'Language Model Pretraining & SFT with nanoChat', date: '2026.09 — Present',
    context: 'Independent study · In progress', tags: ['nanoChat', 'Pretraining', 'Supervised Fine-tuning'],
    summary: 'Reproducing language model pretraining and supervised fine-tuning on a Mac mini with 32 GB of memory.',
    sections: [
      { title: 'Overview', paragraphs: ['I am using nanoChat to study the full language model training workflow, from pretraining to supervised fine-tuning and evaluation. I adapted training settings to local memory constraints and ran training and evaluation to connect architecture and optimization concepts with practical behavior.', 'The work is ongoing, with a focus on understanding memory requirements and comparing training configurations within a limited hardware budget.'] }
    ]
  },
  {
    slug: 'paper-knowledge-graph', title: 'Research Paper Knowledge Graph', date: '2026.08 — 2026.10',
    context: 'Independent project', tags: ['Python', 'Neo4j', 'OpenAlex', 'Knowledge Graph'],
    github: 'https://github.com/daemon1030/Paper_Ontology',
    summary: 'Connecting papers, authors, and research topics to explore a field and decide what to read next.',
    sections: [
      { title: 'The problem', paragraphs: ['Choosing papers is easier when individual publications can be placed within a broader research landscape. I explored a graph-based approach to connecting computer science subfields, topics, papers, and authors.'] },
      { title: 'What I built', items: ['Collected the OpenAlex computer science hierarchy and matched KAIST Kim Jaechul Graduate School of AI publications against OpenAlex records.', 'Modeled fields, papers, and authors in Neo4j, including topic relevance scores and author order on relationships.', 'Used OpenAlex identifiers and merge operations to update existing records, then explored the resulting connections through graph queries.'] },
      { title: 'What I learned', paragraphs: ['The graph made relationships available for exploration, but storing those relationships did not automatically produce a clear visual overview. The main limitation was turning the graph into an interface that helps someone understand a field at a glance.', 'The project helped me separate data modeling and ingestion from the further work needed to make exploration useful.'] }
    ]
  },
  {
    slug: 'pension-rag', title: 'RAG-Based Pension Advisory Agent', date: '2026.07 — 2026.08',
    context: 'Mirae Asset AI Festival · Team of 2', tags: ['RAG', 'HyperCLOVA', 'FastAPI', 'PostgreSQL', 'pgvector'],
    github: 'https://github.com/daemon1030/Pension_Chat_Agent',
    summary: 'A conversational agent that retrieves pension regulations and product information to ground its answers.',
    sections: [
      { title: 'The problem', paragraphs: ['Pension questions often depend on specific rules and product conditions. Our team built an agent that retrieves relevant documents and product data before generating an answer, rather than relying only on the model’s stored knowledge.'] },
      { title: 'My contribution', items: ['Implemented the application, including document chunking, the retrieval-augmented generation pipeline, and integration with the tuned NAVER HyperCLOVA model API.', 'Built a FastAPI service backed by PostgreSQL and pgvector to retrieve pension policy and product information.', 'Prepared evaluation scenarios with my teammate and manually adjusted semantic chunks after reviewing retrieval behavior.'] },
      { title: 'Evaluation & learning', paragraphs: ['I reviewed predefined scenarios by separating retrieval failures from cases where the answer was incorrect despite relevant evidence being retrieved. This distinction helped identify whether a problem belonged to document preparation, retrieval, or generation.', 'The project made evaluation a practical part of implementation: the presence of a retrieved document alone was not enough to establish answer quality.'] }
    ]
  },
  {
    slug: 'menu-kiosk', title: 'Automated Menu Assignment Kiosk', date: '2023.07 — 2023.12',
    context: 'University Adventure Design · Team of 4', tags: ['Kiosk Application', 'Hardware–Software Integration'],
    summary: 'A kiosk application for a pickup system that assigns completed orders to pickup boxes and displays the assignments.',
    sections: [
      { title: 'Overview', paragraphs: ['In a four-person university project, I developed the kiosk application and contributed to an end-to-end demonstration with the hardware system. The application displayed pickup box assignments so users could locate their completed orders.'] }
    ]
  }
];
