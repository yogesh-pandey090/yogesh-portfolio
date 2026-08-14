/**
 * Interactive Developer Terminal & Code Snapshot Module
 * CLI Emulator: yr-cli v2.6.0
 */

import { PORTFOLIO_DATA } from '../config.js';

export function initHeroTerminal() {
  const terminalBody = document.getElementById('terminal-body');
  const terminalInput = document.getElementById('terminal-input');
  const tabCli = document.getElementById('tab-term-cli');
  const tabCode = document.getElementById('tab-term-code');
  const viewCli = document.getElementById('terminal-cli-view');
  const viewCode = document.getElementById('terminal-code-view');

  if (!terminalBody || !terminalInput) return;

  // Tab switching
  tabCli?.addEventListener('click', () => {
    tabCli.classList.add('active');
    tabCode?.classList.remove('active');
    viewCli?.style.setProperty('display', 'block');
    viewCode?.classList.remove('active');
    terminalInput.focus();
  });

  tabCode?.addEventListener('click', () => {
    tabCode.classList.add('active');
    tabCli?.classList.remove('active');
    viewCli?.style.setProperty('display', 'none');
    viewCode?.classList.add('active');
  });

  // Focus input when clicking anywhere inside terminal body
  terminalBody.addEventListener('click', () => {
    terminalInput.focus();
  });

  // Handle Command Submission
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.value.trim();
      processCommand(command, terminalBody);
      terminalInput.value = '';
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }
  });
}

function processCommand(cmd, container) {
  const cleanCmd = cmd.toLowerCase();

  // Print command line
  const cmdEcho = document.createElement('div');
  cmdEcho.className = 'term-prompt-line';
  cmdEcho.innerHTML = `
    <span class="term-user">yogesh@workstation</span>:<span class="term-path">~</span><span class="term-symbol">$</span>
    <span style="color: #ffffff;">${escapeHtml(cmd)}</span>
  `;
  container.insertBefore(cmdEcho, container.querySelector('.term-prompt-line:last-child'));

  let outputText = '';

  switch (cleanCmd) {
    case '':
      return;

    case 'help':
      outputText = `Available commands:
  • about      - Display profile and engineering summary
  • skills     - Show core technical languages and stacks
  • projects   - List featured software projects
  • stats      - Show LeetCode & GitHub real-time metrics
  • education  - View Parul University academic timeline
  • contact    - Display verified communication channels
  • cat resume - Open verified resume PDF
  • clear      - Clear terminal screen
  • ai         - Open Ask Yogesh AI Assistant`;
      break;

    case 'about':
      outputText = `Yogesh Raj (B.Tech CSE - AI & ML)
University: Parul University, Gujarat (Graduation: 2028)
Focus: Java DSA Mastery, AI/ML Applications & Full-Stack Systems
Status: Open to SDE & Engineering Intern Roles`;
      break;

    case 'skills':
      outputText = `Core Languages: Java (Primary DSA), Python, JavaScript, C, SQL
AI/ML: Python, NumPy, Pandas, Scikit-learn, ATS Parser
Web Tech: HTML5, CSS3, JavaScript, Flask, REST APIs
Databases & Tools: MySQL, Git, GitHub, VS Code`;
      break;

    case 'projects':
      outputText = `1. AI Resume Analyzer      [Python, ML, ATS Algorithm]
2. Student Productivity    [Python, MySQL, REST API]
3. WeatherNow Forecast Hub [Flask, Weather API, JS]
4. The Cozy Corner         [Responsive UI/UX, JS]
Type 'open projects' to scroll to the projects showcase.`;
      break;

    case 'open projects':
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      outputText = `Navigating to #projects...`;
      break;

    case 'stats':
      outputText = `[Live Verified Proof of Work]
• LeetCode: 85 Solved (68 Easy, 17 Medium) | 84 in Java
• GitHub: 22 Repositories | Active commits
• HackerRank: Java Proficiency Badge (yp673179)`;
      break;

    case 'education':
      outputText = `Parul University, Vadodara (2024 - 2028)
Degree: B.Tech Computer Science Engineering (AI & ML)
Current: 5th Semester | CGPA: 6.62`;
      break;

    case 'contact':
      outputText = `Email:    yp673179@gmail.com
Phone:    +91 8521546259
LinkedIn: linkedin.com/in/yogesh090
GitHub:   github.com/yogesh-pandey090`;
      break;

    case 'cat resume':
    case 'cat resume.pdf':
      window.open(PORTFOLIO_DATA.personal.resumePdf, '_blank');
      outputText = `Opening verified resume (${PORTFOLIO_DATA.personal.resumePdf})...`;
      break;

    case 'clear':
      // Remove all previous echoes and outputs except the input prompt line
      const allLines = container.querySelectorAll('.term-prompt-line:not(:last-child), .term-output');
      allLines.forEach(l => l.remove());
      return;

    case 'ai':
      document.getElementById('ai-chat-window')?.classList.add('active');
      outputText = `Launching Ask Yogesh AI Assistant...`;
      break;

    case 'sudo':
      outputText = `Permission denied: Yogesh has root access on this workstation.`;
      break;

    case 'date':
      outputText = new Date().toUTCString();
      break;

    default:
      outputText = `command not found: ${escapeHtml(cmd)}. Type 'help' for available commands.`;
  }

  const outDiv = document.createElement('div');
  outDiv.className = 'term-output';
  outDiv.textContent = outputText;
  container.insertBefore(outDiv, container.querySelector('.term-prompt-line:last-child'));
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
