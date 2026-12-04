const page = document.getElementById("page");

function lireReussites() {
  const texte = localStorage.getItem("reussites");
  if (texte) {
    return JSON.parse(texte);
  }
  return {};
}

function noterReussite(cle, bon) {
  const reussites = lireReussites();
  reussites[cle] = bon;
  localStorage.setItem("reussites", JSON.stringify(reussites));
}

function compterReussites(section, total) {
  const reussites = lireReussites();
  let nombre = 0;
  for (let i = 0; i < total; i++) {
    if (reussites[section + "-" + i]) {
      nombre++;
    }
  }
  return nombre;
}

function melanger(liste) {
  const copie = liste.slice();
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copie[i];
    copie[i] = copie[j];
    copie[j] = temp;
  }
  return copie;
}

function afficher(html) {
  page.innerHTML = html;
  window.scrollTo(0, 0);
}

function accueil() {
  const scoreSituations = compterReussites("situations", situations.length);
  const scoreQuiDit = compterReussites("quidit", quiDit.length);
  const scoreEcriture = compterReussites("ecriture", ecriture.length);

  afficher(`
    <div class="accueil-haut">
      <h1>Salut Léonie 👋</h1>
      <p>Par où tu veux commencer ? Si tu ne sais pas, fais les sections dans l'ordre.</p>
    </div>

    <a class="tuile v1" href="#fiches">
      <div class="icone">📚</div>
      <b>Les fiches</b>
      <span>Comprendre Épicure, les stoïciens et la méthode</span>
    </a>
    <a class="tuile v2" href="#situations/0">
      <div class="icone">🎭</div>
      <span class="score">${scoreSituations}/${situations.length}</span>
      <b>Mises en situation</b>
      <span>Que dirait Épicure ? Que dirait Épictète ?</span>
    </a>
    <a class="tuile v3" href="#quidit/0">
      <div class="icone">⚖️</div>
      <span class="score">${scoreQuiDit}/${quiDit.length}</span>
      <b>Qui dit quoi ?</b>
      <span>Épicure, les stoïciens ou les deux</span>
    </a>
    <a class="tuile v4" href="#idees">
      <div class="icone">💡</div>
      <b>Banque d'idées</b>
      <span>Quoi mettre dans ta dissert, sujet par sujet</span>
    </a>
    <a class="tuile v5" href="#sujets">
      <div class="icone">✍️</div>
      <b>Bâtir sa dissertation</b>
      <span>Construire les paragraphes étape par étape</span>
    </a>
    <a class="tuile v6" href="#ecriture/0">
      <div class="icone">🖊️</div>
      <span class="score">${scoreEcriture}/${ecriture.length}</span>
      <b>Bien écrire</b>
      <span>Clarté, liens, citations, exemples</span>
    </a>
  `);
}

function listeFiches() {
  let html = `<a class="retour" href="#">← Accueil</a><h1>📚 Les fiches</h1>`;
  for (let i = 0; i < fiches.length; i++) {
    html += `
      <a class="tuile simple" href="#fiche/${i}">
        <b>${fiches[i].titre}</b>
        <span>${fiches[i].resume}</span>
      </a>`;
  }
  afficher(html);
}

function fiche(numero) {
  const laFiche = fiches[numero];
  let html = `<a class="retour" href="#fiches">← Les fiches</a><h1>${laFiche.titre}</h1>`;
  for (const section of laFiche.sections) {
    html += `<h2>${section.titre}</h2><div class="carte">${section.html}</div>`;
  }
  if (numero + 1 < fiches.length) {
    html += `<a class="bouton" href="#fiche/${numero + 1}">Fiche suivante : ${fiches[numero + 1].titre} →</a>`;
  } else {
    html += `<a class="bouton" href="#situations/0">Passer aux mises en situation →</a>`;
  }
  afficher(html);
}

function question(options) {
  const item = options.item;
  const choix = melanger(item.choix);

  let html = `<a class="retour" href="${options.retour}">← ${options.nomRetour}</a>`;
  html += `<h1>${options.titre}</h1>`;
  html += `<div class="progression">Question ${options.numero + 1} sur ${options.total}</div>`;
  html += `<div class="barre"><div style="width:${((options.numero + 1) / options.total) * 100}%"></div></div>`;

  if (item.partie) {
    html += `<div class="etiquette intro">${item.partie}</div>`;
  }
  if (item.contexte) {
    html += `<div class="contexte">${item.contexte}</div>`;
  }
  html += `<div class="question">${item.question}</div>`;
  html += `<div id="choix"></div>`;
  html += `<div id="apres"></div>`;
  afficher(html);

  const zoneChoix = document.getElementById("choix");
  const boutons = [];

  for (const unChoix of choix) {
    const bouton = document.createElement("button");
    bouton.className = "choix";
    bouton.innerHTML = unChoix.texte;
    bouton.onclick = function () {
      repondre(unChoix);
    };
    zoneChoix.appendChild(bouton);
    boutons.push(bouton);
  }

  function repondre(choisi) {
    for (let i = 0; i < choix.length; i++) {
      const bouton = boutons[i];
      bouton.disabled = true;
      if (choix[i].bon) {
        bouton.classList.add("bon");
      } else if (choix[i] === choisi) {
        bouton.classList.add("mauvais");
      } else {
        bouton.classList.add("pale");
      }
      bouton.innerHTML += `<span class="pourquoi">${choix[i].pourquoi}</span>`;
    }

    if (options.cle) {
      noterReussite(options.cle, choisi.bon === true);
    }

    let apres = "";
    if (choisi.bon) {
      apres += `<div class="retenir">✅ <b>Bonne réponse !</b></div>`;
    } else {
      apres += `<div class="contexte">❌ Pas tout à fait. Lis bien les explications sous chaque choix.</div>`;
    }
    if (item.dissert) {
      apres += `<div class="dissert"><b>✍️ Dans ta dissert, ça pourrait donner :</b><br>${item.dissert}</div>`;
    }
    apres += `<a class="bouton" href="${options.suivant}">${options.texteSuivant}</a>`;
    document.getElementById("apres").innerHTML = apres;
  }
}

function quiz(section, liste, numero, titre) {
  const dernier = numero + 1 >= liste.length;
  question({
    item: liste[numero],
    numero: numero,
    total: liste.length,
    titre: titre,
    cle: section + "-" + numero,
    retour: "#",
    nomRetour: "Accueil",
    suivant: dernier ? "#fin/" + section : "#" + section + "/" + (numero + 1),
    texteSuivant: dernier ? "Voir mon résultat" : "Question suivante →"
  });
}

function versQuestionQuiDit(item) {
  const reponses = ["Épicure", "Stoïciens", "Les deux"];
  const choix = [];
  for (const reponse of reponses) {
    choix.push({
      texte: reponse,
      bon: reponse === item.reponse,
      pourquoi: reponse === item.reponse ? item.pourquoi : ""
    });
  }
  return {
    contexte: "« " + item.phrase + " »",
    question: "Qui dit ça ?",
    choix: choix
  };
}

function quizQuiDit(numero) {
  const liste = [];
  for (const item of quiDit) {
    liste.push(versQuestionQuiDit(item));
  }
  quiz("quidit", liste, numero, "⚖️ Qui dit quoi ?");
}

function fin(section) {
  let total = 0;
  let titre = "";
  if (section === "situations") {
    total = situations.length;
    titre = "Mises en situation";
  } else if (section === "quidit") {
    total = quiDit.length;
    titre = "Qui dit quoi ?";
  } else {
    total = ecriture.length;
    titre = "Bien écrire";
  }
  const score = compterReussites(section, total);
  let message = "Continue, tu vas y arriver ! Relis les fiches et recommence.";
  if (score === total) {
    message = "Parfait ! Tu maîtrises ça. 🎉";
  } else if (score >= total * 0.7) {
    message = "Très bien ! Refais-le une fois pour être solide.";
  }

  afficher(`
    <a class="retour" href="#">← Accueil</a>
    <h1>${titre}</h1>
    <div class="fin">${score} / ${total}</div>
    <p style="text-align:center">${message}</p>
    <a class="bouton" href="#${section}/0">Recommencer</a>
    <a class="bouton secondaire" href="#">Retour à l'accueil</a>
  `);
}

function listeIdees() {
  let html = `<a class="retour" href="#">← Accueil</a><h1>💡 Banque d'idées</h1>`;
  html += `<p>Pour chaque sujet possible, voici les idées que tu peux utiliser dans tes paragraphes.</p>`;
  for (let i = 0; i < idees.length; i++) {
    html += `<a class="tuile simple" href="#idee/${i}"><b>${idees[i].sujet}</b></a>`;
  }
  afficher(html);
}

function listeEnHtml(liste) {
  let html = "<ul>";
  for (const element of liste) {
    html += `<li>${element}</li>`;
  }
  return html + "</ul>";
}

function idee(numero) {
  const sujet = idees[numero];
  let html = `<a class="retour" href="#idees">← Banque d'idées</a><h1>${sujet.sujet}</h1>`;
  html += `<div class="carte"><div class="etiquette epicure">Épicure (paragraphe 1)</div>${listeEnHtml(sujet.epicure)}</div>`;
  html += `<div class="carte"><div class="etiquette stoiciens">Les stoïciens (paragraphe 2)</div>${listeEnHtml(sujet.stoiciens)}</div>`;
  html += `<div class="carte"><div class="etiquette critique">Critiques (paragraphe 3)</div>${listeEnHtml(sujet.critiques)}</div>`;
  html += `<div class="carte"><div class="etiquette exemple">Exemples d'aujourd'hui</div>${listeEnHtml(sujet.exemples)}</div>`;
  if (numero + 1 < idees.length) {
    html += `<a class="bouton" href="#idee/${numero + 1}">Sujet suivant →</a>`;
  }
  afficher(html);
}

function listeSujets() {
  let html = `<a class="retour" href="#">← Accueil</a><h1>✍️ Bâtir sa dissertation</h1>`;
  html += `<p>Choisis un sujet. Tu vas voir une introduction modèle, puis construire les paragraphes en choisissant les bonnes idées.</p>`;
  for (let i = 0; i < sujets.length; i++) {
    html += `<a class="tuile simple" href="#sujet/${i}"><b>${sujets[i].titre}</b><span>${sujets[i].etapes.length} étapes</span></a>`;
  }
  afficher(html);
}

function sujet(numero) {
  const leSujet = sujets[numero];
  afficher(`
    <a class="retour" href="#sujets">← Les sujets</a>
    <h1>${leSujet.titre}</h1>
    <h2>L'introduction</h2>
    <div class="carte">
      <div class="etiquette intro">Sujet amené : pourquoi c'est important</div>
      <p>${leSujet.intro.amene}</p>
    </div>
    <div class="carte">
      <div class="etiquette intro">Sujet posé : pourquoi c'est difficile</div>
      <p>${leSujet.intro.pose}</p>
    </div>
    <div class="carte">
      <div class="etiquette intro">Sujet divisé : le plan</div>
      <p>${leSujet.intro.divise}</p>
    </div>
    <a class="bouton" href="#sujet/${numero}/etape/0">Construire les paragraphes →</a>
    <a class="bouton secondaire" href="#sujet/${numero}/modele">Voir directement les paragraphes modèles</a>
  `);
}

function etapeSujet(numero, etape) {
  const leSujet = sujets[numero];
  const derniere = etape + 1 >= leSujet.etapes.length;
  question({
    item: leSujet.etapes[etape],
    numero: etape,
    total: leSujet.etapes.length,
    titre: leSujet.titre,
    cle: null,
    retour: "#sujet/" + numero,
    nomRetour: "Le sujet",
    suivant: derniere ? "#sujet/" + numero + "/modele" : "#sujet/" + numero + "/etape/" + (etape + 1),
    texteSuivant: derniere ? "Voir les paragraphes modèles →" : "Étape suivante →"
  });
}

function modele(numero) {
  const leSujet = sujets[numero];
  let html = `<a class="retour" href="#sujet/${numero}">← Le sujet</a><h1>${leSujet.titre}</h1>`;
  html += `<p>Voici des paragraphes modèles. Les couleurs montrent le rôle de chaque partie :</p>`;
  html += `<div class="legende">
    <span class="m-these">Thèse</span>
    <span class="m-explication">Explication</span>
    <span class="m-argument">Argument</span>
    <span class="m-exemple">Exemple</span>
    <span class="m-lien">Lien / conclusion</span>
  </div>`;
  for (const paragraphe of leSujet.modele) {
    html += `<h2>${paragraphe.titre}</h2><div class="carte modele">${paragraphe.html}</div>`;
  }
  html += `<div class="retenir">💡 <b>Conseil :</b> ne recopie pas ces paragraphes tels quels. Le prof note l'<b>appropriation</b> : utilise tes propres mots et tes propres exemples.</div>`;
  if (numero + 1 < sujets.length) {
    html += `<a class="bouton" href="#sujet/${numero + 1}">Sujet suivant →</a>`;
  }
  html += `<a class="bouton secondaire" href="#sujets">Retour aux sujets</a>`;
  afficher(html);
}

function route() {
  const morceaux = location.hash.replace("#", "").split("/");
  const nom = morceaux[0];
  const numero = parseInt(morceaux[1]) || 0;

  if (nom === "fiches") {
    listeFiches();
  } else if (nom === "fiche") {
    fiche(numero);
  } else if (nom === "situations") {
    quiz("situations", situations, numero, "🎭 Mises en situation");
  } else if (nom === "quidit") {
    quizQuiDit(numero);
  } else if (nom === "ecriture") {
    quiz("ecriture", ecriture, numero, "🖊️ Bien écrire");
  } else if (nom === "fin") {
    fin(morceaux[1]);
  } else if (nom === "idees") {
    listeIdees();
  } else if (nom === "idee") {
    idee(numero);
  } else if (nom === "sujets") {
    listeSujets();
  } else if (nom === "sujet" && morceaux[2] === "etape") {
    etapeSujet(numero, parseInt(morceaux[3]) || 0);
  } else if (nom === "sujet" && morceaux[2] === "modele") {
    modele(numero);
  } else if (nom === "sujet") {
    sujet(numero);
  } else {
    accueil();
  }
}

window.onhashchange = route;
route();
