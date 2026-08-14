/**
 * Serverless Chat Endpoint (/api/chat)
 * Proxies user questions to Gemini or OpenAI server-side without exposing API keys
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message } = req.body || {};
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    // Return graceful notice allowing client to use grounded local RAG engine
    return res.status(200).json({
      reply: null,
      message: 'No server-side AI API key configured in environment. Using factual local portfolio knowledge base.'
    });
  }

  try {
    // If Gemini key is set:
    if (process.env.GEMINI_API_KEY) {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are the official portfolio AI for Yogesh Raj, a B.Tech CSE (AI & ML) student at Parul University (2024-2028, CGPA 6.62). Key skills: Java (primary DSA language with 85 LeetCode problems solved), Python, ML, HTML/CSS/JS, MySQL. Projects: AI Resume Analyzer, Student Productivity Manager, WeatherNow. Open to SDE & internship roles. Answer this query concisely, professionally, and truthfully: "${message}"`
            }]
          }]
        })
      });
      const data = await response.json();
      const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
      return res.status(200).json({ reply: answer || null });
    }

    return res.status(200).json({ reply: null });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
