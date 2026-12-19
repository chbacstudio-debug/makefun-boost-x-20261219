// Boost make.fun's newest posts on X — entry for the make.fun bounty
// Bounty: https://make.fun/bounty/boost-x-daily-20261218-2000
// Play code: makefun-whistle-mandolin-waffle
// Each chosen @makefunai post was liked and quote-posted from
// @CH3297339153341 with the play code verbatim. See POSTS.json.

export const PLAY_CODE = "makefun-whistle-mandolin-waffle";
export const POSTS = [
  { source: "https://x.com/makefunai/status/2134280183939285123", quote: "https://x.com/CH3297339153341/status/2134287490328773060" },
  { source: "https://x.com/makefunai/status/2134279904997027985", quote: "https://x.com/CH3297339153341/status/2134287832344879501" },
  { source: "https://x.com/makefunai/status/2134216773289562476", quote: "https://x.com/CH3297339153341/status/2134288120288027057" },
] as const;

if (import.meta.main) {
  console.log(PLAY_CODE);
  for (const post of POSTS) console.log(`${post.source} -> ${post.quote}`);
}
