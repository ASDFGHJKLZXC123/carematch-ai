import { z } from "zod";

// ---- Request validation ----
export const requestSchema = z.object({
  symptomText: z.string().trim().min(1).max(4000),
  patientContext: z
    .object({
      age: z.number().int().min(0).max(130).nullable().optional(),
      insurance: z.string().max(200).optional(),
      location: z.string().max(200).optional(),
    })
    .strict()
    .optional(),
}).strict();

// ---- Model output validation ----
// The adapter (mock or real provider) must produce exactly this shape.
const cardStatus = z.enum(["confirmed", "review", "missing"]);
const summarySource = z.enum(["mock", "openai", "xai", "anthropic", "gemini", "deepseek", "qwen"]);
const clinicalCardSchema = z
  .object({
    id: z.string().min(1).max(40),
    label: z.string().min(1).max(80),
    value: z.string().min(1).max(200),
    detail: z.string().min(1).max(400),
    confidence: z.string().min(1).max(80),
    status: cardStatus,
  })
  .strict();

const urgencySchema = z
  .object({
    level: z.enum(["none", "needs_review", "urgent_guidance"]),
    signals: z.array(z.string().max(120)).max(10),
    message: z.string().min(1).max(400),
  })
  .strict();

export const aiOutputSchema = z
  .object({
    summary: z.string().min(1).max(1200),
    clarifyingQuestion: z.string().min(1).max(400),
    cards: z.array(clinicalCardSchema).min(1).max(8),
    urgency: urgencySchema,
  })
  .strict();

export const symptomSummaryResponseSchema = aiOutputSchema
  .extend({
    source: summarySource,
    mode: z.enum(["mock", "real", "fallback"]),
  })
  .strict()
  .superRefine((response, ctx) => {
    if (response.source !== "mock" && response.mode !== "real") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["mode"],
        message: "Provider responses must use real mode.",
      });
    }

    if (response.source === "mock" && response.mode === "real") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["mode"],
        message: "Mock responses cannot use real mode.",
      });
    }
  });

// JSON Schema handed to the OpenAI Responses API (strict structured output).
// Kept in sync with aiOutputSchema above. Strict mode requires every property
// listed in `required` and `additionalProperties: false`.
export const openAiJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    summary: { type: "string" },
    clarifyingQuestion: { type: "string" },
    cards: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          id: { type: "string" },
          label: { type: "string" },
          value: { type: "string" },
          detail: { type: "string" },
          confidence: { type: "string" },
          status: { type: "string", enum: ["confirmed", "review", "missing"] },
        },
        required: ["id", "label", "value", "detail", "confidence", "status"],
      },
    },
    urgency: {
      type: "object",
      additionalProperties: false,
      properties: {
        level: {
          type: "string",
          enum: ["none", "needs_review", "urgent_guidance"],
        },
        signals: { type: "array", items: { type: "string" } },
        message: { type: "string" },
      },
      required: ["level", "signals", "message"],
    },
  },
  required: ["summary", "clarifyingQuestion", "cards", "urgency"],
};
