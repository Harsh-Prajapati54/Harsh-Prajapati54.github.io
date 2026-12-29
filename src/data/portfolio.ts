export interface Link {
  label: string;
  href: string;
}

export interface Fact {
  term: string;
  detail: string;
}

export interface CodeLine {
  /** Line number in the file on GitHub. */
  number: number;
  text: string;
  /** Set when the lines after this one are folded away. */
  folded?: string;
}

export interface CodeFile {
  name: string;
  /** Repo and folder, shown in the status bar. */
  location: string;
  language: string;
  href: string;
  lines: CodeLine[];
}

export interface Project {
  title: string;
  description: string;
  builtWith?: string;
  links: Link[];
}

export interface MoreProject {
  name: string;
  line: string;
  href: string;
}

export interface Condition {
  name: string;
  auroc: number;
}

const github = "https://github.com/Harsh-Prajapati54";

const mixtureOfExperts: CodeFile = {
  name: "mixture_of_expert.py",
  location: "LLM-from-Scratch/ergo",
  language: "Python",
  href: `${github}/LLM-from-Scratch/blob/main/ergo/mixture_of_expert.py#L61-L73`,
  lines: [
    { number: 61, text: "def forward(self, x):" },
    { number: 62, text: "    scores = torch.sigmoid(self.gate(x))                 # (B, T, N) each expert scored 0 to 1" },
    { number: 63, text: "    choice = scores + self.expert_bias                   # (B, T, N) bias only affects who is chosen" },
    { number: 64, text: "    idx = choice.topk(self.k, dim=-1).indices            # (B, T, k) which experts" },
    { number: 65, text: "    picked = torch.gather(scores, -1, idx)               # (B, T, k) their scores, without the bias" },
    { number: 66, text: "    weights = picked / picked.sum(dim=-1, keepdim=True)  # each token's weights add up to 1" },
    { number: 67, text: "    weights = weights * self.scaling_factor              # then scale by lambda" },
    { number: 68, text: "" },
    { number: 69, text: "    # count each expert's load, only while training" },
    { number: 70, text: "    if self.training:", folded: "Lines 71 and 72 are folded" },
    { number: 73, text: "    return weights, idx" },
  ],
};

const attention: CodeFile = {
  name: "attention.py",
  location: "LLM-from-Scratch/ergo",
  language: "Python",
  href: `${github}/LLM-from-Scratch/blob/main/ergo/attention.py#L51-L55`,
  lines: [
    { number: 51, text: "def sliding_window_mask(self, T, device):" },
    { number: 52, text: "    # True = may attend: key j is not in the future (j <= i) and at most window - 1 tokens back" },
    { number: 53, text: "    i = torch.arange(T, device=device).unsqueeze(1)    # query positions, as a column" },
    { number: 54, text: "    j = torch.arange(T, device=device).unsqueeze(0)    # key positions, as a row" },
    { number: 55, text: "    return (j <= i) & (j > i - self.window)            # (T, T)" },
  ],
};

export const portfolio = {
  name: "Harsh Prajapati",
  title: "Harsh Prajapati, AI/ML engineer",
  description:
    "AI/ML engineer who builds models from scratch in PyTorch. Final-year Computer Engineering student working on language models, retrieval and medical imaging.",

  nav: [
    { label: "Work", href: "#work" },
    { label: "Open source", href: "#open-source" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ] satisfies Link[],

  links: {
    email: "Harshpr674@gmail.com",
    github,
    linkedin: "https://www.linkedin.com/in/harsh-prajapati-393759296",
    resume: "/harsh-prajapati-resume.pdf",
  },

  hero: {
    heading: "AI/ML engineer who builds models from scratch in PyTorch.",
    text: "I'm Harsh Prajapati, a final-year Computer Engineering student working on language models, retrieval and medical imaging.",
    facts: [
      { term: "Looking for", detail: "AI/ML internships and full-time roles" },
      { term: "Graduating", detail: "2027" },
      { term: "Based in", detail: "Gujarat, India" },
    ] satisfies Fact[],
    code: mixtureOfExperts,
    previewCaption: "256 experts, 8 run for each token.",
  },

  ergo: {
    title: "Ergo from scratch",
    description:
      "Amazon's Ergo is a 1.1-trillion-parameter mixture-of-experts language model. I rebuilt its architecture in PyTorch, one block at a time, to learn how a model that size fits together. It is an architecture study, not a trained model.",
    keyFact:
      "1.11T parameters in total, 56.9B used per token, matching the published size",
    links: [
      { label: "Code", href: `${github}/LLM-from-Scratch/tree/main/ergo` },
      {
        label: "Architecture diagram",
        href: `${github}/LLM-from-Scratch/blob/main/docs/architecture/ergo_architecture_light.svg`,
      },
    ] satisfies Link[],
    blocks: {
      caption: "The 64 blocks, in order",
      local: "Sees the last 512 tokens",
      global: "Sees every earlier token",
      first: "First block, the only one without experts",
    },
    code: attention,
    previewCaption:
      "Each token sees itself and the tokens just before it. The real window is 512.",
  },

  medX: {
    title: "Med-X",
    description:
      "Finds signs of 14 chest conditions in an X-ray. I fine-tuned DenseNet121 on 112,120 images from the NIH ChestX-ray14 dataset, and added Grad-CAM heatmaps that show where the model looked. A research project, not for diagnosis.",
    keyFact: "0.851 macro AUROC on the validation set",
    builtWith: "PyTorch, DenseNet121, Streamlit",
    demo: { label: "Try the live demo", href: "https://medical-x.streamlit.app" },
    code: { label: "Code", href: `${github}/Medical_X` },
    imageAlt: "Chest X-ray with a Grad-CAM heatmap over the area the model used",
    chart: {
      title: "AUROC for each condition",
      note: "The orange line is the average, 0.851. Bars start at 0.5, which is guessing; 1.0 is perfect.",
      average: 0.851,
      conditions: [
        { name: "Hernia", auroc: 0.977 },
        { name: "Edema", auroc: 0.917 },
        { name: "Emphysema", auroc: 0.909 },
        { name: "Effusion", auroc: 0.896 },
        { name: "Cardiomegaly", auroc: 0.885 },
        { name: "Pneumothorax", auroc: 0.866 },
        { name: "Mass", auroc: 0.854 },
        { name: "Atelectasis", auroc: 0.846 },
        { name: "Nodule", auroc: 0.824 },
        { name: "Fibrosis", auroc: 0.822 },
        { name: "Consolidation", auroc: 0.806 },
        { name: "Pleural thickening", auroc: 0.8 },
        { name: "Pneumonia", auroc: 0.781 },
        { name: "Infiltration", auroc: 0.725 },
      ] satisfies Condition[],
    },
  },

  llmFromScratch: {
    title: "LLM from Scratch",
    description:
      "A GPT-style language model where I wrote the attention, transformer blocks and training loop myself in PyTorch, without high-level model libraries. In progress.",
    builtWith: "PyTorch, NumPy",
    links: [{ label: "Code", href: `${github}/LLM-from-Scratch` }],
  } satisfies Project,

  askMyPaper: {
    title: "Ask-My-Paper",
    description:
      "Ask questions about a research PDF and get answers based on its text, tables and figures. It runs keyword and vector search together, merges the results, then reranks them before answering.",
    builtWith: "Qdrant, BM25, FlashRank, RAGAS",
    links: [{ label: "Code", href: `${github}/Ask-My-Paper` }],
  } satisfies Project,

  moreProjects: [
    {
      name: "Data-Crawler",
      line: "Collects, cleans and deduplicates public Python code into training data for code LLMs.",
      href: `${github}/Data-Crawler`,
    },
    {
      name: "Sentence embeddings on MNLI",
      line: "Fine-tuned BERT sentence embeddings on 100,000 pairs. 0.715 Spearman on STS-B validation.",
      href: `${github}/LLMs---Playbook/blob/main/Text_Embedding_Model.ipynb`,
    },
    {
      name: "Instagram autoposter",
      line: "Writes ML study posts with an LLM and renders them as image slides.",
      href: `${github}/ml_ig_autoposter`,
    },
    {
      name: "Linear regression in NumPy",
      line: "Gradient descent written by hand, checked against a known slope and intercept.",
      href: `${github}/ML-Projects/blob/master/neural_network.ipynb`,
    },
    {
      name: "TensorTonic solutions",
      line: "Core ML building blocks written from scratch in NumPy.",
      href: `${github}/TensorTonic-Solutions`,
    },
    {
      name: "PyTorch learning journey",
      line: "Notebooks from tensors to CNNs, transfer learning and RNNs.",
      href: `${github}/PyTorch-Learning-Journey`,
    },
  ] satisfies MoreProject[],

  openSource: {
    title: "Fixing a sampling bug in LitGPT",
    description:
      "On CPU, float16 sampling could return a token with zero probability. Computing the softmax in float32 fixed it, and I added a regression test. Open, waiting for review.",
    link: {
      label: "Pull request #2355",
      href: "https://github.com/Lightning-AI/litgpt/pull/2355",
    },
    wrongPicks: 17,
    before: "Before: 17 wrong picks in 10,000 runs",
    after: "After: 0 wrong picks in 10,000 runs",
  },

  about: {
    statement:
      "I like knowing why a model works, not just that it does. So I rebuild the parts by hand, test them against a slow, simple version, and then use them in something real.",
    facts: [
      {
        term: "Degree",
        detail:
          "B.Tech, Computer Engineering (AI/ML), UVPCE, Ganpat University, 2027",
      },
      {
        term: "Certificate",
        detail: "Machine Learning Specialization, Stanford and DeepLearning.AI",
      },
      {
        term: "Models",
        detail: "PyTorch, Hugging Face Transformers, scikit-learn, NumPy",
      },
      {
        term: "Retrieval, data",
        detail: "Qdrant, BM25, FlashRank, RAGAS, Pandas",
      },
      {
        term: "Tools",
        detail: "Weights & Biases, Streamlit, GitHub Actions, Git",
      },
    ] satisfies Fact[],
  },

  contact: {
    heading: "Hiring for an AI/ML role? Email me.",
    location: "Gujarat, India",
  },
};
