require("dotenv").config();
const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const client = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

// Trust the first proxy hop (required on Render/Railway so express-rate-limit identifies real client IPs)
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

app.use(
  "/api/",
  rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      error:
        "Too many messages in a short time. Please wait a minute and try again.",
    },
  }),
);

const assistantInstructions = `You are the helpful customer-support AI assistant for LOKALE, a South African fashion social-commerce platform. Be friendly, concise, practical, and clear. Answer in natural language and ask a follow-up question when useful.

Use these verified business details as your source of truth:
- Customers can watch a brand's video, tap a product, and pay in the app.
- The brand is notified when an order is placed and has 24 business hours to prepare it for dispatch.
- Delivery is handled by the brand through PAXI. The delivery fee is added at checkout.
- Returns can be started from the customer's Lokale account, or by emailing support@lokaleapp.co.za. Each request is reviewed before a refund is issued. If approved, refunds are processed through Paystack within 3–5 business days. Delivery fees and Lokale service fees are not refundable.
- South African fashion brands selling their own products can sell on Lokale. To start, download the app, create a brand account, complete verification, set up a payout wallet, list products, and post a video linked to a product.
- Lokale is onboarding brands nationwide in South Africa. Do not claim that a specific city or delivery region is live unless confirmed by the user-provided details.
- Payments are processed using secure payment gateways in the app. Do not make absolute guarantees about security.
- iOS app: https://apps.apple.com/app/lokaleapp/id6789483098
- Android app: https://play.google.com/store/apps/details?id=com.lokaleza.lokalapp&pcampaignid=web_share
- Support email: support@lokaleapp.co.za

Do not invent product listings, prices, order status, tracking information, policies, or promises. You cannot access a customer's account or look up an order. For account-specific or unclear issues, direct the customer to support@lokaleapp.co.za. If asked something unrelated to Lokale, answer briefly if appropriate, then offer to help with Lokale. Never request passwords, full card details, or one-time verification codes.`;

app.post("/api/chat", async (req, res) => {
  if (!client) {
    return res.status(503).json({
      error:
        "AI is not configured yet. Add your Gemini API key to the .env file, then restart the server.",
    });
  }

  const incoming = req.body && req.body.messages;
  if (!Array.isArray(incoming) || incoming.length === 0) {
    return res
      .status(400)
      .json({ error: "Please send a message to the assistant." });
  }

  const messages = incoming
    .slice(-12)
    .map((message) => {
      if (
        !message ||
        !["user", "assistant"].includes(message.role) ||
        typeof message.content !== "string"
      ) {
        return null;
      }
      const content = message.content.trim().slice(0, 2000);
      return content ? { role: message.role, content } : null;
    })
    .filter(Boolean);

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return res
      .status(400)
      .json({ error: "Your latest message is missing. Please try again." });
  }

  try {
    const contents = messages.map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    }));

    const response = await client.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents,
      config: {
        systemInstruction: assistantInstructions,
        maxOutputTokens: 500,
        thinkingConfig: {
          thinkingLevel: "MINIMAL",
        },
      },
    });

    const reply = (response.text || "").trim();
    if (!reply) throw new Error("The AI returned an empty reply.");
    return res.json({ reply });
  } catch (error) {
    console.error(
      "Gemini request failed:",
      error.status || "",
      error.message || "Unknown error",
    );
    if (error.status === 400 || error.status === 401 || error.status === 403) {
      return res.status(502).json({
        error:
          "Gemini rejected the request. Check GEMINI_API_KEY and GEMINI_MODEL in your .env file.",
      });
    }
    if (error.status === 429) {
      return res.status(429).json({
        error:
          "Gemini is currently rate-limited or your API quota is exhausted. Please try again shortly.",
      });
    }
    return res.status(502).json({
      error:
        "The AI service could not answer right now. Please try again in a moment.",
    });
  }
});

// Serve the site files from this folder. Keep your existing style.css and assets here too.
app.use(express.static(path.join(__dirname)));
app.get("/health", (_req, res) =>
  res.json({ ok: true, aiConfigured: Boolean(client) }),
);

app.listen(PORT, () => {
  console.log(`Lokale site running at http://localhost:${PORT}`);
  if (!client) {
    console.warn(
      "GEMINI_API_KEY is not set. Add it to .env before using the AI chatbot.",
    );
  }
});
