import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./style.css";
import Github from "./Github";
const page = document.body.dataset.page;
const img = (n) => `./images/${n}.jpg`;
const nav = [
  ["index", "Accueil"],
  ["services", "Services"],
  ["realisations", "Réalisations"],
  ["blog", "Blog"],
  ["contact", "Me contacter"],
];
const projects = [
  [
    "Fresh food",
    "Réalisation d’un site avec commande en ligne.",
    "PHP et MySQL",
    "Catalogue de produits frais, panier et parcours de commande.",
  ],
  [
    "Restaurant Akira",
    "Réalisation d’un site vitrine.",
    "WordPress",
    "Présentation du restaurant, de sa carte et de ses horaires.",
  ],
  [
    "Espace bien-être",
    "Réalisation d’un site vitrine pour un praticien de bien-être.",
    "HTML/CSS",
    "Présentation des prestations et accès aux coordonnées.",
  ],
];
const posts = [
  [
    "Coder son site en HTML/CSS",
    "22 août 2022",
    "Structurer une page avec HTML et soigner sa présentation avec CSS.",
    "Utilisez des balises sémantiques, une feuille de style externe et des règles simples pour créer un site accessible.",
  ],
  [
    "Vendre ses produits sur le web",
    "20 août 2022",
    "Les bases pour construire une boutique en ligne efficace.",
    "Un catalogue clair, des photos utiles et un parcours de commande simple facilitent les achats.",
  ],
  [
    "Se positionner sur Google",
    "1 août 2022",
    "Découvrez les fondamentaux du référencement naturel.",
    "Des titres descriptifs, des liens internes et un contenu pertinent facilitent la découverte des pages.",
  ],
  [
    "Coder en responsive design",
    "31 juillet 2022",
    "Adapter son interface aux différents écrans.",
    "Les grilles flexibles, les media queries et les images fluides permettent une lecture confortable.",
  ],
  [
    "Techniques de référencement",
    "30 juillet 2022",
    "Améliorer la visibilité de ses pages web.",
    "Optimisez les performances, les descriptions et la structure des contenus.",
  ],
  [
    "Apprendre à coder",
    "12 juillet 2022",
    "Choisir les outils et les langages pour débuter.",
    "Commencez par HTML et CSS, puis pratiquez JavaScript avec de petits projets.",
  ],
];
function Icon({ name, brand = false }) {
  return (
    <i
      className={`${brand ? "fa-brands" : "fa-solid"} fa-${name}`}
      aria-hidden="true"
    />
  );
}
function Header() {
  return (
    <header className="bg-dark">
      <nav
        className="navbar navbar-expand-lg navbar-dark container py-3"
        aria-label="Navigation principale"
      >
        <a className="navbar-brand" href="./index.html">
          JOHN DOE
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navigation"
          aria-controls="navigation"
          aria-expanded="false"
          aria-label="Ouvrir le menu"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navigation">
          <ul className="navbar-nav ms-auto gap-lg-3">
            {nav.map(([id, label]) => (
              <li className="nav-item" key={id}>
                <a
                  className={`nav-link ${page === id ? "active" : ""}`}
                  aria-current={page === id ? "page" : undefined}
                  href={`./${id}.html`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
function Links({ items }) {
  return (
    <ul className="list-unstyled mb-0">
      {items.map(([href, label]) => (
        <li key={href}>
          <a href={href}>
            <Icon name="angle-right" /> {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-3">
            <h2>John Doe</h2>
            <address>
              40 Rue Laure Diebold
              <br />
              69009 Lyon, France
              <br />
              Téléphone : <a href="tel:+33620304050">06 20 30 40 50</a>
            </address>
            <div className="socials">
              {[
                ["github", "https://github.com/github-john-doe"],
                ["twitter", "https://twitter.com/"],
                ["linkedin", "https://www.linkedin.com/"],
              ].map(([n, url]) => (
                <a
                  key={n}
                  href={url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label={n}
                >
                  <Icon name={n} brand />
                </a>
              ))}
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-3">
            <h2>Liens utiles</h2>
            <Links
              items={[
                ["./index.html", "Accueil"],
                ["./index.html#about", "À propos"],
                ["./services.html", "Services"],
                ["./contact.html", "Me contacter"],
                ["./mentions-legales.html", "Mentions légales"],
                ["./github.html", "Profil GitHub"],
              ]}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-3">
            <h2>Mes dernières réalisations</h2>
            <Links
              items={projects.map((p, i) => [
                `./realisations.html#project-${i}`,
                p[0],
              ])}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-3">
            <h2>Mes derniers articles</h2>
            <Links
              items={posts
                .slice(0, 3)
                .map((p, i) => [`./blog.html#post-${i}`, p[0]])}
            />
          </div>
        </div>
      </div>
      <div className="bg-dark text-white text-center py-3">
        © Designed by John Doe
      </div>
      <button
        id="back-top"
        className="btn btn-dark"
        hidden
        aria-label="Retour en haut"
      >
        <Icon name="arrow-up" />
      </button>
    </footer>
  );
}
function Heading({ title, subtitle }) {
  return (
    <div className="page-heading text-center">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
      <div className="blue-line" />
    </div>
  );
}
function Banner() {
  return <div className="banner" aria-hidden="true" />;
}
function Home() {
  return (
    <main>
      <section className="hero text-center text-white">
        <div className="container">
          <h1>Bonjour, je suis John Doe</h1>
          <h2>Développeur web full stack</h2>
          <a className="btn btn-primary mt-3" href="#about">
            En savoir plus
          </a>
        </div>
      </section>
      <section id="about" className="container py-5">
        <div className="about-panel bg-white shadow rounded p-4 p-md-5">
          <div className="row g-4">
            <div className="col-md-6">
              <h2 className="underlined">À propos</h2>
              <p>
                Passionné par l’informatique et les nouvelles technologies, j’ai
                suivi une formation d’
                <strong>intégrateur-développeur web</strong> au CEF. Au cours de
                cette formation, j’ai pu acquérir des bases solides pour
                travailler dans le domaine du <strong>développement web</strong>
                .
              </p>
              <p>
                Basé à Lyon, je suis en recherche d’une alternance au sein d’une
                agence digitale pour consolider ma formation de{" "}
                <strong>développeur web full stack</strong>.
              </p>
              <p>
                J’accorde une attention particulière à la qualité du code que
                j’écris et je respecte les bonnes pratiques du web.
              </p>
            </div>
            <div className="col-md-6">
              <img
                className="img-fluid rounded w-100"
                src={img("portrait")}
                alt="John Doe travaillant sur son ordinateur"
              />
              <h3 className="mt-2">Mes compétences</h3>
              {[
                ["HTML5", 90, "danger"],
                ["CSS3", 80, "info"],
                ["JAVASCRIPT", 70, "warning"],
                ["PHP", 60, "success"],
                ["REACT", 50, "primary"],
              ].map(([n, v, c]) => (
                <div className="mb-3" key={n}>
                  <p className="mb-2">
                    {n} {v}%
                  </p>
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label={n}
                    aria-valuenow={v}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div className={`progress-bar bg-${c} skill-${v}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
function Services() {
  return (
    <main>
      <Banner />
      <section className="container py-5">
        <Heading
          title="Mon offre de services"
          subtitle="Voici les prestations sur lesquelles je peux intervenir."
        />
        <div className="row g-4 service-grid">
          {[
            [
              "desktop",
              "UX DESIGN",
              <>
                L’<strong>UX Design</strong> est une méthode de conception
                centrée sur l’utilisateur. Son but est d’offrir une expérience
                de navigation optimale à l’internaute.
              </>,
            ],
            [
              "file-code",
              "DÉVELOPPEMENT WEB",
              <>
                Le <strong>développement de sites web</strong> repose sur
                l’utilisation des langages HTML, CSS, JavaScript et PHP.
              </>,
            ],
            [
              "magnifying-glass-dollar",
              "RÉFÉRENCEMENT",
              <>
                Le <strong>référencement naturel d’un site</strong>, aussi
                appelé SEO, consiste à mettre des techniques en œuvre pour{" "}
                <em>améliorer sa position</em> dans les résultats des moteurs de
                recherche.
              </>,
            ],
          ].map(([icon, title, body]) => (
            <article className="col-md-4" key={title}>
              <div className="service bg-white rounded-4 shadow-sm text-center h-100">
                <Icon name={icon} />
                <h2>{title}</h2>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
function Cards({ blog = false }) {
  const data = blog ? posts : projects;
  return (
    <main>
      <Banner />
      <section className="container py-5">
        <Heading
          title={blog ? "Blog" : "Portfolio"}
          subtitle={
            blog
              ? "Retrouvez ici quelques articles sur le développement web."
              : "Voici quelques-unes de mes réalisations."
          }
        />
        <div className="row g-4">
          {data.map((p, i) => (
            <div className="col-md-6 col-lg-4" key={p[0]}>
              <article
                className={`card ${blog ? "" : "text-center"}`}
                id={`${blog ? "post" : "project"}-${i}`}
              >
                <img
                  className="card-img-top"
                  src={img(`${blog ? "blog" : "project"}${i}`)}
                  alt={p[0]}
                  loading="lazy"
                />
                <div className="card-body">
                  <h2 className="card-title">{p[0]}</h2>
                  <p>{blog ? p[2] : p[1]}</p>
                  <button
                    className={`btn ${blog ? "btn-primary" : "btn-outline-primary"}`}
                    data-bs-toggle="collapse"
                    data-bs-target={`#detail-${i}`}
                    aria-controls={`detail-${i}`}
                    aria-expanded="false"
                  >
                    {blog ? "Lire la suite" : "Voir"}
                  </button>
                  <div className="collapse mt-3" id={`detail-${i}`}>
                    <p>{p[3]}</p>
                  </div>
                </div>
                <div className="card-footer">
                  {blog ? `Publié le ${p[1]}` : `Site réalisé avec ${p[2]}`}
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
function Contact() {
  const [status, setStatus] = useState(false);
  return (
    <main className="contact-bg py-4 py-md-5">
      <section className="container bg-white rounded shadow p-4 p-md-5">
        <Heading
          title="Me contacter"
          subtitle="Pour me contacter en vue d’un entretien ou d’une future collaboration, merci de remplir le formulaire de contact."
        />
        <div className="row g-4">
          <div className="col-md-6">
            <h2 className="underlined">Formulaire de contact</h2>
            <form
              onChange={() => setStatus(false)}
              onSubmit={(e) => {
                e.preventDefault();
                setStatus(true);
              }}
            >
              {[
                ["name", "Votre nom", "text"],
                ["email", "Votre adresse email", "email"],
                ["phone", "Votre numéro de téléphone", "tel"],
                ["subject", "Sujet", "text"],
              ].map(([n, l, t]) => (
                <div className="mb-3" key={n}>
                  <label className="visually-hidden" htmlFor={n}>
                    {l}
                  </label>
                  <input
                    id={n}
                    name={n}
                    type={t}
                    autoComplete={
                      n === "phone" ? "tel" : n === "subject" ? "off" : n
                    }
                    className="form-control"
                    placeholder={l}
                    required
                  />
                </div>
              ))}
              <label className="visually-hidden" htmlFor="message">
                Votre message
              </label>
              <textarea
                className="form-control mb-3"
                id="message"
                name="message"
                rows="6"
                placeholder="Votre message"
                required
              />
              <div className="text-center">
                <button className="btn btn-primary btn-lg" type="submit">
                  Envoyer
                </button>
              </div>
              {status && (
                <p className="alert alert-info mt-3" role="status">
                  Formulaire validé. Ce site de démonstration ne transmet pas de
                  message.
                </p>
              )}
            </form>
          </div>
          <div className="col-md-6">
            <h2 className="underlined">Mes coordonnées</h2>
            <address>
              <Icon name="location-dot" /> 40 Rue Laure Diebold, 69009 Lyon,
              France
              <br />
              <Icon name="mobile-screen" />{" "}
              <a href="tel:+33620304050">06 20 30 40 50</a>
            </address>
            <iframe
              className="map"
              title="Carte de Lyon, rue Laure Diebold"
              src="https://maps.google.com/maps?q=40%20Rue%20Laure%20Diebold%2069009%20Lyon%20France&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
function Legal() {
  const items = [
    [
      "Éditeur du site",
      <>
        <h2>John Doe</h2>
        <address>
          40 Rue Laure Diebold
          <br />
          69009 Lyon, France
          <br />
          <a href="tel:+33620304050">06 20 30 40 50</a>
          <br />
          Adresse électronique fictive : john.doe@example.com
        </address>
      </>,
    ],
    [
      "Hébergeur",
      <>
        <h2>GitHub Pages</h2>
        <p>Service d’hébergement GitHub, Inc.</p>
        <a href="https://pages.github.com/">pages.github.com</a>
      </>,
    ],
    [
      "Crédits",
      <>
        <h2>Crédits</h2>
        <p>
          Site pédagogique développé pour le CEF. Illustrations extraites des
          maquettes fournies, dont les images sont indiquées comme issues de{" "}
          <a href="https://pixabay.com/">Pixabay</a>. Favicon recréé.
        </p>
      </>,
    ],
  ];
  return (
    <main className="container py-4">
      <Heading title="Mentions légales" />
      <div className="accordion" id="legal">
        {items.map(([t, b], i) => (
          <div className="accordion-item" key={t}>
            <h2 className="accordion-header">
              <button
                className={`accordion-button ${i ? "collapsed" : ""}`}
                data-bs-toggle="collapse"
                data-bs-target={`#legal-${i}`}
                aria-expanded={!i}
                aria-controls={`legal-${i}`}
              >
                {t}
              </button>
            </h2>
            <div
              id={`legal-${i}`}
              className={`accordion-collapse collapse ${i ? "" : "show"}`}
              data-bs-parent="#legal"
            >
              <div className="accordion-body">{b}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
function App() {
  const content = {
    index: <Home />,
    services: <Services />,
    realisations: <Cards />,
    blog: <Cards blog />,
    contact: <Contact />,
    "mentions-legales": <Legal />,
    github: <Github />,
  };
  return (
    <>
      <Header />
      {content[page] || <Home />}
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
// JavaScript natif : affichage du bouton uniquement après défilement.
window.addEventListener(
  "scroll",
  () => {
    const b = document.getElementById("back-top");
    if (b) b.hidden = window.scrollY < 150;
  },
  { passive: true },
);
document.addEventListener("click", (e) => {
  if (e.target.closest("#back-top"))
    window.scrollTo({ top: 0, behavior: "smooth" });
});
window.addEventListener("load", () => {
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView();
  }
});
