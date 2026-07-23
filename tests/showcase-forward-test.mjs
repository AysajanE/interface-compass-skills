#!/usr/bin/env node
import { readFileSync } from "node:fs";

const showcase = readFileSync(new URL("../docs/showcase.md", import.meta.url), "utf8");

const requiredSections = [
  /## 4\. Forward Test: Incident Escalation Form/,
  /### Without Interface Compass/,
  /### With \$brief-to-interface/,
  /### What Improved/,
  /### Limitations/
];

if (!requiredSections.every((section) => section.test(showcase))) {
  throw new Error("showcase forward-test case missing");
}

console.log("Showcase forward-test case is documented.");
