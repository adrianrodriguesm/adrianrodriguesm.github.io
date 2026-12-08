// Blog manifest: add one entry per post, most recent first.
// Short notes use `slug`, matching a markdown file at blog/posts/<slug>.md, rendered by post.html.
// Illustrated articles with embedded interactive demos use `url`, a standalone HTML file under
// blog/posts/ with its own metadata (needed for correct Open Graph tags when shared, since those
// can't be set client-side after a markdown fetch).
const CATEGORIES = ["Graphics & GPU Fundamentals", "Performance Engineering", "Engine Development"];

const POSTS = [
  {
    url: "posts/understanding-the-gpu-part-3.html",
    title: "Understanding the GPU — Part III: Execution Efficiency, Branching & Divergence",
    date: "2026-12-08",
    summary: "Why a GPU can have high occupancy and still perform poorly: execution masks, divergence, workload coherence and subgroup compaction.",
    category: "Graphics & GPU Fundamentals",
    tags: ["GPU Architecture", "Vulkan"]
  },
  {
    url: "posts/understanding-the-gpu-part-2.html",
    title: "Understanding the GPU — Part II: Memory, Occupancy & Performance Profiling",
    date: "2026-12-08",
    summary: "What limits the amount of work a GPU can keep resident, and how memory behavior affects performance: registers, shared memory, occupancy and caching.",
    category: "Graphics & GPU Fundamentals",
    tags: ["GPU Architecture", "Vulkan"]
  },
  {
    url: "posts/understanding-the-gpu-part-1.html",
    title: "Understanding the GPU — Part I: GPU Architecture, From Software to Hardware",
    date: "2026-12-08",
    summary: "What actually happens inside the GPU when you issue a compute dispatch: workgroups, warps, SMs and execution units, with interactive visualizations.",
    category: "Graphics & GPU Fundamentals",
    tags: ["GPU Architecture", "Vulkan"]
  },
  {
    slug: "welcome",
    title: "Starting a devlog",
    date: "2026-11-28",
    summary: "Why this blog exists: progress on Cerberus and notes from rendering research, as I work through them.",
    category: "Engine Development",
    tags: ["Meta"]
  }
];
