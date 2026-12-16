import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

// ease names used as defaults by the reveal components
CustomEase.create("reveal", "0.9, 0, 0.1, 1");
CustomEase.create("revealSoft", "0.25, 0.1, 0.25, 1");
