/**
 * Ask Yogesh AI Assistant Module
 * Intelligent portfolio assistant with verified factual grounding and serverless API proxy support
 */

import { PORTFOLIO_DATA } from '../config.js';

export function initAiAssistant() {
  const launcherBtn = document.getElementById('ai-launcher-btn');
  const chatWindow = document.getElementById('ai-chat-window');
  const closeBtn = document.getElementById('ai-close-btn');
  const sendBtn = document.getElementById('ai-send-btn');
  const inputField = document.getElementById('ai-input-field');
  const messagesContainer = document.getElementById('ai-chat-messages');
  const promptPills = document.querySelectorAll('.prompt-pill');

  if (!launcherBtn || !chatWindow) return;

  // Toggle Chat
  launcherBtn.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active')) {
      inputField?.focus();
    }
  });

  closeBtn?.addEventListener('click', () => {
    chatWindow.classList.remove('active');
  });

  // Suggested prompt pills click
  promptPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const query = pill.textContent.trim();
      handleUserMessage(query, messagesContainer);
    });
  });

  // Send message on Enter or Click
  function submitInput() {
    const text = inputField.value.trim();
    if (!text) return;
    inputField.value = '';
    handleUserMessage(text, messagesContainer);
  }

  sendBtn?.addEventListener('click', submitInput);
  inputField?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitInput();
  });
}

async function handleUserMessage(userText, container) {
  // Append user bubble
  appendBubble(userText, 'user', container);

  // Append temporary typing indicator
  const typingIndicator = document.createElement('div');
  typingIndicator.className = 'chat-bubble bot';
  typingIndicator.innerHTML = '<span style="color: var(--accent-amber);">Ask Yogesh AI</span> is thinking...';
  container.appendChild(typingIndicator);
  container.scrollTop = container.scrollHeight;

  // Generate response from serverless endpoint or factual local reasoning engine
  const responseText = await queryAssistant(userText);

  // Remove typing indicator and append bot response
  typingIndicator.remove();
  appendBubble(responseText, 'bot', container);
}

function appendBubble(text, role, container) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role}`;
  bubble.innerHTML = formatMarkdownText(text);
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

async function queryAssistant(query) {
  // Check if serverless chat API exists
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: query }),
      signal: AbortSignal.timeout(3000)
    });
    if (res.ok) {
      const data = await res.json();
      if (data.reply) return data.reply;
    }
  } catch (e) {
    // Fall back to verified contextual knowledge base
  }

  return generateFactualResponse(query);
}

function generateFactualResponse(query) {
  const q = query.toLowerCase();

  if (q.includes('about') || q.includes('who are you') || q.includes('who is yogesh') || q.includes('tell me about yogesh')) {
    return `**Yogesh Raj** is a Computer Science Engineering student specializing in **AI & ML** at **Parul University** (2024–2028, 5th Semester, CGPA 6.62). He specializes in **Java Data Structures & Algorithms**, AI/ML development with Python, and full-stack web applications.`;
  }

  if (q.includes('project') || q.includes('what has he built') || q.includes('work')) {
    return `Yogesh has engineered several key projects:\n1. **AI Resume Analyzer** (Python, ML, ATS scoring)\n2. **Student Productivity Manager** (Python, MySQL, REST APIs)\n3. **WeatherNow Forecast Hub** (Flask, Weather APIs)\n4. **The Cozy Corner** (Modern responsive cafe platform)\n\nYou can explore deep-dive case studies in the **#projects** section!`;
  }

  if (q.includes('resume analyzer') || q.includes('ats')) {
    return `The **AI Resume Analyzer** is an ML-powered application that parses resumes for ATS compatibility, analyzes keyword alignment, highlights skill gaps, and recommends matching job roles using Python NLP algorithms.`;
  }

  if (q.includes('language') || q.includes('strongest') || q.includes('java') || q.includes('python')) {
    return `Yogesh's strongest language for problem-solving is **Java**, with over **84 LeetCode problems solved in Java**. He also uses **Python** for AI/ML projects and automation, and **JavaScript (ES6+)** for modern web development.`;
  }

  if (q.includes('dsa') || q.includes('leetcode') || q.includes('problem solving') || q.includes('coding')) {
    return `Yogesh actively practices DSA on **LeetCode (Yogesh_090)** with **85 problems solved** (68 Easy, 17 Medium; 84 in Java). He has verified proficiency in Linked Lists, Trees, Two-Pointers, Binary Search, and OOP design.`;
  }

  if (q.includes('internship') || q.includes('hire') || q.includes('job') || q.includes('opportunity') || q.includes('available')) {
    return `**Yes!** Yogesh is actively open to **Software Engineering and SDE Internship opportunities** (Graduation: 2028). You can reach out directly at **yp673179@gmail.com** or phone **+91 8521546259**.`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach')) {
    return `You can reach Yogesh through:\n• **Email:** yp673179@gmail.com\n• **Phone:** +91 8521546259\n• **LinkedIn:** linkedin.com/in/yogesh090\n• **GitHub:** github.com/yogesh-pandey090\n• **LeetCode:** leetcode.com/u/Yogesh_090`;
  }

  if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('cgpa')) {
    return `Yogesh is pursuing his **B.Tech in Computer Science Engineering (AI & ML)** at **Parul University** (Vadodara, Gujarat), currently in his 5th semester with a **CGPA of 6.62**. Prior to university, he scored 64.4% in Class XII and 65.8% in Class X.`;
  }

  if (q.includes('hackathon') || q.includes('deloitte') || q.includes('achievement') || q.includes('certificate')) {
    return `Key achievements include:\n• **Vadodara Hackathon 6.0**: Participated with Parul Innovation & Entrepreneurship Research Centre.\n• **Deloitte Data Analytics Simulation**: Completed the Forage Virtual Experience Program in enterprise data analytics.\n• **HackerRank**: Earned the verified Java Language Proficiency badge.`;
  }

  return `I am Yogesh's AI portfolio assistant. I can provide verified details on his **Software Engineering projects**, **Java DSA problem solving**, **AI/ML applications**, **education at Parul University**, or **contact info for internships**. What would you like to know?`;
}

function formatMarkdownText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}
