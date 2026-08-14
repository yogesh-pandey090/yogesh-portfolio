/**
 * GitHub Live API Integration Module
 * Fetches real user profile, repositories, and activity for `yogesh-pandey090`
 * Implements localStorage caching with Stale-While-Revalidate (SWR) pattern
 */

const GITHUB_USERNAME = 'yogesh-pandey090';
const CACHE_KEY_USER = 'yr_gh_user_v2';
const CACHE_KEY_REPOS = 'yr_gh_repos_v2';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes TTL

export async function fetchGitHubData(forceRefresh = false) {
  const cachedUser = getCached(CACHE_KEY_USER);
  const cachedRepos = getCached(CACHE_KEY_REPOS);

  if (!forceRefresh && cachedUser && cachedRepos) {
    // Return cached immediately, refresh in background
    refreshGitHubInBackground();
    return {
      user: cachedUser.data,
      repos: cachedRepos.data,
      fromCache: true,
      lastUpdated: new Date(cachedUser.timestamp)
    };
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`)
    ]);

    if (!userRes.ok) throw new Error(`GitHub User API returned status ${userRes.status}`);
    const userData = await userRes.json();

    let reposData = [];
    if (reposRes.ok) {
      reposData = await reposRes.json();
    }

    setCached(CACHE_KEY_USER, userData);
    setCached(CACHE_KEY_REPOS, reposData);

    return {
      user: userData,
      repos: reposData,
      fromCache: false,
      lastUpdated: new Date()
    };
  } catch (error) {
    console.warn('[GitHub API] Live fetch error, falling back to cached/verified baseline:', error.message);
    if (cachedUser) {
      return {
        user: cachedUser.data,
        repos: cachedRepos ? cachedRepos.data : [],
        fromCache: true,
        isFallback: true,
        lastUpdated: new Date(cachedUser.timestamp)
      };
    }
    // Truthful verified baseline from repository
    return {
      user: {
        login: GITHUB_USERNAME,
        name: "Yogesh Raj",
        bio: "Aspiring Software Engineer",
        public_repos: 22,
        followers: 1,
        following: 0,
        avatar_url: "https://avatars.githubusercontent.com/u/199136903?v=4"
      },
      repos: [
        { name: "ai-resume-analyzer", description: "AI-powered Resume Analyzer evaluating resumes for ATS compatibility", language: "Python", stargazers_count: 0, html_url: "https://github.com/yogesh-pandey090/ai-resume-analyzer" },
        { name: "student-productivity-manager", description: "Web-based Student Productivity Manager with MySQL persistence", language: "Python", stargazers_count: 0, html_url: "https://github.com/yogesh-pandey090/student-productivity-manager" },
        { name: "The-Cozy-Corner", description: "Modern coffee shop platform with responsive UI", language: "HTML", stargazers_count: 0, html_url: "https://github.com/yogesh-pandey090/The-Cozy-Corner" },
        { name: "weather-project", description: "Weather application with Flask backend and weather APIs", language: "Python", stargazers_count: 0, html_url: "https://github.com/yogesh-pandey090/weather-project" }
      ],
      fromCache: false,
      isFallback: true,
      lastUpdated: new Date()
    };
  }
}

async function refreshGitHubInBackground() {
  try {
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
    if (userRes.ok) {
      const data = await userRes.json();
      setCached(CACHE_KEY_USER, data);
    }
  } catch (e) {
    // Silent background refresh failure
  }
}

function getCached(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
      return parsed;
    }
    return null;
  } catch (e) {
    return null;
  }
}

function setCached(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({
      data,
      timestamp: Date.now()
    }));
  } catch (e) {
    // Storage quota exceeded or disabled
  }
}
