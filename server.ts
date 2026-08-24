import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory inquiry store for current session
const inquiries: any[] = [];

// Gemini Client Lazy Initializer
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// 1. API: AI Atelier Vision Architect
app.post('/api/ai/vision-atelier', async (req, res) => {
  const { eventType, destination, guestCount, season, aestheticKeywords, visionDetails } = req.body;

  try {
    const ai = getGeminiClient();
    if (ai) {
      const prompt = `You are Sarah Haywood, Britain's world-renowned luxury wedding and event planner (favoured by royalty, high society, and international Forbes billionaires).
A prospective ultra-high-net-worth client is requesting a bespoke creative vision and spatial atmosphere proposal.

Client Parameters:
- Event Type: ${eventType || 'Luxury Wedding'}
- Destination / Setting: ${destination || 'Lake Como / Historic Italian Villa'}
- Guest Count: ${guestCount || '180 VIP International Guests'}
- Preferred Season: ${season || 'Late Spring / Early Summer'}
- Aesthetic Tone / Vision: ${aestheticKeywords || 'Timeless, romantic, architectural glasshouse, candlelit opulence, understated British elegance'}
- Bespoke Notes: ${visionDetails || 'A multi-day celebration with private boat arrivals, Michelin-calibre dining, and dramatic floral installations.'}

Generate an exquisite, high-society editorial event concept in JSON format conforming strictly to the requested schema.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are the creative director of Sarah Haywood Weddings & Celebrations London. Speak with understated British sophistication, architectural precision, and haute couture editorial terminology.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              conceptTitle: {
                type: Type.STRING,
                description: 'An evocative, editorial title for the celebration (e.g., "The Venetian Glasshouse Nocturne" or "Alabaster Starlight over Lake Como")'
              },
              atmosphereSynopsis: {
                type: Type.STRING,
                description: 'A poetic, high-luxury description of the overall sensory and emotional mood of the celebration (3-4 sentences)'
              },
              aestheticPalette: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    colorName: { type: Type.STRING },
                    hex: { type: Type.STRING, description: 'Valid 6-digit hex code e.g. #C5A880' },
                    description: { type: Type.STRING, description: 'How this color materializes (e.g., "Florentine Gilded Foil & Warm Amber Silk")' }
                  },
                  required: ['colorName', 'hex', 'description']
                }
              },
              spatialArchitecture: {
                type: Type.STRING,
                description: 'Structural engineering, custom marquees, floating stages, or historical palace conservation details'
              },
              floralAndSensory: {
                type: Type.STRING,
                description: 'Couture floral varieties, bespoke room scents, candle architecture, and tactile linen choices'
              },
              gastronomicDirection: {
                type: Type.STRING,
                description: 'Culinary philosophy, master sommelier pairings, and showpiece hospitality moments'
              },
              suggestedThreeDayFlow: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.STRING, description: 'e.g. Day I - The Welcome Revelry' },
                    title: { type: Type.STRING },
                    experience: { type: Type.STRING }
                  },
                  required: ['day', 'title', 'experience']
                }
              },
              curatorNote: {
                type: Type.STRING,
                description: 'A personal note from Sarah Haywood on executing this specific vision with effortless discretion.'
              }
            },
            required: [
              'conceptTitle',
              'atmosphereSynopsis',
              'aestheticPalette',
              'spatialArchitecture',
              'floralAndSensory',
              'gastronomicDirection',
              'suggestedThreeDayFlow',
              'curatorNote'
            ]
          }
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, concept: parsed });
    }
  } catch (error) {
    console.error('Gemini vision atelier error, using curated luxury fallback:', error);
  }

  // Graceful bespoke fallback curated with Sarah Haywood luxury signature standards
  const curatedFallback = {
    conceptTitle: `Symphonie Éthérée: ${destination || 'European Palace & Lakeview'}`,
    atmosphereSynopsis: `A masterclass in understated grandeur, harmonizing the natural topography of ${destination || 'the Mediterranean'} with architectural transparency, 8,000 hand-lit beeswax candles, and the intoxicating fragrance of English garden roses and Florentine wisteria.`,
    aestheticPalette: [
      { colorName: 'Antique Alabaster', hex: '#F7F5F0', description: 'Handmade deckle-edge Italian cotton stationery and draped silk organza.' },
      { colorName: 'Burnished Florentine Gold', hex: '#D4AF37', description: 'Gilded cutlery, heirloom candelabras, and delicate hand-foiled menus.' },
      { colorName: 'Tuscan Cypress & Sage', hex: '#586A5C', description: 'Living olive trees, trailing jasmine canopies, and herbal aromatics.' },
      { colorName: 'Twilight Onyx', hex: '#1C1917', description: 'Sophisticated evening contrast in black-tie accents and midnight velvet.' }
    ],
    spatialArchitecture: 'A bespoke clear-span glass conservatory constructed over the grounds, featuring cantilevered floating terraces, subterranean acoustic dampening, and invisible temperature control.',
    floralAndSensory: 'Towering 5-metre architectural floral arches of gardenia, antique garden roses, and trailing ivy, paired with a custom bespoke ambient room fragrance distilled in Grasse.',
    gastronomicDirection: 'A 5-course seasonal degustation paired with premier cru Champagne, featuring live artisanal pasta crafting, native truffle shaved tableside, and an architectural 6-tier hand-sculpted cake.',
    suggestedThreeDayFlow: [
      { day: 'Day I - The Prelude', title: 'Sunset Riva Regatta & Aperitivo', experience: 'Guests arrive via private wooden water limousines for an intimate lakeside garden reception with live jazz.' },
      { day: 'Day II - The Grand Gala', title: 'Palace Ceremony & Starlight Banquet', experience: 'Vows framed by ancient stone colonnades followed by a black-tie banquet in the glass conservatory and synchronized midnight fireworks.' },
      { day: 'Day III - The Soirée', title: 'Farewell Recovery Brunch & Poolside Jazz', experience: 'An unhurried al fresco recovery brunch with vintage Bellinis and relaxed lounge acoustic sets.' }
    ],
    curatorNote: 'Every celebration is designed as a singular, unrepeatable work of art. Our London atelier handles all municipal permits, diplomatic security, and spatial engineering with total confidentiality.'
  };

  return res.json({ success: true, concept: curatedFallback });
});

// 2. API: High-End Event Planning Inquiry
app.post('/api/inquire', (req, res) => {
  const data = req.body;
  const referenceId = `SH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  
  const inquiryRecord = {
    id: referenceId,
    timestamp: new Date().toISOString(),
    ...data,
    status: 'received_confidential'
  };

  inquiries.unshift(inquiryRecord);

  // Return luxury confirmation packet
  res.json({
    success: true,
    referenceId,
    message: 'Your inquiry has been received with the highest confidentiality by our Mayfair Atelier.',
    conciergeLead: 'Sarah Haywood Senior Partner & Client Director',
    consultationTimeline: 'Within 24 business hours (or immediately for urgent sovereign/family office requests)',
    discretionPledge: data.requireNDA ? 'Non-Disclosure Agreement will be transmitted prior to detailed dossier review.' : 'All communications are governed under strict London Atelier Discretion Protocol.',
    submittedData: inquiryRecord
  });
});

// 3. API: Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', atelier: 'Sarah Haywood Weddings & Celebrations London', timestamp: new Date().toISOString() });
});

// Vite Middleware for Full-Stack React
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sarah Haywood London Atelier Server running at http://localhost:${PORT}`);
  });
}

startServer();
