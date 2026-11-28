I'm starting this devlog to write things down as I build **Cerberus**, my Vulkan renderer, and as I read through rendering research. Mostly notes for myself, shared in case they're useful to anyone else working on the same problems.

## What to expect

- Progress on Cerberus: the render graph, the path tracer, the A-SVGF denoiser, and whatever I'm breaking and fixing next.
- Notes from papers and talks I'm reading, usually with my own experiments on top.
- Short write-ups rather than polished tutorials — code included where it helps.

## Adding posts

Each post is a plain Markdown file in `blog/posts/`, listed in [`blog/posts.js`](posts.js). Code blocks get syntax highlighting automatically:

```cpp
struct PassHandle {
    uint32_t index;
    uint32_t generation;
};
```

More soon.
