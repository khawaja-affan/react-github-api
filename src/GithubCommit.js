import React, { useState, useEffect } from "react";

export default function GithubCommit() {
  const [commits, setCommits] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCommits() {
      setLoading(true);
      try {
        const response = await fetch(
          "https://api.github.com/repos/khawaja-affan/react-github-api/commits",
          {
            method: "GET",
            headers: {
              Accept: "application/vnd.github.v3+json"
            }
          }
        );
        const data = await response.json();
        setCommits(data);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    }

    fetchCommits();
  }, []);

  if (isLoading) return <p>Loading commits...</p>;

  return (
    <div>
      <h1>GitHub Commits</h1>
      {commits.map((c, index) => (
        <div key={index}>
          <p><b>Author:</b> {c.commit.author.name}</p>
          <p><b>Message:</b> {c.commit.message}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
