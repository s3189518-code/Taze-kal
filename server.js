// Guvenli Backend Proxy (App Store & Google Play Surumu Icin)
// API anahtarini uygulama icinde saklamak yerine bu sunucu uzerinden gecirin.
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

app.post("/scan", async (req, res) => {
  try {
    const { imageBase64, mimeType } = req.body;
    const prompt = `Sen bir mutfak asistanısın. Sana bir market fişi, market poşeti veya buzdolabı fotoğrafı verilecek. Görevin yalnızca taze meyve ve sebzeleri listelemek.
KURALLAR:
1. Sadece taze meyve, sebze ve yeşilliği listele. Paketli ürünleri, içecekleri ve temizlik ürünlerini yok say.
2. Ürün adlarını sade Türkçe ile yaz.
3. Miktarı biliyorsan yaz, bilmiyorsan 1 bırak.
4. Çıktı yalnızca geçerli JSON olsun: {"urunler":[{"ad":"Domates","miktar":1,"birim":"kg","gorunur_durum":"taze"}],"kullaniciya_not":""}`;

    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mimeType || "image/jpeg", data: imageBase64 } }] }]
      })
    });
    const data = await resp.json();
    const raw = (data?.candidates?.[0]?.content?.parts?.[0]?.text || "").replace(/```json|```/g, "").trim();
    res.json(JSON.parse(raw));
  } catch (e) {
    res.status(500).json({ error: "Goruntu islenemedi" });
  }
});

app.listen(3000, () => console.log("Taze Kal API Sunucusu 3000 portunda hazir"));
