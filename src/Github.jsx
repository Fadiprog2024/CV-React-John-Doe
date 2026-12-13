import React, { useEffect, useState } from "react";
import Profile from "./Profile";
export default function Github() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setError("");
    fetch("https://api.github.com/users/github-john-doe", {
      signal: controller.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error(`Erreur GitHub (${r.status})`);
        return r.json();
      })
      .then(setUser)
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      });
    return () => controller.abort();
  }, [attempt]);
  return (
    <main className="container py-4 text-center">
      <h1>Github user</h1>
      {error ? (
        <div role="alert">
          Impossible de charger le profil GitHub. Veuillez réessayer.{" "}
          <button
            className="btn btn-primary"
            onClick={() => setAttempt((a) => a + 1)}
          >
            Réessayer
          </button>
        </div>
      ) : user ? (
        <Profile user={user} />
      ) : (
        <p role="status">Chargement du profil…</p>
      )}
    </main>
  );
}
