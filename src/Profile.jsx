import React from "react";
export default function Profile({ user }) {
  return (
    <section className="text-center github-profile">
      <h2>{user.name || user.login}</h2>
      <img
        src={user.avatar_url}
        alt={`Avatar de ${user.login}`}
        width="250"
        height="250"
      />
      <p>{user.bio || "Biographie non renseignée"}</p>
      <p>Abonnés : {user.followers}</p>
      <p>Abonnements : {user.following}</p>
      <p>Créé le : {new Date(user.created_at).toLocaleDateString("fr-FR")}</p>
      <p>Modifié le : {new Date(user.updated_at).toLocaleDateString("fr-FR")}</p>
      <p>
        URL repositories :{" "}
        <a href={user.repos_url} target="_blank" rel="noopener noreferrer">
          {user.repos_url}
        </a>
      </p>
    </section>
  );
}
