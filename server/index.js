import "dotenv/config";
import express from "express";
import { requestSchema, aiOutputSchema, symptomSummaryResponseSchema } from "./schema.js";
import { providerHealth, resolveProvider, supportedProviderNames } from "./adapters/providers.js";
import { mockSymptomSummary } from "./adapters/mock.js";
import { applySafetyOverlay, hasUnsafeClinicalWording } from "./safety.js";

const app = express();
app.use(express.json({ limit: "64kb" }));

const PORT = Number(process.env.PORT || 8787);

function sendSymptomSummary(res, payload) {
  const parsed = symptomSummaryResponseSchema.safeParse(payload);
  if (!parsed.success) {
    console.error("Symptom summary response failed validation:", parsed.error.issues);
    return res.status(500).json({ error: "Symptom summary response failed validation" });
  }

  return res.json(parsed.data);
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, ...providerHealth(), supportedProviders: supportedProviderNames() });
});

app.post("/api/ai/symptom-summary", async (req, res) => {
  const parsed = requestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid request", issues: parsed.error.issues });
  }
  const { symptomText, patientContext } = parsed.data;
  const provider = resolveProvider();

  // No key configured -> serve the mock directly (not a fallback, by design).
  if (!provider) {
    return sendSymptomSummary(res, {
      source: "mock",
      mode: "mock",
      ...mockSymptomSummary({ symptomText }),
    });
  }

  // Real provider, with mock fallback on error / timeout / invalid output.
  try {
    const raw = await provider.run({
      symptomText,
      patientContext,
      apiKey: provider.apiKey,
      model: provider.model,
      timeoutMs: provider.timeoutMs,
    });
    const valid = aiOutputSchema.safeParse(raw);
    if (!valid.success) {
      console.warn(`${provider.displayName} output failed validation, falling back to mock.`);
      return sendSymptomSummary(res, {
        source: "mock",
        mode: "fallback",
        ...mockSymptomSummary({ symptomText }),
      });
    }
    if (hasUnsafeClinicalWording(valid.data)) {
      console.warn(`${provider.displayName} output contained unsafe clinical wording, falling back to mock.`);
      return sendSymptomSummary(res, {
        source: "mock",
        mode: "fallback",
        ...mockSymptomSummary({ symptomText }),
      });
    }

    return sendSymptomSummary(res, {
      source: provider.source,
      mode: "real",
      ...applySafetyOverlay(valid.data, symptomText),
    });
  } catch (err) {
    console.warn(`${provider.displayName} request failed, falling back to mock:`, err?.message || err);
    return sendSymptomSummary(res, {
      source: "mock",
      mode: "fallback",
      ...mockSymptomSummary({ symptomText }),
    });
  }
});

const server = app.listen(PORT, (err) => {
  if (err) return;
  const health = providerHealth();

  console.log(
    `CareMatch API on http://localhost:${PORT} (provider: ${health.active})`
  );
});

server.on("error", (err) => {
  console.error(`CareMatch API failed to start on port ${PORT}:`, err?.message || err);
  process.exit(1);
});
