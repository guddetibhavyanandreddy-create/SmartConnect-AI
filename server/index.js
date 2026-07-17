import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'node:fs/promises';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);
const STORE_PATH = new URL('./data/store.json', import.meta.url);

app.use(cors());
app.use(express.json());

const readStore = async () => {
  const text = await fs.readFile(STORE_PATH, 'utf-8');
  return JSON.parse(text);
};

const getBusinessFromStore = async (businessId) => {
  const store = await readStore();
  return store.businesses.find((business) => business.id === businessId) || null;
};

const normalizeText = (value = '') => value.toLowerCase().trim();

const formatCatalogMatch = (matches = []) => {
  return matches.map((item) => {
    const availability = item.available && item.stock > 0 ? `in stock (${item.stock} available)` : 'out of stock';
    return `- ${item.name} (${item.unit || 'unit'}): ₹${item.price} — ${availability}`;
  }).join('\n');
};

const buildDemoReply = (business, text) => {
  const query = normalizeText(text);
  const catalog = business?.catalog || [];
  const faqs = business?.faqs || [];

  if (query.includes('hour') || query.includes('timing') || query.includes('open')) {
    const hoursText = (business?.workingHours || []).map((h) => `${h.day}: ${h.hours}`).join(', ');
    return {
      reply: `We are open during the following hours: ${hoursText}.`,
      suggestions: ['Address details', 'Book a slot', 'Show catalog'],
    };
  }

  if (query.includes('address') || query.includes('location') || query.includes('where')) {
    return {
      reply: `We are located at ${business?.address}. You can call ${business?.phone} for directions.`,
      suggestions: ['Working hours', 'Book a slot'],
    };
  }

  if (query.includes('delivery')) {
    return {
      reply: business?.deliveryAvailable
        ? 'Yes! We offer home delivery and fast dispatch for supported locations.'
        : 'We do not currently offer home delivery, but in-store pickup is available.',
      suggestions: ['Show catalog', 'Book a slot'],
    };
  }

  const matchedFaq = faqs.find((entry) => {
    const faqQuery = normalizeText(entry.q);
    return faqQuery.includes(query) || query.includes(faqQuery);
  });

  if (matchedFaq) {
    return {
      reply: matchedFaq.a,
      suggestions: ['Show catalog', 'Book a slot'],
    };
  }

  const matches = catalog.filter((item) => {
    const itemName = normalizeText(item.name);
    const tags = (item.tags || []).map((tag) => normalizeText(tag));
    return query.includes(itemName) || tags.some((tag) => query.includes(tag));
  });

  if (matches.length > 0) {
    return {
      reply: `I checked the storefront catalog and found the following matches:\n\n${formatCatalogMatch(matches)}`,
      items: matches,
      suggestions: ['Book a slot', 'Check delivery'],
    };
  }

  return {
    reply: `I can help with ${business?.name}'s services, pricing, availability, and booking flow. Ask me about catalog items, timings, address, or delivery.`,
    suggestions: ['Working hours', 'Address details', 'Show catalog'],
  };
};

const getAiReply = async (business, text) => {
  const nvidiaApiKey = process.env.NVIDIA_API_KEY;
  const openAiApiKey = process.env.OPENAI_API_KEY;
  const provider = nvidiaApiKey ? 'nvidia' : openAiApiKey ? 'openai' : null;

  if (!provider) {
    return null;
  }

  const prompt = [
    'You are the SmartConnect storefront AI assistant.',
    `Business: ${business?.name}`,
    `Category: ${business?.category}`,
    `Address: ${business?.address}`,
    `Phone: ${business?.phone}`,
    `Working hours: ${(business?.workingHours || []).map((h) => `${h.day}: ${h.hours}`).join(', ')}`,
    `Catalog: ${(business?.catalog || []).map((item) => `${item.name} (${item.unit}) ₹${item.price}`).join(', ')}`,
    `FAQs: ${(business?.faqs || []).map((entry) => `${entry.q} -> ${entry.a}`).join(' | ')}`,
    `User message: ${text}`,
    'Answer in a concise, helpful storefront style.'
  ].join('\n');

  const endpoint = provider === 'nvidia'
    ? 'https://integrate.api.nvidia.com/v1/chat/completions'
    : 'https://api.openai.com/v1/chat/completions';

  const model = provider === 'nvidia'
    ? (process.env.NVIDIA_MODEL || 'nvidia/nemotron-3-ultra-550b-a55b')
    : (process.env.OPENAI_MODEL || 'gpt-4o-mini');

  const body = {
    model,
    messages: [
      { role: 'system', content: 'You help customers with local business storefront queries. Keep responses short, professional, and action-oriented.' },
      { role: 'user', content: prompt }
    ],
    temperature: provider === 'nvidia' ? 1 : 0.4,
    top_p: provider === 'nvidia' ? 0.95 : undefined,
    max_tokens: provider === 'nvidia' ? 16384 : undefined,
  };

  if (provider === 'nvidia') {
    body.extra_body = {
      chat_template_kwargs: {
        enable_thinking: true,
      },
      reasoning_budget: 16384,
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${provider === 'nvidia' ? nvidiaApiKey : openAiApiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content?.trim() || data?.choices?.[0]?.delta?.content?.trim();
  if (!reply) {
    return null;
  }

  return {
    reply,
    suggestions: ['Show catalog', 'Working hours', 'Book a slot'],
  };
};

app.get('/api/health', async (_req, res) => {
  const store = await readStore();
  res.json({
    ok: true,
    mode: process.env.NVIDIA_API_KEY ? 'live-nvidia' : process.env.OPENAI_API_KEY ? 'live-openai' : 'demo-agent',
    businesses: store.businesses.length,
  });
});

app.get('/api/businesses', async (_req, res) => {
  const store = await readStore();
  res.json(store.businesses);
});

app.get('/api/business/:id', async (req, res) => {
  const business = await getBusinessFromStore(req.params.id);
  if (!business) {
    return res.status(404).json({ error: 'Business not found' });
  }

  return res.json(business);
});

app.post('/api/chat', async (req, res) => {
  const { business, businessId, message } = req.body || {};

  if (!message?.trim()) {
    return res.status(400).json({ error: 'message is required' });
  }

  let activeBusiness = business;

  if (!activeBusiness && businessId) {
    activeBusiness = await getBusinessFromStore(businessId);
  }

  if (!activeBusiness) {
    return res.status(400).json({ error: 'business or businessId is required' });
  }

  try {
    const aiReply = await getAiReply(activeBusiness, message);
    const reply = aiReply || buildDemoReply(activeBusiness, message);
    return res.json(reply);
  } catch (error) {
    return res.json(buildDemoReply(activeBusiness, message));
  }
});

app.listen(PORT, () => {
  console.log(`SmartConnect backend running on http://localhost:${PORT}`);
});
