---
colors:
  bg: "#0b0a24"
  deep: "#07061a"
  panel: "#15133a"
  line: "#2f2b66"
  text: "#f4f2ff"
  soft: "#bdb8e6"
  violet: "#7b4dff"
  pink: "#ff3d9a"
  orange: "#ffa13d"
  cyan: "#35d6ff"
typography:
  family: "Mona Sans (self-hosted, variable)"
  display: { size: "clamp(2.7rem, 6.6vw, 5.6rem)", weight: 800, tracking: "-0.038em" }
  body: { size: "1.0625rem", lineHeight: 1.65 }
rounded: { panel: "24px", pill: "999px" }
---
# Design

Dark indigo product surface with a Stripe-style flowing gradient (cyan, violet, pink, orange).

- The WebGL ribbon belongs to the hero. The footer and the BA Toolkit panel reuse its colors as flat gradients.
- Diagrams are inline SVG drawn from real figures. They play once on entering view and show finished without JavaScript or with reduced motion.
- Elevation is shadow or border, not both, on diagram panels.
- Company and role sit under each story headline, never above it as a label.
- Unfinished work carries a status label.
