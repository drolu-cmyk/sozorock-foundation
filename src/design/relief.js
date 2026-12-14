export function supportsDepth() {
  return CSS.supports("transform-style","preserve-3d") && Boolean(document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:true}));
}
