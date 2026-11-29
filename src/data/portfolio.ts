import { isConfiguredValue } from "@/lib/links";

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroMetric {
  id: string;
  value: string;
  numericValue?: number;
  decimals?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface PipelineStep {
  stage: string;
  component: string;
  detail: string;
}

export interface BenchmarkSpec {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export type WorkStatus = "completed" | "in-progress" | "planned";
export type NoteStatus = "merged" | "open" | "draft";

export interface ChartDatum {
  label: string;
  value: number;
  variant: "accent" | "solid" | "outline" | "dashed";
  note?: string;
}

export interface ProjectChart {
  title: string;
  unit: string;
  max: number;
  baselineLabel?: string;
  baselineValue?: number;
  items: ChartDatum[];
}

export type DemoId = "rag" | "softmax" | "gradcam";

export interface FlagshipProject {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  /** Omitted when the status is not known. */
  status?: WorkStatus;
  layout: "wide" | "standard";
  /** Interactive demo shown on the case-study page. */
  demo?: DemoId;
  /** The repository exists but is private (no link is shown). */
  privateRepo?: boolean;
  metricBadge: string;
  metricSublabel?: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  deepDive: {
    overview: string;
    pipeline: PipelineStep[];
    engineeringDecisions: string[];
    benchmarks: BenchmarkSpec[];
    chart?: ProjectChart;
    computeProfile?: string;
  };
}

export interface ClassicalProject {
  title: string;
  method: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface PhilosophyItem {
  title: string;
  description: string;
}

export interface WritingArticle {
  id: string;
  title: string;
  tag: string;
  dateLabel: string;
  readingTime: string;
  status: NoteStatus;
  summary: string;
  url: string;
}

export interface MilestoneItem {
  title: string;
  issuer: string;
  period: string;
  detail?: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    monogram: string;
    headlineRole: string;
    eyebrowBadge: string;
    location: string;
    institution: string;
    degree: string;
    graduation: string;
    gradSchoolTarget: string;
    heroHeadlineLead: string;
    heroHeadlineEmphasis: string;
    heroSubheadline: string;
    availabilityNote: string;
  };
  links: {
    github: string;
    githubHandle: string;
    linkedin: string;
    email: string;
    hashnode: string;
    resumePdf: string;
  };
  navLinks: NavLink[];
  heroMetrics: HeroMetric[];
  flagshipProjects: FlagshipProject[];
  currentResearch: {
    sectionLabel: string;
    status: WorkStatus;
    title: string;
    summary: string;
    focusAreas: string[];
    vramBudget: string;
  };
  classicalArchive: {
    title: string;
    repoUrl: string;
    subtitle: string;
    projects: ClassicalProject[];
  };
  stackAndPhilosophy: {
    skillGroups: SkillGroup[];
    philosophy: PhilosophyItem[];
    primarySources: string[];
  };
  writing: {
    platformLabel: string;
    profileUrl: string;
    articles: WritingArticle[];
  };
  credentials: {
    education: {
      degree: string;
      specialization: string;
      institution: string;
      location: string;
      period: string;
      nextTarget: string;
      coursework: string[];
    };
    milestones: MilestoneItem[];
  };
  contact: {
    heading: string;
    statement: string;
    responseNote: string;
  };
}

export { isConfiguredValue };

export const portfolioData: PortfolioData = {
  profile: {
    name: "Harsh Prajapati",
    monogram: "HP",
    headlineRole:
      "AI/ML Engineer & Deep Learning Researcher (B.Tech CS & IT, Class of 2027)",
    eyebrowBadge: "AI/ML Engineer · PyTorch First-Principles · B.Tech CS '27",
    location: "Ahmedabad, Gujarat, India",
    institution: "U. V. Patel College of Engineering (UVPCE), Ganpat University",
    degree:
      "B.Tech in Computer Science & Information Technology (Computer Engineering)",
    graduation: "May 2027",
    gradSchoolTarget:
      "MS in Computer Science — AI/ML Specialization (Fall 2028)",
    heroHeadlineLead:
      "Building neural networks, language models, and medical AI systems",
    heroHeadlineEmphasis: "from first principles.",
    heroSubheadline:
      "I design and train deep learning architectures from scratch in PyTorch—spanning custom GPT pretraining pipelines, multi-label clinical imaging (0.851 AUROC), and hybrid RAG systems.",
    availabilityNote:
      "Open to core AI/ML engineering internships, research collaborations, and deep learning systems roles.",
  },
  links: {
    github: "https://github.com/Harsh-Prajapati54",
    githubHandle: "@Harsh-Prajapati54",
    linkedin: "https://www.linkedin.com/in/harsh-prajapati-393759296",
    email: "Harshpr674@gmail.com",
    hashnode: "https://hashnode.com/@harsh-prajapati",
    resumePdf: "https://drive.google.com/file/d/1HClP6jauDUfl9Neto_s_iMpUEEgMzgaq/view?usp=drive_link",
  },
  navLinks: [
    { label: "Work", href: "#work" },
    { label: "Research", href: "#research" },
    { label: "How I build", href: "#how-i-build" },
    { label: "Writing", href: "#writing" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  heroMetrics: [
    {
      id: "auroc",
      value: "0.851",
      numericValue: 0.851,
      decimals: 3,
      label: "Macro-Mean AUROC",
      detail: "NIH ChestX-ray14, 14 pathologies",
    },
    {
      id: "xrays",
      value: "112,120",
      numericValue: 112120,
      decimals: 0,
      label: "Clinical X-Rays",
      detail: "Trained & evaluated leak-free",
    },
    {
      id: "spearman",
      value: "0.760",
      numericValue: 0.76,
      decimals: 3,
      label: "Spearman Cosine Similarity",
      detail: "100k MNLI embedding fine-tune",
    },
    {
      id: "scratch",
      value: "From Scratch",
      label: "PyTorch Internals",
      detail: "Custom Tokenizers, Attention & Training Loops",
    },
  ],
  flagshipProjects: [
    {
      id: "gpt-from-scratch",
      demo: "softmax",
      title: "GPT-Style Large Language Model from Scratch",
      shortTitle: "GPT-Style LLM (From Scratch)",
      category: "LLMs · PyTorch Internals",
      status: "in-progress",
      layout: "wide",
      metricBadge: "30M–125M Params · Pure PyTorch",
      metricSublabel: "NVIDIA L4 / T4 Pretraining Pipeline",
      summary:
        "End-to-end GPT-style autoregressive language model built completely from scratch in PyTorch without high-level model wrappers.",
      stack: [
        "PyTorch",
        "Python",
        "NumPy",
        "FineWeb-Edu",
        "TinyStories",
        "Lightning AI",
      ],
      links: [
        {
          label: "Networks Repo",
          url: "https://github.com/Harsh-Prajapati54/Networks",
        },
        {
          label: "LLM Pretraining Repo",
          url: "https://github.com/Harsh-Prajapati54/LLM-from-Scratch",
        },
      ],
      deepDive: {
        overview:
          "Built a decoder-only GPT architecture from raw PyTorch tensor operations and nn.Module primitives to verify every forward pass, normalization invariant, causal mask, and optimizer step without delegating to high-level model wrappers.",
        pipeline: [
          {
            stage: "01 · Tokenization",
            component: "SimpleTokenizerV1 & SimpleTokenizerV2",
            detail:
              "Regex-driven vocabulary construction, unknown-token handling, and sliding-window context/target sequence generation.",
          },
          {
            stage: "02 · Core Blocks",
            component: "Custom LayerNorm & Multi-Head Self-Attention",
            detail:
              "Scaled dot-product attention with upper-triangular causal masks, learnable affine LayerNorm, GELU MLP blocks, and residual projections.",
          },
          {
            stage: "03 · Training Loop",
            component: "Autoregressive Cross-Entropy & LR Scheduling",
            detail:
              "Explicit gradient accumulation, cosine learning-rate decay with warmup, and step-budget planning per parameter scale.",
          },
          {
            stage: "04 · Corpus & Scale",
            component: "FineWeb-Edu & TinyStories on L4/T4",
            detail:
              "Memory-mapped batch streaming and GPU utilization profiling targeting 30M–125M parameter runs on 16–24 GB VRAM hardware.",
          },
        ],
        engineeringDecisions: [
          "Avoided high-level transformer wrappers so causal masking, attention head splitting, and LayerNorm epsilon stability could be unit-checked directly.",
          "Planned token-to-parameter step budgets specifically around NVIDIA L4 (24 GB) and T4 (16 GB) VRAM limits on Lightning AI.",
          "Implemented progressive tokenizer iterations (SimpleTokenizerV1 → SimpleTokenizerV2) before transitioning to subword pretraining corpora.",
        ],
        benchmarks: [
          {
            label: "Target Parameter Scale",
            value: "30M – 125M",
            note: "Configurable depth, heads, and embedding width",
          },
          {
            label: "Pretraining Corpora",
            value: "FineWeb-Edu · TinyStories",
            note: "Educational and synthetic reasoning corpora",
          },
          {
            label: "Hardware Envelope",
            value: "NVIDIA L4 / T4",
            note: "16–24 GB VRAM step-budget optimization",
          },
          {
            label: "Abstraction Policy",
            value: "Zero Model Wrappers",
            note: "Custom tokenizers, attention, LayerNorm & loop",
          },
        ],
        computeProfile: "PyTorch native · NVIDIA L4/T4 (16–24 GB VRAM) · Lightning AI",
      },
    },
    {
      id: "med-x",
      demo: "gradcam",
      title: "Med-X (Medical-X): Multi-Label Chest X-Ray Classification",
      shortTitle: "Med-X · Multi-Label Clinical AI",
      category: "Medical Computer Vision · Clinical AI",
      status: "completed",
      layout: "wide",
      metricBadge: "0.851 Macro-Mean AUROC",
      metricSublabel: "14 Thoracic Pathologies · 112,120 Scans",
      summary:
        "Multi-label deep learning diagnostic pipeline trained on the full NIH ChestX-ray14 benchmark (112,120 images) with visual explainability.",
      stack: [
        "PyTorch",
        "DenseNet121",
        "ConvNeXt-Base",
        "Grad-CAM",
        "Weights & Biases",
        "FastAPI",
      ],
      links: [
        {
          label: "GitHub Repo",
          url: "https://github.com/Harsh-Prajapati54/Medical_X",
        },
        {
          label: "Technical SRS / Deck",
          url: "[INSERT_MEDX_DOC_URL]",
        },
      ],
      deepDive: {
        overview:
          "Clinical multi-label thoracic imaging system trained across all 14 pathologies of NIH ChestX-ray14 with leak-free patient splits, backbone benchmarking, threshold calibration, and visual localization.",
        pipeline: [
          {
            stage: "01 · Data Hygiene",
            component: "Patient-Level Leak-Free Splits",
            detail:
              "Partitioned all 112,120 radiographs strictly by patient ID so longitudinal scans never leak across train, validation, and test sets.",
          },
          {
            stage: "02 · Backbone Training",
            component: "DenseNet121 vs. ConvNeXt-Base (AMP)",
            detail:
              "Trained multi-label BCE classification heads using PyTorch Automatic Mixed Precision (AMP) and tracked runs in Weights & Biases.",
          },
          {
            stage: "03 · Calibration",
            component: "Per-Class Threshold Optimization",
            detail:
              "Tuned independent decision thresholds per thoracic pathology to mitigate severe prevalence skew across rare vs. common findings.",
          },
          {
            stage: "04 · Explainability & API",
            component: "Grad-CAM + Multi-Dataset FastAPI Roadmap",
            detail:
              "Generated spatial activation overlays over lung fields and architected harmonization across NIH ChestX-ray14, CheXpert, and VinDr-CXR.",
          },
        ],
        engineeringDecisions: [
          "Enforced strict patient-level split boundaries across 112,120 scans to ensure reported 0.851 validation macro-mean AUROC reflects true generalization.",
          "Paired DenseNet121 (clinical baseline) against ConvNeXt-Base under mixed-precision training to compare inductive bias vs. throughput on constrained GPUs.",
          "Replaced naive 0.5 global cutoffs with per-class calibrated thresholds and overlaid Grad-CAM heatmaps for clinician-auditable predictions.",
        ],
        benchmarks: [
          {
            label: "Validation Macro-Mean AUROC",
            value: "0.851",
            note: "Evaluated across all 14 NIH ChestX-ray14 pathologies",
          },
          {
            label: "Benchmark Volume",
            value: "112,120 X-Rays",
            note: "Patient-level leak-free split protocol",
          },
          {
            label: "Backbones Benchmarked",
            value: "DenseNet121 · ConvNeXt-Base",
            note: "Tracked via Weights & Biases with AMP",
          },
          {
            label: "Active Roadmap",
            value: "NIH + CheXpert + VinDr-CXR",
            note: "Harmonized dataset serving via FastAPI",
          },
        ],
        chart: {
          title: "NIH ChestX-ray14 Validation Benchmark",
          unit: "AUROC",
          max: 1.0,
          baselineLabel: "Random Classifier Baseline",
          baselineValue: 0.5,
          items: [
            {
              label: "Med-X Macro-Mean AUROC (14 Pathologies)",
              value: 0.851,
              variant: "accent",
              note: "Patient-level leak-free split across 112,120 scans",
            },
            {
              label: "Random Classifier Chance Baseline",
              value: 0.5,
              variant: "dashed",
              note: "Theoretical uninformative binary baseline",
            },
          ],
        },
        computeProfile: "PyTorch AMP · Weights & Biases tracking · Grad-CAM + FastAPI",
      },
    },
    {
      id: "ask-my-paper",
      demo: "rag",
      title: "Ask My Paper — Local & Hybrid RAG Q&A Engine",
      shortTitle: "Ask My Paper (Hybrid RAG)",
      category: "RAG · Retrieval Systems",
      status: "completed",
      layout: "standard",
      metricBadge: "2-Stage Hybrid + Rerank",
      metricSublabel: "BM25 + dense retrieval, RRF (k=60), FlashRank",
      summary:
        "Question answering over research PDFs: BM25 and dense retrieval fused with RRF (k=60), reranked by FlashRank, answered by Llama 3 8B on Groq.",
      stack: [
        "Python",
        "PyMuPDF",
        "Ollama",
        "Qdrant",
        "rank_bm25",
        "FlashRank",
        "Groq API",
      ],
      links: [
        {
          label: "GitHub Repo",
          url: "https://github.com/Harsh-Prajapati54/Ask-My-Paper",
        },
      ],
      deepDive: {
        overview:
          "PyMuPDF extracts page text, a recursive splitter chunks it, and every question runs BM25 and dense retrieval side by side. RRF fuses the two rankings, FlashRank reranks the fused pool, and the top six chunks are the only context the model answers from.",
        pipeline: [
          {
            stage: "01 · Ingestion",
            component: "PyMuPDF + recursive splitter",
            detail:
              "PyMuPDF extracts page text; chunks are 1,000 characters with 200 overlap. Docling is a planned upgrade.",
          },
          {
            stage: "02 · Embedding & Indexing",
            component: "nomic-embed-text + Qdrant Cloud",
            detail:
              "768-dimension Ollama embeddings stored in Qdrant Cloud with cosine distance.",
          },
          {
            stage: "03 · Hybrid Retrieval",
            component: "BM25 + dense, fused with RRF",
            detail:
              "Top 25 from BM25 and top 25 dense results, fused with Reciprocal Rank Fusion at k=60.",
          },
          {
            stage: "04 · Reranking",
            component: "FlashRank ms-marco-MiniLM-L-12-v2",
            detail:
              "FlashRank reranks the fused pool; the top 6 chunks go to the prompt.",
          },
          {
            stage: "05 · Grounded Answer",
            component: "Llama 3 8B on Groq",
            detail:
              "Answers at temperature 0.2 from the top 6 chunks only.",
          },
        ],
        engineeringDecisions: [
          "RRF merges BM25 and dense rankings without normalising their scores.",
          "Separated embedding generation (local via Ollama) from vector storage (Qdrant Cloud) and fast reasoning (Groq API) to optimize cost and latency.",
          "Inserted FlashRank second-stage reranking to suppress noisy top-k dense retrieval neighbors before prompt assembly.",
        ],
        benchmarks: [
          {
            label: "PDF Ingestion",
            value: "PyMuPDF",
            note: "1,000-character chunks with 200 overlap",
          },
          {
            label: "Retrieval Architecture",
            value: "BM25 + dense, RRF (k=60), FlashRank",
            note: "Top 25 per retriever, top 6 after reranking",
          },
          {
            label: "Embeddings & Inference",
            value: "Ollama + Groq API",
            note: "nomic-embed-text embeddings, Llama 3 8B answers",
          },
        ],
        computeProfile: "Local Ollama embeddings · Qdrant Cloud · Groq fast inference",
      },
    },
    {
      id: "mnli-embeddings",
      title: "MNLI Sentence Embedding Fine-Tuning",
      shortTitle: "MNLI Sentence Embeddings",
      category: "NLP · Representation Learning",
      status: "completed",
      layout: "standard",
      metricBadge: "0.742 Pearson · 0.760 Spearman",
      metricSublabel: "STS Cosine Similarity (100k MNLI)",
      summary:
        "Fine-tuned dense sentence embeddings on 100,000 samples from nyu-mll/glue MNLI for high-precision semantic similarity.",
      stack: [
        "PyTorch",
        "Hugging Face Transformers",
        "Datasets",
        "Scikit-Learn",
      ],
      links: [
        {
          label: "GitHub Repo",
          url: "[INSERT_MNLI_REPO_URL]",
        },
      ],
      deepDive: {
        overview:
          "Representation-learning project investigating how large-scale natural language inference pairs reshape sentence embedding geometry for downstream semantic textual similarity.",
        pipeline: [
          {
            stage: "01 · Corpus Preparation",
            component: "nyu-mll/glue MNLI (100,000 samples)",
            detail:
              "Curated balanced entailment, neutral, and contradiction sentence pairs via Hugging Face Datasets.",
          },
          {
            stage: "02 · Objective & Fine-Tuning",
            component: "Contrastive / NLI PyTorch Workflow",
            detail:
              "Optimized dense pooling representations over transformer hidden states to tighten cosine alignment for entailed pairs.",
          },
          {
            stage: "03 · Correlation Eval",
            component: "STS Cosine Similarity Benchmark",
            detail:
              "Measured linear and monotonic rank alignment via Scikit-Learn / SciPy Pearson and Spearman correlation metrics.",
          },
        ],
        engineeringDecisions: [
          "Trained across 100,000 MNLI inference pairs to induce discriminative semantic margins without collapsing embedding isotropy.",
          "Evaluated both Pearson (0.742) and Spearman (0.760) rank correlation on STS cosine similarity rather than relying solely on classification accuracy.",
        ],
        benchmarks: [
          {
            label: "Pearson Correlation",
            value: "0.742",
            note: "STS Cosine Similarity evaluation",
          },
          {
            label: "Spearman Correlation",
            value: "0.760",
            note: "Rank-order alignment on STS benchmark",
          },
          {
            label: "Training Corpus",
            value: "100,000 Samples",
            note: "nyu-mll/glue MNLI dataset",
          },
        ],
        chart: {
          title: "STS Cosine Similarity Correlation",
          unit: "r / ρ",
          max: 1.0,
          items: [
            {
              label: "Spearman Rank Correlation (ρ)",
              value: 0.76,
              variant: "accent",
              note: "Monotonic rank-order alignment on STS",
            },
            {
              label: "Pearson Linear Correlation (r)",
              value: 0.742,
              variant: "solid",
              note: "Linear cosine similarity correlation on STS",
            },
          ],
        },
        computeProfile: "PyTorch · Hugging Face Transformers & Datasets · Scikit-Learn",
      },
    },
    {
      id: "focus-supervisor",
      title: "Focus Supervisor — Real-Time Computer Vision Monitor",
      shortTitle: "Focus Supervisor (Real-Time CV)",
      category: "Real-Time CV · Edge Inference",
      status: "completed",
      layout: "standard",
      metricBadge: "Real-Time Desktop CV",
      metricSublabel: "OpenCV Cascades + Ultralytics YOLO",
      summary:
        "Low-latency webcam attention and object detection pipeline combining classical Haar cascades with modern YOLO detectors.",
      stack: ["Python", "OpenCV", "Ultralytics YOLO"],
      links: [
        {
          label: "GitHub Repo",
          url: "[INSERT_FOCUS_REPO_URL]",
        },
      ],
      deepDive: {
        overview:
          "Desktop real-time vision supervisor combining deterministic classical computer vision cascades with lightweight deep object detection for responsive frame-by-frame monitoring.",
        pipeline: [
          {
            stage: "01 · Video Capture",
            component: "OpenCV Frame Stream Loop",
            detail:
              "Captures and preprocesses live webcam frames with minimal memory copies for low-latency throughput.",
          },
          {
            stage: "02 · Classical Detection",
            component: "OpenCV CascadeClassifier",
            detail:
              "Runs fast Haar cascade detection to track frontal face/attention presence with negligible overhead.",
          },
          {
            stage: "03 · Deep Object Detection",
            component: "Ultralytics YOLO",
            detail:
              "Identifies distractor objects and scene context in real time using YOLO inference.",
          },
        ],
        engineeringDecisions: [
          "Paired classical Haar cascades (near-zero compute cost) with Ultralytics YOLO rather than running heavy multi-model transformers on every frame.",
          "Tuned frame cadence and bounding-box postprocessing for responsive desktop inference without blocking UI feedback.",
        ],
        benchmarks: [
          {
            label: "Classical Stage",
            value: "OpenCV CascadeClassifier",
            note: "Fast face/attention region proposals",
          },
          {
            label: "Deep Detector",
            value: "Ultralytics YOLO",
            note: "Real-time object recognition",
          },
          {
            label: "Execution Target",
            value: "Edge / Desktop Stream",
            note: "Low-latency local webcam loop",
          },
        ],
        computeProfile: "Python · OpenCV · Ultralytics YOLO edge inference",
      },
    },
    {
      id: "verity",
      title: "Verity — Multi-Agent RAG over SEC Filings",
      shortTitle: "Verity",
      category: "Multi-Agent RAG",
      status: "in-progress",
      layout: "standard",
      privateRepo: true,
      metricBadge: "Numeric verifier vs XBRL",
      summary:
        "Multi-agent RAG for SEC 10-K and 10-Q analysis. LangGraph orchestrates the agents, Docling parses filings, ColPali/ColQwen2 handle visual retrieval, and a numeric verifier agent checks the LLM's numbers against XBRL data.",
      stack: ["LangGraph", "Docling", "ColPali", "ColQwen2", "XBRL"],
      links: [],
      deepDive: {
        overview:
          "Multi-agent RAG for SEC 10-K and 10-Q analysis, with a numeric verifier agent that cross-checks the numbers in LLM outputs against XBRL data.",
        pipeline: [
          { stage: "01 · Parsing", component: "Docling", detail: "Parses 10-K and 10-Q filings." },
          { stage: "02 · Visual retrieval", component: "ColPali / ColQwen2", detail: "Retrieves filing pages visually." },
          { stage: "03 · Orchestration", component: "LangGraph", detail: "Runs the agents in order." },
          { stage: "04 · Verification", component: "Numeric verifier agent", detail: "Cross-checks figures in the LLM's answer against XBRL data." },
        ],
        engineeringDecisions: [],
        benchmarks: [],
      },
    },
    {
      id: "numpy-from-scratch",
      title: "Classic ML from Scratch in NumPy",
      shortTitle: "NumPy from scratch",
      category: "Classic ML",
      layout: "standard",
      privateRepo: true,
      metricBadge: "Validated against known parameters",
      summary:
        "Linear regression with gradient descent, validated against a known slope and intercept.",
      stack: ["Python", "NumPy"],
      links: [],
      deepDive: {
        overview:
          "Linear regression trained with gradient descent in NumPy, validated against a known slope and intercept.",
        pipeline: [],
        engineeringDecisions: [],
        benchmarks: [],
      },
    },
    {
      id: "instagram-autoposter",
      title: "Instagram Autoposter — Handwritten Study-Note Carousels",
      shortTitle: "Instagram autoposter",
      category: "Automation",
      layout: "standard",
      privateRepo: true,
      metricBadge: "Runs daily",
      summary:
        "Generates carousel posts with Groq, renders them as handwritten study notes with Pillow, runs daily on GitHub Actions and delivers through Google Drive.",
      stack: ["Python", "Groq API", "Pillow", "GitHub Actions", "Google Drive"],
      links: [],
      deepDive: {
        overview:
          "Carousel posts in a handwritten study-notes style, generated and delivered every day without manual steps.",
        pipeline: [
          { stage: "01 · Generate", component: "Groq", detail: "Generates the carousel content." },
          { stage: "02 · Render", component: "Pillow", detail: "Renders each slide in a handwritten study-notes style." },
          { stage: "03 · Schedule", component: "GitHub Actions", detail: "Runs the pipeline daily." },
          { stage: "04 · Deliver", component: "Google Drive", detail: "Delivers the finished slides." },
        ],
        engineeringDecisions: [],
        benchmarks: [],
      },
    },
    {
      id: "rl-benchmarking",
      title: "RL Benchmarking — DQN vs PPO",
      shortTitle: "RL benchmarking",
      category: "Reinforcement Learning",
      layout: "standard",
      metricBadge: "CartPole, LunarLander, Atari",
      summary:
        "DQN vs PPO on CartPole, LunarLander and Atari with Stable-Baselines3, tracked in Weights & Biases.",
      stack: ["Stable-Baselines3", "Weights & Biases", "Python"],
      links: [],
      deepDive: {
        overview:
          "A comparison of DQN and PPO on CartPole, LunarLander and Atari with Stable-Baselines3, with runs tracked in Weights & Biases.",
        pipeline: [],
        engineeringDecisions: [],
        benchmarks: [],
      },
    },
  ],
  currentResearch: {
    sectionLabel: "02 / Current Research & Exploration",
    status: "in-progress",
    title:
      "Currently Exploring: Multimodal Vision-Language Models (VLMs) on Constrained VRAM",
    summary:
      "Designing custom PyTorch multimodal connectors, cross-attention fusion blocks, and custom alignment losses optimized to train efficiently within 16–24 GB VRAM budgets.",
    focusAreas: [
      "Custom PyTorch Multimodal Connectors",
      "Cross-Attention Fusion Blocks",
      "Custom Alignment Losses",
      "16–24 GB VRAM Budgets",
    ],
    vramBudget: "16–24 GB VRAM (L4 / T4 Target)",
  },
  classicalArchive: {
    title: "Foundational Classical ML Archive",
    repoUrl: "https://github.com/Harsh-Prajapati54/ML-Projects",
    subtitle:
      "Early statistical modeling, preprocessing pipelines, and unsupervised clustering baselines preserved in ML-Projects.",
    projects: [
      {
        title: "California Housing Price Predictor",
        method: "Scikit-Learn · StratifiedShuffleSplit",
        description:
          "End-to-end Scikit-Learn transformation pipelines with StratifiedShuffleSplit validation.",
      },
      {
        title: "MNIST Handwritten Digit Classifier",
        method: "Multi-Class Classification · Error Analysis",
        description:
          "Multi-class classification benchmarks and confusion-matrix error analysis.",
      },
      {
        title: "Unsupervised Clustering Suite",
        method: "K-Means · DBSCAN",
        description:
          "Comparative K-Means and DBSCAN clustering pipelines and cluster evaluation.",
      },
    ],
  },
  stackAndPhilosophy: {
    skillGroups: [
      {
        title: "Deep Learning & LLMs",
        items: [
          "PyTorch",
          "TensorFlow/Keras",
          "Hugging Face Transformers",
          "LangChain",
          "Ollama",
        ],
      },
      {
        title: "CV, Data & Retrieval",
        items: [
          "OpenCV",
          "Ultralytics YOLO",
          "Qdrant",
          "Docling",
          "LangGraph",
          "Stable-Baselines3",
          "Pillow",
          "Scikit-Learn",
          "Pandas",
          "NumPy",
        ],
      },
      {
        title: "MLOps & Serving",
        items: [
          "Weights & Biases",
          "FastAPI",
          "Docker",
          "Streamlit",
          "Git",
          "GitHub Actions",
          "Lightning AI",
          "Modal",
        ],
      },
    ],
    philosophy: [
      {
        title: "Build from scratch before reaching for abstractions",
        description:
          "Implement tokenizers, LayerNorm, causal multi-head attention, and training loops directly in PyTorch before adopting higher-level frameworks.",
      },
      {
        title: "Measure everything",
        description:
          "Enforce patient-level leak-free splits, optimize per-class thresholds, verify AUROC/STS metrics, and log every ablation in Weights & Biases.",
      },
      {
        title: "Learn from primary sources",
        description:
          "Ground systems in original research papers and foundational technical texts rather than surface-level tutorials.",
      },
    ],
    primarySources: [
      "Build a Large Language Model (From Scratch)",
      "Hands-On Machine Learning",
      "Hands-On Large Language Models",
    ],
  },
  writing: {
    platformLabel: "Hashnode Technical Notes",
    profileUrl: "https://hashnode.com/@harsh-prajapati",
    articles: [
      {
        id: "attention-from-scratch",
        title:
          "Implementing Multi-Head Self-Attention & Custom LayerNorm from Scratch in PyTorch",
        tag: "LLMs · Architecture",
        dateLabel: "Draft Slot 01",
        readingTime: "9 min read",
        status: "draft",
        summary:
          "Deriving tensor shapes, causal masking, scaled dot-product attention, and pre-norm residual stability step by step in pure PyTorch.",
        url: "[INSERT_HASHNODE_POST_1_URL]",
      },
      {
        id: "nih-chestxray-auroc",
        title:
          "Reaching 0.851 Macro AUROC on NIH ChestX-ray14: Threshold Calibration & Grad-CAM Insights",
        tag: "Medical AI · Evaluation",
        dateLabel: "Draft Slot 02",
        readingTime: "11 min read",
        status: "draft",
        summary:
          "Lessons from training DenseNet121 and ConvNeXt-Base across 112,120 X-rays: leak-free patient splits, extreme imbalance, and clinician-readable heatmaps.",
        url: "[INSERT_HASHNODE_POST_2_URL]",
      },
      {
        id: "hybrid-local-rag",
        title:
          "Designing a Hybrid Local-First RAG Pipeline with Docling, Qdrant, and FlashRank",
        tag: "RAG · Systems",
        dateLabel: "Draft Slot 03",
        readingTime: "8 min read",
        status: "draft",
        summary:
          "Preserving academic tables with Docling and PyMuPDF, embedding locally with Ollama, indexing in Qdrant, and reranking with FlashRank.",
        url: "[INSERT_HASHNODE_POST_3_URL]",
      },
    ],
  },
  credentials: {
    education: {
      degree: "B.Tech in Computer Science & Information Technology",
      specialization: "Computer Engineering",
      institution: "U. V. Patel College of Engineering (UVPCE), Ganpat University",
      location: "Gujarat, India",
      period: "2023 – May 2027",
      nextTarget:
        "Planning MS in Computer Science (AI/ML Specialization), Fall 2028",
      coursework: [
        "Deep Learning & Neural Networks",
        "Linear Algebra & Probability",
        "Data Structures & Algorithms",
        "Operating Systems & DBMS",
      ],
    },
    milestones: [
      {
        title: "Machine Learning Specialization",
        issuer: "Stanford / DeepLearning.AI — Andrew Ng",
        period: "Certified · ID BDRUK7BXSI0S",
        detail:
          "Implemented supervised, unsupervised, and recommender algorithms from scratch in Python and NumPy.",
      },
      {
        title: "TCS CodeVita Participant",
        issuer: "Tata Consultancy Services",
        period: "2026",
        detail:
          "Global algorithmic programming competition focused on time-constrained problem solving.",
      },
      {
        title: "Odoo Hackathon & Coding Assessments",
        issuer: "Odoo",
        period: "2025 – 2026",
        detail:
          "Rapid prototyping and algorithmic problem-solving under strict hackathon deadlines.",
      },
      {
        title: "Convergence 2025 & Code Connection",
        issuer: "UVPCE · Mehsana",
        period: "2025",
        detail:
          "Technical symposium and competitive programming events hosted in Mehsana.",
      },
    ],
  },
  contact: {
    heading: "Let's collaborate on core AI/ML systems & research.",
    statement:
      "Open to core AI/ML engineering internships, research collaborations, and deep learning systems roles.",
    responseNote: "Ahmedabad, Gujarat, India · UTC+05:30 · MS CS (AI/ML) Fall 2028 Track",
  },
};

/** Writing stays hidden until at least one post has a real URL. */
export const writingReady = portfolioData.writing.articles.some((article) =>
  isConfiguredValue(article.url)
);

/** Nav links for sections that are actually rendered. */
export const visibleNavLinks = portfolioData.navLinks.filter(
  (link) => link.href !== "#writing" || writingReady
);

/** Gallery order: flagship first, then the projects with demos. */
const GALLERY_ORDER = [
  "gpt-from-scratch",
  "ask-my-paper",
  "med-x",
  "verity",
  "numpy-from-scratch",
  "instagram-autoposter",
  "rl-benchmarking",
  "mnli-embeddings",
  "focus-supervisor",
];

export const galleryProjects: FlagshipProject[] = GALLERY_ORDER.map((id) =>
  portfolioData.flagshipProjects.find((project) => project.id === id)
).filter((project): project is FlagshipProject => Boolean(project));

export function getProject(slug: string): FlagshipProject | undefined {
  return portfolioData.flagshipProjects.find((project) => project.id === slug);
}
