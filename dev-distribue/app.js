const page = document.getElementById("page");

function lireReussites() {
  const texte = localStorage.getItem("dd-reussites");
  if (texte) {
    return JSON.parse(texte);
  }
  return {};
}

function noterReussite(cle, bon) {
  const reussites = lireReussites();
  reussites[cle] = bon;
  localStorage.setItem("dd-reussites", JSON.stringify(reussites));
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

const iconeCube = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8l-9-5-9 5v8l9 5z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/></svg>';

function accueil() {
  const scoreVF = compterReussites("vf", vraiFaux.length);
  const scoreSituations = compterReussites("situations", situations.length);
  const scoreDev = compterReussites("dev", developpement.length);
  const serie = compterSerie();
  let texteSerie = "Commence ta série !";
  if (serie > 0) {
    texteSerie = serie + " jour" + (serie > 1 ? "s" : "") + " de suite";
  }
  let lienDefi = "#defi/0";
  let titreDefi = "8 questions, 5 minutes";
  let texteDefi = "Du vrai ou faux, des mises en situation et une étape du cas pratique. Ça change chaque jour.";
  if (defiFait(aujourdhui())) {
    const score = compterReussites("defi-" + aujourdhui(), questionsDuJour().length);
    lienDefi = "#findefi";
    titreDefi = "Fait ! " + score + " / " + questionsDuJour().length;
    texteDefi = "Bravo. Reviens demain pour un nouveau défi.";
  }

  afficher(`
    <nav class="onglets">
      <a href="../dev-distribue/" class="actif">Dev distribué</a>
      <a href="../domotique/">Domotique</a>
    </nav>
    <h1 class="grand-titre">Examen final,<br>on <span class="surligne">révise</span> ?</h1>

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
      <a class="bloc menthe" href="#vf/0">
        ${iconeBalance}
        <span><b>Vrai ou faux</b><span class="bloc-score">${scoreVF} / ${vraiFaux.length}</span></span>
      </a>
      <a class="bloc lime" href="#situations/0">
        ${iconeBulle}
        <span><b>Mises en situation</b><span class="bloc-score">${scoreSituations} / ${situations.length}</span></span>
      </a>
      <a class="bloc blanc" href="#fiches">
        ${iconeLivre}
        <b>Fiches</b>
      </a>
      <a class="bloc blanc" href="#devs">
        ${iconeCrayon}
        <span><b>À développement</b><span class="bloc-score vert">${scoreDev} / ${developpement.length}</span></span>
      </a>
      <a class="bloc large pale" href="#cas">
        <span class="bloc-haut">
          <span class="petit-titre">Section 3</span>
          ${iconeCube}
        </span>
        <b>Cas pratique : le site d'échecs</b>
        <span class="bloc-texte">Bâtis l'architecture étape par étape, puis compare avec le corrigé officiel.</span>
      </a>
    </div>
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
    html += `<a class="bouton" href="#vf/0">Passer au vrai ou faux →</a>`;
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
      if (choix[i].pourquoi) {
        bouton.innerHTML += `<span class="pourquoi">${choix[i].pourquoi}</span>`;
      }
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
    if (item.aRetenir) {
      apres += `<div class="dissert"><b>À retenir pour l'examen :</b><br>${item.aRetenir}</div>`;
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

function versQuestionVF(item) {
  let partie = "";
  if (item.examen) {
    partie = "Examen de pratique";
  }
  return {
    partie: partie,
    contexte: "« " + item.phrase + " »",
    question: "Vrai ou faux ?",
    choix: [
      { texte: "Vrai", bon: item.reponse === true, pourquoi: item.reponse === true ? item.pourquoi : "" },
      { texte: "Faux", bon: item.reponse === false, pourquoi: item.reponse === false ? item.pourquoi : "" }
    ],
    fixe: true
  };
}

function quizVF(numero) {
  const liste = [];
  for (const item of vraiFaux) {
    liste.push(versQuestionVF(item));
  }
  quiz("vf", liste, numero, "Vrai ou faux");
}

function fin(section) {
  let total = situations.length;
  let titre = "Mises en situation";
  if (section === "vf") {
    total = vraiFaux.length;
    titre = "Vrai ou faux";
  }
  const score = compterReussites(section, total);
  let message = "Continue, tu vas y arriver ! Relis les fiches et recommence.";
  if (score === total) {
    message = "Parfait ! L'examen ne te fait pas peur. 🎉";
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

function listeDev() {
  let html = `<a class="retour" href="#">← Accueil</a><h1>Questions à développement</h1>`;
  html += `<p>Réponds dans ta tête ou sur papier, puis compare avec les points à mentionner et la réponse modèle.</p>`;
  const reussites = lireReussites();
  for (let i = 0; i < developpement.length; i++) {
    let etat = "À faire";
    if (reussites["dev-" + i] === true) {
      etat = "✓ Je l'avais";
    } else if (reussites["dev-" + i] === false) {
      etat = "À revoir";
    }
    let examen = "";
    if (developpement[i].examen) {
      examen = "Examen de pratique · ";
    }
    html += `<a class="tuile simple" href="#dev/${i}"><b>${developpement[i].question}</b><span>${examen}${etat}</span></a>`;
  }
  afficher(html);
}

function dev(numero) {
  const item = developpement[numero];
  let html = `<a class="retour" href="#devs">← Les questions</a><h1>Question ${numero + 1}</h1>`;
  if (item.examen) {
    html += `<div class="etiquette intro">Examen de pratique</div>`;
  }
  html += `<div class="question">${item.question}</div>`;
  html += `<details class="carte"><summary>Les points à mentionner</summary>${listeEnHtml(item.points)}</details>`;
  html += `<details class="carte"><summary>La réponse modèle</summary>${item.reponse}</details>`;
  html += `<p style="text-align:center"><b>Est-ce que tu l'avais ?</b></p>`;
  html += `<div class="deux-boutons">
    <button class="bouton secondaire" onclick="noterDev(${numero}, false)">À revoir</button>
    <button class="bouton" onclick="noterDev(${numero}, true)">Je l'avais</button>
  </div>`;
  afficher(html);
}

function noterDev(numero, bon) {
  noterReussite("dev-" + numero, bon);
  if (numero + 1 < developpement.length) {
    location.hash = "#dev/" + (numero + 1);
  } else {
    location.hash = "#devs";
  }
}

function listeEnHtml(liste) {
  let html = "<ul>";
  for (const element of liste) {
    html += `<li>${element}</li>`;
  }
  return html + "</ul>";
}

function pageCas() {
  afficher(`
    <a class="retour" href="#">← Accueil</a>
    <h1>Cas pratique : le site d'échecs</h1>
    <div class="etiquette intro">Section 3 de l'examen</div>
    <div class="carte">${cas.enonce}</div>
    <a class="bouton" href="#etape/0">Bâtir l'architecture étape par étape →</a>
    <a class="bouton secondaire" href="#corrige">Voir directement le corrigé</a>
  `);
}

function etapeCas(numero) {
  const derniere = numero + 1 >= cas.etapes.length;
  question({
    item: cas.etapes[numero],
    numero: numero,
    total: cas.etapes.length,
    titre: "Le site d'échecs",
    cle: null,
    retour: "#cas",
    nomRetour: "L'énoncé",
    suivant: derniere ? "#corrige" : "#etape/" + (numero + 1),
    texteSuivant: derniere ? "Voir le corrigé →" : "Étape suivante →"
  });
}

function corrige() {
  afficher(`
    <a class="retour" href="#cas">← L'énoncé</a>
    <h1>Le corrigé officiel</h1>
    <h2>Le diagramme</h2>
    <a href="corrige.png" target="_blank" class="carte image"><img src="corrige.png" alt="Diagramme du corrigé : authentification, serveur principal, trois IA, queue de messages, deux bases de données avec volume claims, accès par Ingress"></a>
    <p style="font-size:13px;color:var(--gris);text-align:center">Touche l'image pour l'agrandir.</p>
    <h2>Le texte justificatif</h2>
    <div class="carte">${cas.corrige}</div>
    <h2>À vérifier dans ton diagramme</h2>
    <div class="carte">${listeEnHtml(cas.verifier)}</div>
    <a class="bouton" href="#fiche/${fiches.length - 1}">Fiche résumé du cas →</a>
    <a class="bouton secondaire" href="#">Retour à l'accueil</a>
  `);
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
    liste.push(versQuestionVF(vraiFaux[(jour * 4 + i) % vraiFaux.length]));
  }
  for (let i = 0; i < 3; i++) {
    liste.push(situations[(jour * 3 + i) % situations.length]);
  }
  liste.push(cas.etapes[jour % cas.etapes.length]);
  return liste;
}

function lireJoursFaits() {
  const texte = localStorage.getItem("dd-joursFaits");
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
    localStorage.setItem("dd-joursFaits", JSON.stringify(jours));
  }
  const total = questionsDuJour().length;
  const score = compterReussites("defi-" + aujourdhui(), total);
  const serie = compterSerie();
  let message = "Chaque jour compte. Relis les explications et reviens demain !";
  if (score === total) {
    message = "Parfait ! T'es prêt pour l'examen.";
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
  } else if (nom === "vf") {
    quizVF(numero);
  } else if (nom === "situations") {
    quiz("situations", situations, numero, "Mises en situation");
  } else if (nom === "fin") {
    fin(morceaux[1]);
  } else if (nom === "devs") {
    listeDev();
  } else if (nom === "dev") {
    dev(numero);
  } else if (nom === "cas") {
    pageCas();
  } else if (nom === "etape") {
    etapeCas(numero);
  } else if (nom === "corrige") {
    corrige();
  } else {
    accueil();
  }
}

window.onhashchange = route;
route();
