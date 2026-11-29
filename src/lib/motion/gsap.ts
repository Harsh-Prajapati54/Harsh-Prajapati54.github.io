"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import { DUR, EASE, EASE_POINTS } from "./tokens";

gsap.registerPlugin(CustomEase, useGSAP);

CustomEase.create(EASE.out, EASE_POINTS.out);
CustomEase.create(EASE.inOut, EASE_POINTS.inOut);
CustomEase.create(EASE.draw, EASE_POINTS.draw);

gsap.defaults({ ease: EASE.out, duration: DUR.base });

export { gsap, useGSAP };
