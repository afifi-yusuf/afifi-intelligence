export type Link = { label: string; href: string }

export const PROFILE = {
  name: 'Yusuf Afifi',
  tagline: 'MEng EECS, UC Berkeley',
  location: 'San Francisco, CA',
  email: 'yusufafifi@berkeley.edu',
  personalEmail: 'yusuf.afifi@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/afifi-yusuf' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/yusuf-afif1/' },
  ] satisfies Link[],
}

/** `text` may contain inline links written as [label](href). */
export const NOW: { title: string; text: string; href?: string }[] = [
  {
    title: 'UC Berkeley',
    text: 'MEng in EECS, 2026–2027.',
  },
  {
    title: 'Sky Computing Lab',
    text:
      "My MEng capstone, [Agency](https://github.com/agency-project/Agency) ([paper](https://arxiv.org/abs/2611.12122)), an open-source interposition platform between models and agent harnesses, advised by Alvin Cheung. Also contributing to [SkyRL](https://github.com/skyrl-project/SkyRL), where I shipped day-one FSDP2 support for Qwen4's hybrid-MoE architecture, and to [Frontier-CS](https://frontier-cs.org), extending Agency into evaluation infrastructure for its benchmarks.",
    href: 'https://sky.cs.berkeley.edu',
  },
  {
    title: 'LoRA-Space',
    text: 'Building LoRA-Space Optimization, a benchmark of frontier models hand-writing LoRAs given only a prompt and interpretability tools.',
    href: 'https://loraspace.org',
  },
  {
    title: 'Warply',
    text: 'Building an open-source control plane for AI endpoints: launch, observe, and optimize OpenAI-compatible serving on GPUs.',
    href: 'https://warply.ai',
  },
]

export const INTERESTS = [
  'a self-customizable harness for continual in-context learning',
  'safe weight self-improvement',
  'agents that optimize their own infrastructure, from sandboxes to serving',
]

export type Publication = {
  title: string
  authors: string[]
  venue: string
  summary: string
  note?: string
  links: Link[]
}

export const PUBLICATIONS: Publication[] = [
  {
    title: 'System Optimizations for Cost-Efficient Agent Harnesses',
    authors: [
      'Jongseok Park',
      'Jiaxiang Yu',
      'Eric Zhou',
      'Tony Hong',
      'Sunga Kim',
      'Yusuf Afifi',
      'Ian Wong',
      'Ion Stoica',
      'Alvin Cheung',
    ],
    venue: 'Under review at MLSys 2027',
    summary:
      'Harness choices such as system prompts and tools barely move task accuracy but can change the cost of an agent run by up to 2.6× on the same model and task. We trace where cost accumulates and build Agency, a harness interposition platform that works with existing harnesses like Claude Code and Codex. Its optimizations cut agent cost by up to 35% without losing accuracy.',
    note: 'Work done in the Sky Computing Lab. My part: self-context-editing tools and block-level compaction (54% lower cost per run on Oolong).',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2611.12122' },
      { label: 'pdf', href: 'https://arxiv.org/pdf/2611.12122' },
      { label: 'code', href: 'https://github.com/agency-project/Agency' },
    ],
  },
  {
    title: 'Do Your Own Research: Learning to Forecast by Learning to Search',
    authors: [
      'Yusuf Afifi',
      'Artur Kiulian',
      'Anton Polishko',
      'Mykola Khandoga',
      'Hamudi Naanaa',
      'Alina Krasnobrizha',
    ],
    venue: 'NeurIPS 2026 Workshop on Foundation Models for Temporal Systems (FMTS)',
    summary:
      'Reinforcement learning with verifiable rewards (RLVR), with web search inside the training loop so the model learns to research before it forecasts. Trained with GRPO on 2,100+ resolved Polymarket questions behind leak filters, Qwen3.5-35B-A3B cuts expected calibration error 31% and outperforms four frontier models, including Claude Opus 4.5, at about 5% of its inference cost.',
    note: 'Work done at Future Principle.',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2610.01955' },
      { label: 'pdf', href: 'https://arxiv.org/pdf/2610.01955' },
      { label: 'NeurIPS poster', href: 'https://neurips.cc/virtual/2026/loc/sydney/175011' },
      { label: 'code', href: 'https://github.com/afifi-yusuf/prime-forecast' },
      {
        label: 'Primary coverage',
        href: 'https://theprimary.com/ai-tech/2026-12-03/language-model-forecasting-search',
      },
    ],
  },
]

export type Project = {
  title: string
  subtitle: string
  description: string
  tags: string[]
  links: Link[]
  note?: string
}

export const PROJECTS: Project[] = [
  {
    title: 'Agency',
    subtitle: 'Running, profiling, and debugging AI agent workflows',
    description:
      'Open-source platform from the Berkeley Sky Computing Lab for running concurrent agents across harnesses (Claude Code, Codex, OpenCode) and models (OpenAI, Anthropic, vLLM). Live view of model requests and tool calls, pause and resume, replay and mock-LLM testing, and a critical-path profiler across LLM, tool, and system time.',
    note: 'My MEng capstone at the Sky Computing Lab, advised by Alvin Cheung. I built self-context-editing tools that let agents list, read, rewrite, and revert blocks of their own context, benchmarked Agency on C-to-Rust translation of SQLite for DARPA TRACTOR (up to 37% lower cost than earlier translations), and am extending it into evaluation infrastructure for Frontier-CS.',
    tags: ['Agents', 'Profiling', 'Open source'],
    links: [
      { label: 'paper', href: 'https://arxiv.org/abs/2611.12122' },
      { label: 'code', href: 'https://github.com/agency-project/Agency' },
      { label: 'blog', href: 'https://www.linkedin.com/pulse/introducing-agency-alvin-cheung-hd8xc/' },
    ],
  },
  {
    title: 'LoRA-Space Optimization',
    subtitle: 'Frontier models as optimizers in LoRA weight space',
    description:
      'A benchmark of how well frontier models can hand-write LoRAs without gradients, given only a prompt and interpretability tools. The best model lifts Qwen3.5-0.8B from 8.0% to 62.0% on a 200-question MATH-500 subset in 30 minutes, against 56.8% after 20.3 hours of unconstrained weight-space programming.',
    note: 'In progress, at the Sky Computing Lab.',
    tags: ['LoRA', 'Benchmarks', 'Optimization'],
    links: [{ label: 'site', href: 'https://loraspace.org' }],
  },
  {
    title: 'Warply',
    subtitle: 'Open-source control plane for AI endpoints',
    description:
      'Python SDK to launch, inspect, and optimize OpenAI-compatible model serving on GPUs. Disaggregated prefill/decode pools, KV cache routing, and a portable DeploymentPlan across clouds and backends.',
    tags: ['Python', 'Inference', 'SGLang'],
    links: [
      { label: 'site', href: 'https://warply.ai' },
      { label: 'code', href: 'https://github.com/warply-ai/warply' },
    ],
  },
  {
    title: 'IntelliTrade',
    subtitle: 'Context-enriched multi-agent deep RL for algorithmic trading',
    description:
      'My UCL final-year dissertation, supervised by Yun Fu. Four LLM agents turn earnings-call transcripts into structured signals over a Neo4j causal-temporal knowledge graph, and a dual-stream DQN fuses them with price features through attention and gating.',
    note: 'In a walk-forward test (Jan 2024 – Feb 2026), LLM signals lifted mean Sharpe from 1.47 to 1.91 and added 22.4 points of return over a price-only ablation, winning on 8 of 9 tickers.',
    tags: ['Deep RL', 'LLM agents', 'Knowledge graphs'],
    links: [
      { label: 'report', href: '/intellitrade.pdf' },
      { label: 'code', href: 'https://github.com/afifi-yusuf/IntelliTrade' },
    ],
  },
  {
    title: 'ML for fluid dynamics',
    subtitle: 'Undergraduate research',
    description:
      'With an Imperial College research associate: a convolutional autoencoder for shallow-water simulation, with an LSTM in the latent space.',
    tags: ['TensorFlow', 'CFD', 'Research'],
    links: [],
  },
  {
    title: 'ReadingStar',
    subtitle: 'Accessibility karaoke for Windows',
    description:
      'Gamified, fully offline karaoke app built with Intel and the National Autistic Society for speech development in neurodiverse students. I architected the inference stack: quantized Whisper for real-time speech recognition and built a custom OpenVINO runtime for the Intel NPU, where inference drew 88% less power than on the CPU. Deployed at the Helen Allison School and other UK schools.',
    note: 'A UCL × Intel project supervised by Dean Mohamedally. Recognized by Intel as the first education app to run inference entirely on its NPU.',
    tags: ['React Native', 'Whisper', 'OpenVINO'],
    links: [
      {
        label: 'Intel showcase',
        href: 'https://www.intel.com/content/www/us/en/customer-spotlight/stories/university-college-london-customer-story.html',
      },
      { label: 'code', href: 'https://github.com/JerryWu0430/readingstar' },
    ],
  },
  {
    title: 'Petals',
    subtitle: 'On-device AI for health and wellness (iOS)',
    description:
      'Apple Foundation Models running on-device with a RAG layer over HealthKit. An instruction-tuned chatbot, meditations, journaling, and wellness plans, with inference on the Neural Engine so data stays private.',
    tags: ['Swift', 'On-device AI', 'RAG'],
    links: [
      {
        label: 'write-up',
        href: 'https://medium.com/@yusuf.afifi/petals-ai-the-private-ai-revolution-e45ea6f3155f',
      },
    ],
  },
  {
    title: 'PolyWhisper',
    subtitle: 'Polymarket odds from live audio (Chrome)',
    description:
      'Listens to podcasts, YouTube, Zoom, and other audio. Deepgram realtime transcription and Grok topic detection notice when a prediction market comes up, and a sidebar shows the live Polymarket odds. Audio is not stored.',
    tags: ['Chrome', 'Deepgram', 'Polymarket'],
    links: [
      {
        label: 'Chrome Web Store',
        href: 'https://chromewebstore.google.com/detail/polywhisper/cjjdmnjmlcddlconidalbdlblkcliken',
      },
    ],
  },
]

export type Hackathon = {
  title: string
  event: string
  result?: string
  description: string
  links: Link[]
}

export const HACKATHONS: Hackathon[] = [
  {
    title: 'PolyBans',
    event: 'Mistral AI Hackathon, London 2026',
    result: '1st place, Best Use of Data (with Jump Trading)',
    description:
      'Prediction-market arbitrage from Meta Ray-Ban glasses. Live video and speech stream through a relay to Mistral, which finds matching Polymarket markets, shows them on a dashboard, and reads them back to the wearer.',
    links: [
      { label: 'demo', href: 'https://www.youtube.com/watch?v=bKkInQQRBt4' },
      { label: 'code', href: 'https://github.com/JerryWu0430/PolyBans' },
    ],
  },
  {
    title: 'Grok Earth',
    event: 'xAI Hackathon, London 2026',
    description:
      'A global mission control built on Grok: a 3D globe where any region opens live news, X posts, Grokipedia context, an AI radio host, generated imagery, and Polymarket odds.',
    links: [{ label: 'code', href: 'https://github.com/yunus04254/grok-earth' }],
  },
  {
    title: 'StarPlex',
    event: 'Perplexity London Hackathon 2025',
    result: '2nd place',
    description:
      'Startup intelligence platform that validates ideas and maps markets, competitors, VCs, and demographics on an interactive 3D globe. Next.js, FastAPI, Perplexity Sonar.',
    links: [
      { label: 'code', href: 'https://github.com/JerryWu0430/StarPlex' },
      { label: 'Perplexity showcase', href: 'https://docs.perplexity.ai/docs/cookbook/showcase/starplex' },
    ],
  },
]

export type Role = {
  title: string
  org: string
  dates: string
  place: string
  description: string
  href?: string
}

export const EXPERIENCE: Role[] = [
  {
    title: 'AI Research Fellow (RL post-training)',
    org: 'Future Principle',
    dates: 'Jun – Sep 2026',
    place: 'San Francisco',
    description:
      "First-author paper at the NeurIPS 2026 Workshop on Foundation Models for Temporal Systems: reinforcement learning with verifiable rewards, with leak-filtered web search inside the RL loop so the model learns to research before it forecasts. Built the environment and search harness on Prime Intellect's verifiers from 2,100+ resolved Polymarket questions, and trained Qwen3.5-35B-A3B with prime-rl.",
    href: 'https://futureprinciple.com',
  },
  {
    title: 'Software Development Engineer Intern (LLM agents)',
    org: 'Amazon Prime Video',
    dates: 'Jun – Sep 2025',
    place: 'London',
    description:
      "Built a text-to-SQL agent (Claude on Bedrock, a Kendra index of schemas and business logic, Redshift) that cut ad-hoc reporting time 75% for subscription-video (SVOD) accounting, validated at over 90% accuracy on 300+ accountant-vetted questions. Shipped it as an internal web app with 200+ weekly active users across global accounting teams, and demoed it Amazon-wide at Prime Video's Spark AI Demo Day.",
  },
  {
    title: 'Technology Summer Analyst (data and ML for finance)',
    org: 'Angel Lane Partners (ALP Tech)',
    dates: 'Jun – Aug 2024',
    place: 'London',
    description:
      'GreenGuard climate risk modelling across physical, transition, and macro exposure. KNN and K-means imputation for missing data; Merton default and VAR scenarios in MATLAB and Python; a static frontend for client stress-test views.',
  },
]

export type School = {
  name: string
  degree: string
  dates: string
  place: string
  detail?: string
}

export const EDUCATION: School[] = [
  {
    name: 'University of California, Berkeley',
    degree: 'Master of Engineering (MEng), EECS',
    dates: '2026 – 2027',
    place: 'Berkeley, CA',
    detail:
      'Coursework: CS 289A Machine Learning and CS 280A Computer Vision; in spring, CS 285 Deep Reinforcement Learning and CS 288 Natural Language Processing.',
  },
  {
    name: 'University College London',
    degree: 'BSc (Hons) Computer Science, minor in Applied Mathematics · First Class',
    dates: '2023 – 2026',
    place: 'London, UK',
    detail:
      'Dissertation: IntelliTrade, context-enriched multi-agent deep RL for algorithmic trading (supervised by Yun Fu). Executive, Quant Ventures at the UCL Fintech Society.',
  },
  {
    name: 'JESS Dubai',
    degree: 'International Baccalaureate Diploma · 43 / 45',
    dates: '2021 – 2023',
    place: 'Dubai, UAE',
  },
]

export const TEACHING_NOTE =
  "About 50 students per module. I also led machine learning masterclasses and hackathons with UCL's Data Science and Fintech Societies."

export const TEACHING = [
  { code: 'COMP0002', name: 'C' },
  { code: 'COMP0004', name: 'Java' },
  { code: 'ENGF0034', name: 'Python' },
  { code: 'COMP0016', name: 'Systems' },
]

export const READING = {
  current: [
    { title: 'Inference Engineering', author: 'Philip Kiely' },
    { title: 'Our Mathematical Universe', author: 'Max Tegmark' },
    { title: "Runnin' Down a Dream", author: 'Bill Gurley' },
    { title: 'The Technological Republic', author: 'Alexander Karp' },
    { title: 'Principles', author: 'Ray Dalio' },
  ],
  favorites: [
    { title: 'Think and Grow Rich', author: 'Napoleon Hill' },
    { title: '1984', author: 'George Orwell' },
    { title: 'Den of Thieves', author: 'James B. Stewart' },
  ],
}

export const SKILLS = [
  { label: 'Languages', items: 'Python · TypeScript · Swift · C · Java · MATLAB · SQL' },
  {
    label: 'AI / ML',
    items:
      'RL post-training (GRPO, RLVR) · agents · RAG · inference optimization · model serving (SGLang) · TensorFlow · Whisper · OpenVINO',
  },
  { label: 'Cloud', items: 'AWS (Bedrock, Lambda, CDK, Redshift, Kendra, CloudWatch) · CI/CD' },
  { label: 'Web', items: 'React · Next.js · FastAPI · React Native' },
]
