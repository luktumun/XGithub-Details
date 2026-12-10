import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("Please enter a GitHub username.");
  const [profile, setProfile] = useState(null);

  async function handleSearch(event) {
    event.preventDefault();
    const query = username.trim();

    if (!query) {
      setStatus("idle");
      setProfile(null);
      setMessage("Please enter a GitHub username.");
      return;
    }

    setStatus("loading");
    setProfile(null);
    setMessage("Loading user details...");

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(query)}`
      );
      if (!response.ok) throw new Error("User not found");

      const data = await response.json();
      setProfile(data);
      setStatus("success");
      setMessage("");
    } catch {
      setStatus("error");
      setMessage("GitHub user not found.");
    }
  }

  return (
    <main className="page">
      <section className="finder-card" aria-labelledby="finder-title">
        <header className="header">
          <h1 id="finder-title">GitHub User Finder</h1>
          <p>Search a GitHub username to see profile details.</p>
        </header>

        <form className="search-row" onSubmit={handleSearch}>
          <input
            name="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="e.g. torvalds, gaearon, octocat"
            aria-label="GitHub username"
          />
          <button type="submit" disabled={status === "loading"}>
            Search
          </button>
        </form>

        {status !== "success" && (
          <div className={`message ${status}`} role="status">
            {message}
          </div>
        )}

        {profile && (
          <article className="profile">
            <img src={profile.avatar_url} alt={`${profile.login} avatar`} />
            <div className="profile-details">
              <a href={profile.html_url} target="_blank" rel="noreferrer">
                {profile.name || profile.login}
              </a>
              <span>@{profile.login}</span>
              {profile.bio && <p>{profile.bio}</p>}
              {profile.location && <span>{profile.location}</span>}
              <div className="stats">
                <span><strong>{profile.public_repos}</strong> repositories</span>
                <span><strong>{profile.followers}</strong> followers</span>
                <span><strong>{profile.following}</strong> following</span>
              </div>
            </div>
          </article>
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
