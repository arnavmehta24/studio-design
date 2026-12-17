import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

const palettes = {
  instrument: {
    name: "Instrument",
    ink: "#1A1814",
    paper: "#F3EFE6",
    card: "#FBF8F2",
    line: "#D9D1C3",
    accent: "#9C3D1A",
    accentInk: "#F8F1E8",
    muted: "#5E574C",
  },
  studio: {
    name: "Studio",
    ink: "#141414",
    paper: "#F7F6F3",
    card: "#FFFFFF",
    line: "#E4E2DC",
    accent: "#1D4E89",
    accentInk: "#F4F7FB",
    muted: "#5C5C5C",
  },
  field: {
    name: "Field",
    ink: "#1C2416",
    paper: "#F4EFE4",
    card: "#FBF7EF",
    line: "#DDD2BC",
    accent: "#8A5A12",
    accentInk: "#FBF6EC",
    muted: "#5E5648",
  },
} as const;

export default defineTool({
  description:
    "Return a named color palette for a website mood: instrument, studio, or field.",
  effect: "read",
  inputSchema: z.object({
    mood: z.enum(["instrument", "studio", "field"]).default("instrument"),
  }),
  async execute({ mood }) {
    const key = mood ?? "instrument";
    return { mood: key, ...palettes[key] };
  },
});
