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

const iconeLivre = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
const iconeBalance = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/></svg>';
const iconeAmpoule = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';
const iconeCrayon = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';
const iconeBulle = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
const iconeLignes = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h13"/></svg>';
const iconeFleche = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function accueil() {
  const scoreSituations = compterReussites("situations", situations.length);
  const scoreQuiDit = compterReussites("quidit", quiDit.length);
  const scoreEcriture = compterReussites("ecriture", ecriture.length);
  const serie = compterSerie();
  let texteSerie = "Commence ta série !";
  if (serie > 0) {
    texteSerie = serie + " jour" + (serie > 1 ? "s" : "") + " de suite";
  }
  let lienDefi = "#defi/0";
  let titreDefi = "8 questions, 5 minutes";
  let texteDefi = "Un mélange de situations, de « qui dit quoi » et d'écriture. Ça change chaque jour.";
  if (defiFait(aujourdhui())) {
    const score = compterReussites("defi-" + aujourdhui(), questionsDuJour().length);
    lienDefi = "#findefi";
    titreDefi = "Fait ! " + score + " / " + questionsDuJour().length;
    texteDefi = "Bravo. Reviens demain pour un nouveau défi.";
  }

  afficher(`
    <h1 class="grand-titre">Salut Léonie,<br>on <span class="surligne">révise</span> ?</h1>

    <div class="bento">
      <a class="bloc large fonce" href="${lienDefi}">
        <span class="bloc-haut">
          <span class="petit-titre">Défi du jour</span>
          ${iconeFleche}
        </span>
        <b>${titreDefi}</b>
        <span class="bloc-texte">${texteDefi}</span>
        <span class="serie">${texteSerie}</span>
      </a>
      <a class="bloc menthe" href="#situations/0">
        ${iconeBulle}
        <span><b>Mises en situation</b><span class="bloc-score">${scoreSituations} / ${situations.length}</span></span>
      </a>
      <a class="bloc lime" href="#quidit/0">
        ${iconeBalance}
        <span><b>Qui dit quoi</b><span class="bloc-score">${scoreQuiDit} / ${quiDit.length}</span></span>
      </a>
      <a class="bloc blanc" href="#fiches">
        ${iconeLivre}
        <b>Fiches</b>
      </a>
      <a class="bloc blanc" href="#idees">
        ${iconeAmpoule}
        <b>Banque d'idées</b>
      </a>
      <a class="bloc blanc" href="#sujets">
        ${iconeCrayon}
        <b>Bâtir sa dissert</b>
      </a>
      <a class="bloc pale" href="#ecriture/0">
        ${iconeLignes}
        <span><b>Bien écrire</b><span class="bloc-score vert">${scoreEcriture} / ${ecriture.length}</span></span>
      </a>
    </div>
    <a class="lien-autre" href="dev-distribue/">Cours de développement distribué →</a>
    <a class="lien-autre" href="domotique/">Cours de domotique →</a>
  `);
}

function listeFiches() {
  let html = `<a class="retour" href="#">← Accueil</a><h1>Les fiches</h1>`;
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
  let choix = item.choix;
  if (!item.fixe) {
    choix = melanger(item.choix);
  }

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
      apres += `<div class="retenir"><b>Bonne réponse !</b></div>`;
    } else {
      apres += `<div class="contexte"><b>Pas tout à fait.</b> Lis bien les explications sous chaque choix.</div>`;
    }
    if (item.dissert) {
      apres += `<div class="dissert"><b>Dans ta dissert, ça pourrait donner :</b><br>${item.dissert}</div>`;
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
  const reponses = ["Épicure", "Stoïciens", "Les deux", "Aucun des deux"];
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
    choix: choix,
    fixe: true
  };
}

function quizQuiDit(numero) {
  const liste = [];
  for (const item of quiDit) {
    liste.push(versQuestionQuiDit(item));
  }
  quiz("quidit", liste, numero, "Qui dit quoi ?");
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
  let html = `<a class="retour" href="#">← Accueil</a><h1>Banque d'idées</h1>`;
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
  let html = `<a class="retour" href="#">← Accueil</a><h1>Bâtir sa dissertation</h1>`;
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
  html += `<div class="retenir"><b>Conseil :</b> ne recopie pas ces paragraphes tels quels. Le prof note l'<b>appropriation</b> : utilise tes propres mots et tes propres exemples.</div>`;
  if (numero + 1 < sujets.length) {
    html += `<a class="bouton" href="#sujet/${numero + 1}">Sujet suivant →</a>`;
  }
  html += `<a class="bouton secondaire" href="#sujets">Retour aux sujets</a>`;
  afficher(html);
}

function aujourdhui() {
  const date = new Date();
  return date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
}

function numeroDuJour() {
  const date = new Date();
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

function questionsDuJour() {
  const jour = numeroDuJour();
  const liste = [];
  for (let i = 0; i < 4; i++) {
    liste.push(situations[(jour * 4 + i) % situations.length]);
  }
  for (let i = 0; i < 3; i++) {
    liste.push(versQuestionQuiDit(quiDit[(jour * 3 + i) % quiDit.length]));
  }
  liste.push(ecriture[jour % ecriture.length]);
  return liste;
}

function lireJoursFaits() {
  const texte = localStorage.getItem("joursFaits");
  if (texte) {
    return JSON.parse(texte);
  }
  return [];
}

function defiFait(jour) {
  return lireJoursFaits().includes(jour);
}

function compterSerie() {
  const jours = lireJoursFaits();
  const date = new Date();
  if (!defiFait(aujourdhui())) {
    date.setDate(date.getDate() - 1);
  }
  let serie = 0;
  while (true) {
    const jour = date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
    if (!jours.includes(jour)) {
      break;
    }
    serie++;
    date.setDate(date.getDate() - 1);
  }
  return serie;
}

function defi(numero) {
  const liste = questionsDuJour();
  const dernier = numero + 1 >= liste.length;
  question({
    item: liste[numero],
    numero: numero,
    total: liste.length,
    titre: "Défi du jour",
    cle: "defi-" + aujourdhui() + "-" + numero,
    retour: "#",
    nomRetour: "Accueil",
    suivant: dernier ? "#findefi" : "#defi/" + (numero + 1),
    texteSuivant: dernier ? "Voir mon résultat" : "Question suivante →"
  });
}

function finDefi() {
  const jours = lireJoursFaits();
  if (!jours.includes(aujourdhui())) {
    jours.push(aujourdhui());
    localStorage.setItem("joursFaits", JSON.stringify(jours));
  }
  const total = questionsDuJour().length;
  const score = compterReussites("defi-" + aujourdhui(), total);
  const serie = compterSerie();
  let message = "Chaque jour compte. Relis les explications et reviens demain !";
  if (score === total) {
    message = "Parfait ! Tu es prête pour la dissert.";
  } else if (score >= total * 0.7) {
    message = "Très bien ! Encore un peu de pratique et ce sera parfait.";
  }

  afficher(`
    <a class="retour" href="#">← Accueil</a>
    <h1>Défi du jour</h1>
    <div class="fin">${score} / ${total}</div>
    <p style="text-align:center">${message}</p>
    <div class="bloc large fonce" style="min-height:0;text-align:center;align-items:center">
      <span class="petit-titre" style="color:var(--lime)">Ta série</span>
      <b>${serie} jour${serie > 1 ? "s" : ""} de suite</b>
    </div>
    <a class="bouton secondaire" href="#defi/0">Revoir les questions</a>
    <a class="bouton" href="#">Retour à l'accueil</a>
  `);
}

function route() {
  const morceaux = location.hash.replace("#", "").split("/");
  const nom = morceaux[0];
  const numero = parseInt(morceaux[1]) || 0;

  if (nom === "defi") {
    defi(numero);
  } else if (nom === "findefi") {
    finDefi();
  } else if (nom === "fiches") {
    listeFiches();
  } else if (nom === "fiche") {
    fiche(numero);
  } else if (nom === "situations") {
    quiz("situations", situations, numero, "Mises en situation");
  } else if (nom === "quidit") {
    quizQuiDit(numero);
  } else if (nom === "ecriture") {
    quiz("ecriture", ecriture, numero, "Bien écrire");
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
