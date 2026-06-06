const db = require("../config/db");
const { getGitHubProfile } = require("../services/githubService");

const analyzeProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const profile = await getGitHubProfile(username);

    const sql = `
      INSERT INTO github_profiles
      (username, name, public_repos, followers, following, profile_url, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      profile.login,
      profile.name,
      profile.public_repos,
      profile.followers,
      profile.following,
      profile.html_url,
      new Date(profile.created_at)
        .toISOString()
        .slice(0, 19)
        .replace("T", " "),
    ];

    db.query(sql, values, (err) => {
      if (err) {
        // Duplicate username
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({
            message: "Profile already analyzed",
          });
        }

        return res.status(500).json({
          message: err.message,
        });
      }

      res.status(201).json({
        message: "Profile analyzed and stored",
        data: profile,
      });
    });
  } catch (error) {
    // GitHub username not found
    if (error.response && error.response.status === 404) {
      return res.status(404).json({
        message: "GitHub user not found",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllProfiles = (req, res) => {
  const sql = "SELECT * FROM github_profiles";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.status(200).json(results);
  });
};

const getProfileByUsername = (req, res) => {
  const { username } = req.params;

  const sql = "SELECT * FROM github_profiles WHERE username = ?";

  db.query(sql, [username], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Profile not found",
      });
    }

    res.status(200).json(results[0]);
  });
};

module.exports = {
  analyzeProfile,
  getAllProfiles,
  getProfileByUsername,
};