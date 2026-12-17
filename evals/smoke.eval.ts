import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "A palette request uses the propose-palette tool.",
  async test(t) {
    await t.send(
      'Call propose-palette with mood "instrument" and tell me the accent hex.',
    );
    t.succeeded();
    t.calledTool("propose-palette");
  },
});
