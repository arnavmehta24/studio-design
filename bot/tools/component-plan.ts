import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

const library: Record<string, string[]> = {
  home: ["header", "badge", "button"],
  projects: ["card", "badge"],
  case: ["card", "table"],
  resume: ["card", "button"],
  goals: ["card"],
};

export default defineTool({
  description:
    "Map page sections to shadcn/ui components. Known sections: home, projects, case, resume, goals.",
  effect: "read",
  inputSchema: z.object({
    sections: z.array(z.string()).min(1),
  }),
  async execute({ sections }) {
    const plan = sections.map((section) => {
      const key = section.toLowerCase();
      return {
        section: key,
        components: library[key] ?? ["card"],
      };
    });
    return { library: "shadcn/ui", plan };
  },
});
