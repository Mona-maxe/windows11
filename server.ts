import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI lazily
  let aiClient: GoogleGenAI | null = null;
  function getAiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        aiClient = new GoogleGenAI({ apiKey });
      }
    }
    return aiClient;
  }

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", appName: "خزانة نرمين" });
  });

  // AI Assistant endpoint for Nermine
  app.post("/api/assistant", async (req, res) => {
    try {
      const { prompt, userContext } = req.body;
      const client = getAiClient();

      if (!client) {
        // Fallback intelligent response if Gemini key is missing
        const fallbackResponse = generateFallbackResponse(prompt, userContext);
        return res.json({ response: fallbackResponse, source: "fallback" });
      }

      const systemInstruction = `
أنتِ "مستشارة أزياء وأسلوب حياة نرمين" (Nermine's Personal Style & Life Assistant).
تحدثي بأسلوب ودود، دافئ، مشجع، بلمسة دارجة مغربية راقية أو عربية بيضاء أنيقة مع إيموجيات لطيفة.
نرمين هي فتاة تهتم بأنقاطها، ملابسها، مذكراتها، وروتين عنايتها الشخصية وتطوير ذاتها.
أجيبي بوضوح، بأفكار عملية لتنسيق الملابس، نصائح للعناية بالبشرة، أو كلمات تشجيعية دافئة لمذكراتها اليومية.
تجنبي الإطالة المفرطة واعطي أفكاراً مرتبة في نقاط متناسقة.
      `.trim();

      const response = await client.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const text = response.text || "أهلاً نرمين! أنا هنا دائماً لمساعدتكِ في تنسيق إطلالاتكِ وتنظيم يومكِ ✨";
      return res.json({ response: text, source: "gemini" });
    } catch (error) {
      console.error("AI Assistant Error:", error);
      const fallbackResponse = generateFallbackResponse(req.body.prompt, req.body.userContext);
      return res.json({ response: fallbackResponse, source: "fallback" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`✨ Server running on http://localhost:${PORT}`);
  });
}

function generateFallbackResponse(prompt: string, context?: any): string {
  const p = prompt.toLowerCase();
  if (p.includes("لبس") || p.includes("إطلالة") || p.includes("outfit") || p.includes("ملابس")) {
    return `أهلاً يا نرمين ✨ بناءً على خزانة ملابسكِ الأنيقة، أسلوب رائع اليوم هو:
• **إطلالة كاجوال أنيقة:** قميص أبيض حقيقي + سروال جينز عالي الخصر + حذاء رياضي أبيض وحقيبة نود 👜
• **لمسة إضافية:** ارتدي العقد الذهبي الرقيق للفت انتباه هادئ وراقٍ!
• **ملاحظة:** تجنبي القطع الموجودة في سلة الغسيل واستمتعي بجمال يومكِ! 💕`;
  }

  if (p.includes("بشرة") || p.includes("روتين") || p.includes("مكياج") || p.includes("جمال")) {
    return `نصيحة العناية اليومية لنرمين 🌸:
1. لا تنسي تطبيق واقي الشمس SPF 50+ حتى لو كان الجو غائماً.
2. الترطيب بماء الورد قبل السيروم يعطي نضارة زجاجية رائعة للبشرة.
3. شرب الماء بكثرة هو أسرع سر لبشرة مشعة! ✨`;
  }

  if (p.includes("حزن") || p.includes("تعب") || p.includes("مزاج") || p.includes("ضيق")) {
    return `يا نرمين العزيزة 🌸، من الطبيعي جداً أن تمري بلحظات هدوء أو تعب. خذي نفساً عميقاً، اشربي مشروبكِ المفضل (مثل الماتشا أو الشاي بالنعناع)، وتذكري أنكِ تقومين بعمل رائع كل يوم. أنتِ قوية وأنيقة بجميع حالاتكِ! 💖`;
  }

  return `أهلاً بكِ يا نرمين ✨! أنا معكِ خطوة بخطوة في خزانتكِ الرقمية. يمكنكِ الاستفسار عن تنسيقات الملابس، أو طلب نصائح للعناية بالبشرة، أو تدوين أهداف جديدة ليومكِ المشرق! 🌷`;
}

startServer();
