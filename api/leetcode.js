/**
 * Serverless LeetCode GraphQL Proxy (/api/leetcode)
 */

export default async function handler(req, res) {
  const username = req.query.username || 'Yogesh_090';

  const query = JSON.stringify({
    query: `query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username
        languageProblemCount {
          languageName
          problemsSolved
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
        }
        profile {
          ranking
          reputation
          starRating
        }
      }
      recentAcSubmissionList(username: $username, limit: 10) {
        id
        title
        titleSlug
        timestamp
      }
    }`,
    variables: { username }
  });

  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      },
      body: query
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
