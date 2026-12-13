function code(texte) {
  const propre = texte.trim().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `<pre class="code">${propre}</pre>`;
}

const fiches = [
  {
    titre: "L'examen final",
    resume: "Matière, durée, feuille de notes",
    sections: [
      {
        titre: "Ce qu'on sait",
        html: `<ul>
          <li><b>Matière</b> : semaines 7 à 14 (le plan de cours). C'est la partie ESP8266, réseau, PID et MQTT.</li>
          <li><b>Valeur</b> : 20 % · <b>Durée prévue</b> : 2 h (plan de cours).</li>
          <li><b>Feuille de notes</b> : 8.5x11, <b>recto seulement</b>, <b>écrite à la main</b>, <b>signée</b>.</li>
        </ul>
        <div class="contexte"><b>À la mi-session</b>, l'examen était sur Vortex, il fallait ton portable avec tous les logiciels du cours (PlatformIO), pas d'Internet et aucune IA. Désactive Copilot ou tout plugin IA dans VS Code avant d'arriver.</div>`
      },
      {
        titre: "Les TP qui comptent pour le final",
        html: `<ul>
          <li><b>TP2 : la yogourtière</b> (ESP8266 en point d'accès, page web, PID à 43 °C, relais en intermittence).</li>
          <li><b>TP3 : MQTT</b> (Raspberry Pi avec Home Assistant et Mosquitto, ESP8266 en client wifi, topics <code>yogourt/temp</code> et <code>yogourt/control</code>).</li>
        </ul>
        <div class="retenir">Le TP3 dit clairement que le tableau de bord Home Assistant <b>ne sera pas évalué</b>, ni dans le TP ni à l'examen final.</div>`
      },
      {
        titre: "Pas trouvé dans tes notes",
        html: `<p>Le plan de cours parle aussi de <b>I2C, SPI, Ethernet</b>, de <b>sécurité</b> et d'<b>interfaces (graphiques, logs, alertes)</b>. Je n'ai rien trouvé là-dessus dans tes notes, tes TP ou ta feuille. Si le prof en a parlé en classe, revois-le à part.</p>`
      }
    ]
  },
  {
    titre: "ESP8266, NodeMCU et PlatformIO",
    resume: "platformio.ini, pins, LittleFS, pièges",
    sections: [
      {
        titre: "Le fichier platformio.ini",
        html: code(String.raw`
[env:nodemcuv2]
platform = espressif8266
board = nodemcuv2
framework = arduino
monitor_speed = 115200
board_build.filesystem = littlefs
lib_deps =
  br3ttb/PID@^1.2.1
  knolleary/PubSubClient@^2.8
`) + `<div class="contexte"><b>Sans Internet</b> (examen) : enlève <code>lib_deps</code> si PID et PubSubClient sont installées globalement. Sinon tu as l'erreur <code>HTTPClientError</code>.</div>
        <p><code>monitor_speed</code> doit être le même que <code>Serial.begin(115200)</code>, sinon le moniteur série affiche n'importe quoi.</p>`
      },
      {
        titre: "Les fichiers web (LittleFS)",
        html: `<p>Les pages web vont dans le dossier <b><code>data/</code></b> du projet.</p>
        <p>Pour les mettre sur l'ESP : <b>Build</b>, puis <b>Upload Filesystem Image</b>. C'est <b>en plus</b> du Upload normal du code.</p>
        <p>Dans le code : <code>LittleFS.begin()</code> dans <code>setup()</code>, puis <code>LittleFS.exists(f)</code> et <code>LittleFS.open(f, "r")</code>.</p>`
      },
      {
        titre: "Les pins du NodeMCU",
        html: `<ul>
          <li>Logique en <b>3.3 V</b>, pas 5 V.</li>
          <li><b>D1 = GPIO5</b>, D2 = GPIO4, D5 = 14, D6 = 12, D7 = 13.</li>
          <li>Éviter <b>D3, D4, D8</b> : ils jouent un rôle au démarrage.</li>
          <li><code>LED_BUILTIN</code> est <b>inversée</b> : <code>LOW</code> = allumée.</li>
          <li><b>A0</b> : la seule entrée analogique, valeur de 0 à 1023.</li>
        </ul>`
      },
      {
        titre: "Pièges à connaître",
        html: `<ul>
          <li><b><code>analogRead</code> trop souvent</b> (à chaque loop) fait <b>décrocher le wifi</b>. Lis aux 200 ms, par exemple (TP2).</li>
          <li><b>Jamais de long <code>delay()</code></b> dans <code>loop</code> : ça bloque le serveur web et MQTT.</li>
          <li><b>EEPROM sur l'ESP</b> : <code>EEPROM.begin(512)</code> avant, <code>EEPROM.commit()</code> après avoir écrit. Ce n'est pas comme sur le Uno.</li>
          <li><b>Bouton</b> : <code>pinMode(D2, INPUT_PULLUP)</code> → appuyé = <code>LOW</code>. <b>PWM</b> : <code>analogWrite(pin, 0-255)</code>.</li>
        </ul>`
      }
    ]
  },
  {
    titre: "Le wifi : point d'accès ou client",
    resume: "WIFI_AP vs WIFI_STA",
    sections: [
      {
        titre: "Point d'accès (AP) : TP2",
        html: `<p>L'ESP <b>crée son propre réseau</b>. Tu te connectes dessus avec ton cell ou ton portable.</p>` + code(String.raw`
WiFi.mode(WIFI_AP);
WiFi.softAP("ssid", "motdepasse");
Serial.println(WiFi.softAPIP());
`) + `<ul>
          <li>L'adresse de l'ESP est <b>192.168.4.1</b>.</li>
          <li>Le mot de passe doit avoir <b>au moins 8 caractères</b>.</li>
        </ul>`
      },
      {
        titre: "Client (STA, station) : TP3",
        html: `<p>L'ESP <b>se connecte à un réseau existant</b> (au cégep : le wifi depTI). Il doit être sur le même réseau que le Raspberry Pi pour joindre le broker MQTT.</p>` + code(String.raw`
WiFi.mode(WIFI_STA);
WiFi.begin("ssid", "motdepasse");
while (WiFi.status() != WL_CONNECTED) delay(500);
Serial.println(WiFi.localIP());
`) + `<div class="retenir"><b>AP</b> = l'ESP est le réseau. <b>STA</b> = l'ESP rejoint un réseau. Au TP3, on passe d'AP à STA.</div>`
      }
    ]
  },
  {
    titre: "Lire la température (thermistance)",
    resume: "Diviseur de tension, formule, moyenne",
    sections: [
      {
        titre: "Les branchements de la yogourtière",
        html: `<table>
          <tr><th>Fil</th><th>Pin</th><th>Rôle</th></tr>
          <tr><td>Rouge</td><td>3.3V</td><td>Alimente le diviseur de tension de la sonde</td></tr>
          <tr><td>Noir</td><td>GND</td><td>Masse commune du relais et de la sonde</td></tr>
          <tr><td>Jaune</td><td>D1</td><td>Active le relais de chauffage</td></tr>
          <tr><td>Orange</td><td>A0</td><td>Lecture de la thermistance</td></tr>
        </table>
        <div class="contexte"><b>Sécurité (TP2) :</b> jamais plus de <b>50 °C</b>. Brancher les fils seulement quand le NodeMCU et la mijoteuse sont débranchés.</div>`
      },
      {
        titre: "De la valeur lue aux degrés",
        html: `<p>La thermistance est une résistance qui change avec la température (non linéaire, <b>10 kΩ à 25 °C</b>). Avec une résistance de 10 kΩ, ça fait un <b>diviseur de tension</b> lu sur A0.</p>` + code(String.raw`
double celsius(double adc) {          // thermistance cote GND
  double r = 10000.0 * adc / (1023.0 - adc);
  // cote 3.3V : r = 10000.0 * (1023.0 / adc - 1)
  return 1 / (1 / 298.15 + log(r / 10000.0) / 3950.0) - 273.15;
}
`) + `<ul>
          <li><b>298.15</b> = 25 °C en kelvins. <b>3950</b> = le coefficient B de la thermistance.</li>
          <li>On soustrait <b>273.15</b> à la fin pour revenir en °C.</li>
        </ul>`
      },
      {
        titre: "Lire souvent, calculer une fois par seconde",
        html: `<p>Ta feuille lit A0 aux <b>200 ms</b>, additionne les lectures, puis fait la <b>moyenne</b> une fois par seconde. Ça lisse le bruit et ça ne fait pas décrocher le wifi.</p>
        <p>Toujours afficher les températures avec <b>2 décimales</b> (consigne du TP2) : <code>String(temp, 2)</code> ou <code>%.2f</code>.</p>`
      }
    ]
  },
  {
    titre: "Le PID",
    resume: "Kp, Ki, Kd, la librairie, le relais",
    sections: [
      {
        titre: "L'idée",
        html: `<p>Le PID est un <b>algorithme de correction d'erreur</b>. Il compare la mesure (la température) à la <b>cible</b> (43 °C) et calcule une <b>sortie</b> (le % de chauffage) pour s'en approcher et y rester.</p>
        <table>
          <tr><th>Terme</th><th>Regarde</th><th>Trop haut</th></tr>
          <tr><td><b>Kp</b> (proportionnel)</td><td>L'erreur actuelle</td><td>Ça oscille</td></tr>
          <tr><td><b>Ki</b> (intégral)</td><td>L'erreur accumulée; élimine l'écart qui reste</td><td>Ça dépasse la cible</td></tr>
          <tr><td><b>Kd</b> (dérivé)</td><td>La vitesse de changement; freine</td><td>Sensible au bruit</td></tr>
        </table>`
      },
      {
        titre: "La librairie PID",
        html: code(String.raw`
double temp = 0, sortie = 0, cible = 43;
PID pid(&temp, &sortie, &cible, 20, 0.04, 10, DIRECT); // Kp Ki Kd

// dans setup()
pid.SetOutputLimits(0, 100);   // defaut 0-255
pid.SetSampleTime(1000);
pid.SetMode(AUTOMATIC);        // sinon Compute ne fait rien

// dans loop(), une fois par seconde
pid.Compute();
`) + `<ul>
          <li>On passe des <b>adresses</b> (<code>&amp;temp</code>) : la librairie lit et écrit directement dans tes variables.</li>
          <li>Par défaut la sortie va de <b>0 à 255</b>. On la met de 0 à 100 pour avoir un pourcentage.</li>
          <li>Pour arrêter : <code>pid.SetMode(MANUAL)</code> et <code>sortie = 0</code>.</li>
        </ul>`
      },
      {
        titre: "Chauffer en intermittence",
        html: `<p>Le relais est <b>ouvert ou fermé</b>, pas à moitié. On découpe donc le temps en <b>cycles de 1 seconde</b> et on chauffe une partie du cycle.</p>
        <div class="retenir"><b>Sortie 30 % → relais ON 300 ms, OFF 700 ms.</b></div>` + code(String.raw`
while (now - tFen >= 1000) tFen += 1000;
bool on = actif && temp < 48 && now - tFen < sortie * 10;
digitalWrite(D1, on);
`) + `<p><code>temp &lt; 48</code> est une sécurité : on ne chauffe jamais près de la limite de 50 °C.</p>`
      }
    ]
  },
  {
    titre: "Le serveur web de l'ESP",
    resume: "Routes, JSON, fichiers, page qui se met à jour",
    sections: [
      {
        titre: "Les routes",
        html: code(String.raw`
ESP8266WebServer httpd(80);

// dans setup()
httpd.on("/data", hData);
httpd.on("/toggle", hToggle);
httpd.onNotFound(hFichier);
httpd.begin();

// dans loop()
httpd.handleClient();
`) + `<ul>
          <li><code>on(chemin, fonction)</code> : quelle fonction répond à quelle adresse.</li>
          <li><code>onNotFound</code> : tout le reste. Ta feuille s'en sert pour servir les fichiers de LittleFS.</li>
          <li>Sans <code>handleClient()</code> dans <code>loop</code>, la page ne répond jamais.</li>
        </ul>`
      },
      {
        titre: "Répondre en JSON",
        html: code(String.raw`
void hData() {
  char j[128];
  snprintf(j, sizeof(j), "{\"t\":%.2f,\"pct\":%.2f,\"actif\":%s}",
           temp, sortie, actif ? "true" : "false");
  httpd.send(200, "application/json", j);
}
`) + `<p><code>send(code, type, contenu)</code>. Lire un paramètre comme <code>/set?v=5</code> : <code>httpd.hasArg("v")</code> puis <code>httpd.arg("v").toInt()</code>.</p>`
      },
      {
        titre: "Servir un fichier",
        html: code(String.raw`
void hFichier() {
  String f = httpd.uri();
  if (f.endsWith("/")) f += "index.html";
  if (!LittleFS.exists(f)) { httpd.send(404, "text/plain", "404"); return; }
  String type = f.endsWith(".html") ? "text/html"
              : f.endsWith(".css") ? "text/css"
              : f.endsWith(".js") ? "application/javascript" : "text/plain";
  File file = LittleFS.open(f, "r");
  httpd.streamFile(file, type);
  file.close();
}
`)
      },
      {
        titre: "La page qui se met à jour toute seule",
        html: `<p>Consigne du TP2 : les valeurs changent <b>au moins une fois par seconde</b> sans rafraîchir la page.</p>` + code(String.raw`
<meta charset="utf-8">
<span id="t"></span> <button id="b">On/Off</button>
<script>
const maj = () => fetch('/data').then(r => r.json())
  .then(d => { document.getElementById('t').textContent = d.t; });
document.getElementById('b').onclick = () => fetch('/toggle').then(maj);
setInterval(maj, 1000);
</script>
`)
      }
    ]
  },
  {
    titre: "MQTT",
    resume: "Broker, topics, QoS, PubSubClient",
    sections: [
      {
        titre: "Comment ça marche",
        html: `<ul>
          <li>Les clients ne se parlent pas directement : ils passent par un <b>broker</b> (au TP3 : <b>Mosquitto</b> sur le Raspberry Pi avec Home Assistant).</li>
          <li>Un client <b>publie</b> (publish) un message dans un <b>topic</b>. Les clients <b>abonnés</b> (subscribe) à ce topic le reçoivent.</li>
          <li>Ça roule sur <b>TCP</b>, port <b>1883</b>.</li>
        </ul>`
      },
      {
        titre: "Les mots à connaître",
        html: `<table>
          <tr><th>Mot</th><th>Sens</th></tr>
          <tr><td>QoS 0</td><td>Au plus une fois</td></tr>
          <tr><td>QoS 1</td><td>Au moins une fois</td></tr>
          <tr><td>QoS 2</td><td>Exactement une fois</td></tr>
          <tr><td>Retained</td><td>Le broker garde le dernier message du topic</td></tr>
          <tr><td>Last will</td><td>Message envoyé par le broker si le client tombe</td></tr>
          <tr><td><code>+</code></td><td>Joker pour <b>un</b> niveau : <code>yogourt/+</code></td></tr>
          <tr><td><code>#</code></td><td>Joker pour <b>tout le reste</b> : <code>yogourt/#</code></td></tr>
        </table>`
      },
      {
        titre: "PubSubClient sur l'ESP",
        html: code(String.raw`
WiFiClient wc;
PubSubClient mqtt(wc);

void onMsg(char *topic, byte *p, unsigned int n) {
  String m;
  for (unsigned int i = 0; i < n; i++) m += (char)p[i];  // pas de \0 !
  if (m == "on") setActif(true);
  else if (m == "off") setActif(false);
}
void gererMqtt() {
  if (mqtt.connected()) { mqtt.loop(); return; }
  if (WiFi.status() != WL_CONNECTED || millis() - tMqtt < 5000) return;
  tMqtt = millis();
  if (mqtt.connect("monId", "pi", "pi"))      // id UNIQUE, user, mdp
    mqtt.subscribe("yogourt/control");        // a chaque reconnexion
  else Serial.println(mqtt.state());
}

// dans setup()
mqtt.setServer("172.16.0.70", 1883);   // IP du broker
mqtt.setCallback(onMsg);
`) + `<ul>
          <li>Le message reçu <b>n'a pas de <code>\\0</code></b> à la fin : on le reconstruit caractère par caractère avec <code>n</code>.</li>
          <li><code>connect(id, user, mdp)</code> : l'exemple de la librairie a seulement l'id; au TP3 on ajoute <b>pi / pi</b>.</li>
          <li>L'id du client doit être <b>unique</b>.</li>
          <li>Il faut se <b>réabonner à chaque reconnexion</b>.</li>
          <li>Reconnexion aux 5 secondes avec <code>millis()</code>, sans bloquer.</li>
        </ul>`
      },
      {
        titre: "Les codes de mqtt.state()",
        html: `<table>
          <tr><th>Code</th><th>Sens</th></tr>
          <tr><td>-4</td><td>Timeout</td></tr>
          <tr><td>-2</td><td>Serveur injoignable (mauvaise IP ou pas le même réseau)</td></tr>
          <tr><td>4</td><td>Mauvais user ou mot de passe</td></tr>
          <tr><td>5</td><td>Non autorisé</td></tr>
        </table>`
      }
    ]
  },
  {
    titre: "TCP, UDP et HTTP",
    resume: "Les protocoles haut niveau",
    sections: [
      {
        titre: "TCP vs UDP",
        html: `<table>
          <tr><th></th><th>TCP</th><th>UDP</th></tr>
          <tr><td>Connexion</td><td>Oui</td><td>Non</td></tr>
          <tr><td>Ordre et livraison</td><td>Garantis, fiable</td><td>Pas garantis, pertes possibles</td></tr>
          <tr><td>Vitesse</td><td>Plus lent</td><td>Plus rapide</td></tr>
        </table>
        <p>MQTT et HTTP roulent sur <b>TCP</b>.</p>`
      },
      {
        titre: "HTTP",
        html: `<p>Modèle <b>requête / réponse</b> : le navigateur demande, le serveur répond. Le serveur ne peut pas envoyer de lui-même : c'est pour ça que la page fait <code>fetch</code> chaque seconde.</p>
        <ul>
          <li><b>200</b> : OK</li>
          <li><b>404</b> : introuvable</li>
          <li><b>500</b> : erreur du serveur</li>
        </ul>
        <div class="retenir"><b>HTTP</b> = je demande quand je veux une info. <b>MQTT</b> = je m'abonne et je reçois quand quelqu'un publie.</div>`
      }
    ]
  },
  {
    titre: "Une loop qui ne bloque jamais",
    resume: "millis(), plusieurs tâches, petits extras",
    sections: [
      {
        titre: "Un « avant » par tâche",
        html: `<p><code>delay()</code> bloque tout. <code>millis()</code> donne le temps écoulé sans bloquer. Chaque tâche garde le moment où elle a roulé la dernière fois.</p>` + code(String.raw`
unsigned long tLec = 0, tTick = 0;

void loop() {
  unsigned long now = millis();
  if (now - tLec >= 200) { tLec = now; /* lire A0 */ }
  if (now - tTick >= 1000) { tTick = now; /* calcul + PID + affichage */ }
  httpd.handleClient();
  gererMqtt();
}
`)
      },
      {
        titre: "Afficher hh:mm:ss",
        html: code(String.raw`
void hms(char *b, size_t n, unsigned long s) {
  snprintf(b, n, "%02lu:%02lu:%02lu", s / 3600, s / 60 % 60, s % 60);
}
`) + `<p>Ça sert pour « depuis combien de temps la température est entre 41 et 45 °C » (TP2).</p>`
      },
      {
        titre: "Min et max des dernières minutes",
        html: `<p>Un <b>tableau circulaire</b> de 300 cases (5 minutes à 1 valeur par seconde). Pour 2 minutes, on regarde les 120 dernières.</p>` + code(String.raw`
float h[300]; int idx = 0, cnt = 0;
void ajout(float t) { h[idx] = t; idx = (idx + 1) % 300; if (cnt < 300) cnt++; }
void minMax(int n, float &mn, float &mx) {
  n = min(n, cnt); mn = 999; mx = -999;
  for (int i = 1; i <= n; i++) {
    float t = h[(idx - i + 300) % 300];
    mn = min(mn, t); mx = max(mx, t);
  }
}
`)
      }
    ]
  },
  {
    titre: "Rappels de la mi-session",
    resume: "Ohm, diviseur, Arduino de base",
    sections: [
      {
        titre: "Électricité",
        html: `<ul>
          <li><b>V = I × R</b> · <b>P = V × I</b> · <b>E = P × t</b> (kWh)</li>
          <li><b>Diviseur de tension</b> : Vout = Vin × R2 / (R1 + R2). Vout est toujours entre 0 et Vin.</li>
          <li>Tous les modules partagent la même <b>masse (GND)</b>.</li>
        </ul>`
      },
      {
        titre: "Arduino",
        html: `<ul>
          <li><code>setup()</code> roule une fois, <code>loop()</code> en boucle.</li>
          <li><code>analogRead</code> → 0 à 1023 · <code>map(val, 0, 1023, 0, 100)</code></li>
          <li><code>analogWrite(pin, 0-255)</code> = PWM, pas un vrai signal analogique.</li>
          <li>Bouton avec <code>INPUT_PULLUP</code> : relâché HIGH, appuyé LOW. Rebond de 10 à 20 ms à ignorer.</li>
        </ul>`
      }
    ]
  }
];

const vraiFaux = [
  {
    phrase: "En mode point d'accès (AP), l'ESP8266 se connecte au wifi du cégep.",
    reponse: false,
    pourquoi: "En AP, l'ESP crée son propre réseau (IP 192.168.4.1). C'est en mode STA (client) qu'il se connecte à un réseau existant."
  },
  {
    phrase: "En mode AP, le mot de passe du réseau de l'ESP doit avoir au moins 8 caractères.",
    reponse: true,
    pourquoi: "C'est écrit sur ta feuille : mot de passe minimum 8 caractères."
  },
  {
    phrase: "Par défaut, la sortie de la librairie PID va de 0 à 100.",
    reponse: false,
    pourquoi: "Par défaut c'est 0 à 255. On fait SetOutputLimits(0, 100) pour avoir un pourcentage."
  },
  {
    phrase: "Si on oublie pid.SetMode(AUTOMATIC), pid.Compute() ne fait rien.",
    reponse: true,
    pourquoi: "Le PID démarre en mode manuel. Sans AUTOMATIC, Compute ne calcule pas de nouvelle sortie."
  },
  {
    phrase: "Si Kp est trop élevé, la température risque d'osciller autour de la cible.",
    reponse: true,
    pourquoi: "Kp réagit fort à l'erreur actuelle : trop haut, ça dépasse d'un bord puis de l'autre."
  },
  {
    phrase: "Le terme Kd sert à éliminer l'écart qui reste quand la température est presque à la cible.",
    reponse: false,
    pourquoi: "C'est Ki (l'erreur accumulée). Kd regarde la vitesse de changement et freine."
  },
  {
    phrase: "Avec un cycle de 1 seconde et une sortie de 30 %, le relais est activé 300 ms puis désactivé 700 ms.",
    reponse: true,
    pourquoi: "C'est l'exemple exact du TP2."
  },
  {
    phrase: "Appeler analogRead à chaque tour de loop sur l'ESP8266 ne pose aucun problème.",
    reponse: false,
    pourquoi: "Ça peut faire décrocher le wifi ou l'empêcher de marcher. On lit aux 200 ms, par exemple."
  },
  {
    phrase: "Un delay(1000) dans loop empêche le serveur web de répondre pendant une seconde.",
    reponse: true,
    pourquoi: "delay bloque tout, y compris handleClient et mqtt.loop. On utilise millis()."
  },
  {
    phrase: "Pour mettre index.html sur l'ESP, le Upload normal du code suffit.",
    reponse: false,
    pourquoi: "Les fichiers de data/ demandent Build puis Upload Filesystem Image, en plus du Upload du code."
  },
  {
    phrase: "La logique du NodeMCU fonctionne en 5 V, comme l'Arduino Uno.",
    reponse: false,
    pourquoi: "Le NodeMCU est en 3.3 V."
  },
  {
    phrase: "Sur le NodeMCU, LED_BUILTIN s'allume avec digitalWrite(LED_BUILTIN, LOW).",
    reponse: true,
    pourquoi: "Elle est inversée : LOW = allumée."
  },
  {
    phrase: "MQTT utilise le port 1883 par défaut.",
    reponse: true,
    pourquoi: "C'est le port du broker Mosquitto au TP3."
  },
  {
    phrase: "Avec MQTT, l'ESP envoie ses messages directement au client qui les lit.",
    reponse: false,
    pourquoi: "Tout passe par le broker. Le client publie dans un topic, le broker le transmet aux abonnés."
  },
  {
    phrase: "QoS 2 garantit que le message arrive exactement une fois.",
    reponse: true,
    pourquoi: "QoS 0 = au plus une fois, 1 = au moins une fois, 2 = exactement une fois."
  },
  {
    phrase: "Le joker # remplace un seul niveau de topic.",
    reponse: false,
    pourquoi: "# remplace tout le reste. C'est + qui remplace un seul niveau."
  },
  {
    phrase: "Un message retained est gardé par le broker et envoyé aux nouveaux abonnés.",
    reponse: true,
    pourquoi: "Le broker garde le dernier message retained du topic."
  },
  {
    phrase: "Après une reconnexion au broker, l'ESP reste abonné automatiquement à ses anciens topics.",
    reponse: false,
    pourquoi: "Ta feuille le dit : il faut refaire subscribe à chaque reconnexion."
  },
  {
    phrase: "Le message reçu dans le callback MQTT se termine par \\0, on peut donc l'utiliser directement comme une chaîne.",
    reponse: false,
    pourquoi: "Il n'y a pas de \\0. On reconstruit le message avec la longueur n reçue."
  },
  {
    phrase: "mqtt.state() qui retourne 4 veut dire un mauvais nom d'usager ou mot de passe.",
    reponse: true,
    pourquoi: "-4 = timeout, -2 = serveur injoignable, 4 = mauvais user/mdp, 5 = non autorisé."
  },
  {
    phrase: "UDP garantit l'ordre et la livraison des paquets.",
    reponse: false,
    pourquoi: "C'est TCP. UDP est sans connexion, plus rapide, mais il peut perdre des paquets."
  },
  {
    phrase: "Le code HTTP 404 veut dire une erreur du serveur.",
    reponse: false,
    pourquoi: "404 = introuvable. L'erreur du serveur, c'est 500."
  },
  {
    phrase: "Sur l'ESP8266, il faut appeler EEPROM.commit() pour que l'écriture soit vraiment sauvegardée.",
    reponse: true,
    pourquoi: "Et EEPROM.begin(512) avant. C'est différent du Uno."
  },
  {
    phrase: "Le dashboard Home Assistant sera évalué à l'examen final.",
    reponse: false,
    pourquoi: "Le TP3 dit que cette partie a été abrogée et ne sera évaluée ni dans le TP ni à l'examen final."
  }
];

const situations = [
  {
    contexte: "Ta page web affiche la température, mais il faut rafraîchir à la main pour voir la nouvelle valeur.",
    question: "Qu'est-ce qui manque ?",
    choix: [
      { texte: "Un setInterval qui fait fetch('/data') chaque seconde et met à jour la page", bon: true, pourquoi: "La page va chercher les valeurs elle-même, sans rafraîchir (consigne du TP2)." },
      { texte: "Un delay(1000) dans loop pour laisser le temps à la page", pourquoi: "Ça bloque le serveur web au lieu d'aider." },
      { texte: "Un httpd.send toutes les secondes depuis l'ESP", pourquoi: "En HTTP, le serveur ne peut pas envoyer de lui-même : c'est le navigateur qui demande." },
      { texte: "Mettre la page dans data/ au lieu du code", pourquoi: "Ça change où la page est rangée, pas sa mise à jour." }
    ],
    aRetenir: "HTTP = requête / réponse. La page doit redemander chaque seconde."
  },
  {
    contexte: "Ton ESP affiche <code>-2</code> en boucle sur le moniteur série quand il essaie de se connecter au broker MQTT.",
    question: "Quelle est la cause la plus probable ?",
    choix: [
      { texte: "Mauvaise IP du broker, ou l'ESP n'est pas sur le même réseau que le Raspberry Pi", bon: true, pourquoi: "-2 = serveur injoignable." },
      { texte: "Mauvais nom d'usager ou mot de passe", pourquoi: "Ce serait 4." },
      { texte: "Le topic yogourt/control n'existe pas", pourquoi: "Un topic n'a pas besoin d'exister d'avance, et ce n'est pas une erreur de connexion." },
      { texte: "Le PID n'est pas en mode AUTOMATIC", pourquoi: "Ça n'a rien à voir avec la connexion MQTT." }
    ],
    aRetenir: "-4 timeout · -2 injoignable · 4 mauvais user/mdp · 5 non autorisé."
  },
  {
    contexte: "Le PID calcule une sortie de <b>45 %</b>. Ton cycle de relais dure <b>1 seconde</b>.",
    question: "Que fait le relais ?",
    choix: [
      { texte: "ON pendant 450 ms, OFF pendant 550 ms, à chaque seconde", bon: true, pourquoi: "On chauffe la portion du cycle égale au pourcentage." },
      { texte: "Il reste à 45 % de sa puissance tout le temps", pourquoi: "Un relais est ouvert ou fermé, il n'a pas de « demi-puissance »." },
      { texte: "ON pendant 45 secondes, puis OFF", pourquoi: "Le cycle est de 1 seconde, pas de 100 secondes." },
      { texte: "analogWrite(D1, 45)", pourquoi: "Le PWM est trop rapide pour un relais mécanique, et 45 sur 255 ne fait pas 45 %." }
    ],
    aRetenir: "Sortie × 10 = millisecondes ON par cycle de 1000 ms."
  },
  {
    contexte: "La température monte bien, mais elle dépasse la cible, redescend sous la cible, remonte au-dessus… elle ne se stabilise jamais.",
    question: "Quel réglage essaies-tu en premier ?",
    choix: [
      { texte: "Baisser Kp", bon: true, pourquoi: "Kp trop haut réagit trop fort et fait osciller." },
      { texte: "Monter Ki", pourquoi: "Plus de Ki fait dépasser encore plus." },
      { texte: "Mettre Kd à 0", pourquoi: "Kd freine : l'enlever empire souvent les oscillations." },
      { texte: "Changer la cible à 45 °C", pourquoi: "Ça déplace le problème sans le régler." }
    ],
    aRetenir: "Kp trop haut → oscille · Ki trop haut → dépasse · Kd trop haut → sensible au bruit."
  },
  {
    contexte: "La température se stabilise, mais toujours à <b>41,5 °C</b> au lieu de 43 °C.",
    question: "Quel terme aide à éliminer cet écart qui reste ?",
    choix: [
      { texte: "Ki", bon: true, pourquoi: "Ki accumule l'erreur dans le temps et pousse jusqu'à ce que l'écart disparaisse." },
      { texte: "Kd", pourquoi: "Kd regarde la vitesse de changement. Ici la température ne bouge plus." },
      { texte: "Augmenter SetSampleTime", pourquoi: "Ça calcule moins souvent, ça ne règle pas l'écart." },
      { texte: "Mettre la sortie de 0 à 255", pourquoi: "Ça change l'échelle, pas l'écart." }
    ],
    aRetenir: "Ki = erreur accumulée, élimine l'écart restant."
  },
  {
    contexte: "Ton ESP reçoit le message <b>on</b> sur <code>yogourt/control</code>, mais ta comparaison <code>m == \"on\"</code> ne marche jamais.",
    question: "Quelle est l'erreur probable ?",
    choix: [
      { texte: "Le message a été converti en chaîne sans tenir compte de la longueur n (il n'y a pas de \\0)", bon: true, pourquoi: "On reconstruit le message caractère par caractère avec n." },
      { texte: "Il faut publier au lieu de s'abonner", pourquoi: "Pour recevoir, on s'abonne. C'est déjà le cas." },
      { texte: "Le port doit être 80", pourquoi: "80 c'est HTTP. MQTT c'est 1883, et le message arrive déjà." },
      { texte: "Il faut utiliser QoS 2", pourquoi: "Le message arrive; c'est la lecture qui est mauvaise." }
    ],
    aRetenir: "for (i &lt; n) m += (char)p[i];"
  },
  {
    contexte: "Tout marche au début, mais après que le Raspberry Pi redémarre, l'ESP se reconnecte et ne réagit plus aux messages on/off.",
    question: "Pourquoi ?",
    choix: [
      { texte: "Le subscribe est fait seulement une fois dans setup, pas à chaque reconnexion", bon: true, pourquoi: "Après une reconnexion, il faut se réabonner." },
      { texte: "Le PID est passé en mode MANUAL", pourquoi: "Ce n'est pas lié au redémarrage du broker." },
      { texte: "Le message doit être retained", pourquoi: "Ça aide pour le dernier message, mais l'ESP n'est même plus abonné." },
      { texte: "L'ESP doit repasser en mode AP", pourquoi: "En AP, il ne serait plus sur le réseau du broker." }
    ],
    aRetenir: "Subscribe dans le if (mqtt.connect(...)), à chaque reconnexion."
  },
  {
    contexte: "Depuis que tu lis A0 à chaque tour de loop, la page web de l'ESP ne s'ouvre presque plus et le wifi coupe.",
    question: "Que fais-tu ?",
    choix: [
      { texte: "Lire A0 moins souvent (aux 200 ms) et faire la moyenne", bon: true, pourquoi: "C'est le problème connu de l'ESP8266 décrit au TP2." },
      { texte: "Ajouter delay(1000) dans loop", pourquoi: "Ça bloque le serveur web : encore pire." },
      { texte: "Passer de AP à STA", pourquoi: "Le problème vient de analogRead, pas du mode wifi." },
      { texte: "Changer la thermistance de pin pour D3", pourquoi: "A0 est la seule entrée analogique, et D3 est à éviter." }
    ],
    aRetenir: "analogRead trop fréquent = wifi qui coupe."
  },
  {
    contexte: "Ta page index.html est dans <code>data/</code>, le code est téléversé, mais l'ESP répond <b>404</b> quand tu ouvres sa page.",
    question: "Qu'est-ce qui manque le plus probablement ?",
    choix: [
      { texte: "Upload Filesystem Image n'a pas été fait", bon: true, pourquoi: "Les fichiers de data/ ne sont pas envoyés avec le code." },
      { texte: "httpd.on(\"/data\", hData)", pourquoi: "Ça sert pour le JSON, pas pour la page." },
      { texte: "Le port doit être 1883", pourquoi: "1883 c'est MQTT. Le web est sur 80." },
      { texte: "Il faut un fichier par route", pourquoi: "onNotFound sert les fichiers; il faut juste qu'ils soient sur l'ESP." }
    ],
    aRetenir: "data/ → Build → Upload Filesystem Image."
  },
  {
    contexte: "Tu veux recevoir tous les messages qui commencent par <code>yogourt/</code> (temp, control, et n'importe quel sous-topic).",
    question: "À quoi t'abonnes-tu ?",
    choix: [
      { texte: "yogourt/#", bon: true, pourquoi: "# prend tout le reste, peu importe le nombre de niveaux." },
      { texte: "yogourt/+", pourquoi: "+ prend un seul niveau : yogourt/a/b ne passerait pas." },
      { texte: "yogourt/*", pourquoi: "* n'est pas un joker MQTT." },
      { texte: "#/yogourt", pourquoi: "# doit être à la fin du topic." }
    ],
    aRetenir: "+ = un niveau · # = tout le reste."
  },
  {
    contexte: "À l'examen, tu n'as pas Internet. PlatformIO plante avec <code>HTTPClientError</code> au Build.",
    question: "Que fais-tu ?",
    choix: [
      { texte: "Enlever lib_deps du platformio.ini (les librairies sont installées globalement)", bon: true, pourquoi: "C'est l'astuce sur ta feuille." },
      { texte: "Changer monitor_speed", pourquoi: "Ça touche juste le moniteur série." },
      { texte: "Enlever board_build.filesystem", pourquoi: "Tu perdrais LittleFS sans régler l'erreur." },
      { texte: "Passer l'ESP en mode AP", pourquoi: "C'est l'ordi qui n'a pas Internet, pas l'ESP." }
    ],
    aRetenir: "Hors ligne : enlever lib_deps."
  },
  {
    contexte: "Le client veut pouvoir couper le chauffage de la yogourtière depuis la page web <b>et</b> depuis MQTT.",
    question: "Quelle est la meilleure façon de l'écrire ?",
    choix: [
      { texte: "Une seule fonction setActif(bool) appelée par la route /toggle et par le callback MQTT", bon: true, pourquoi: "Un seul endroit change le mode du PID et met la sortie à 0." },
      { texte: "Mettre digitalWrite(D1, LOW) dans les deux", pourquoi: "Au prochain tour de loop, le relais se rallume." },
      { texte: "Débrancher le broker", pourquoi: "Ça coupe MQTT, pas le chauffage." },
      { texte: "Mettre la cible à 0 °C", pourquoi: "Ça marche peut-être, mais ce n'est pas un vrai on/off et l'état n'est plus clair." }
    ],
    aRetenir: "setActif : SetMode(AUTOMATIC ou MANUAL) et sortie = 0 si arrêté."
  }
];

const developpement = [
  {
    question: "Explique le rôle de Kp, Ki et Kd dans un PID, et ce qui arrive quand chacun est trop élevé.",
    points: ["Kp : erreur actuelle, trop haut → oscille", "Ki : erreur accumulée, élimine l'écart restant, trop haut → dépasse", "Kd : vitesse de changement, freine, trop haut → sensible au bruit", "Le but : atteindre et garder la cible (43 °C)"],
    reponse: `<p>Le PID corrige l'écart entre la mesure et la cible.</p>
    <p><b>Kp</b> réagit à l'erreur actuelle : plus on est loin, plus on chauffe. Trop haut, la température oscille.</p>
    <p><b>Ki</b> additionne l'erreur dans le temps et élimine l'écart qui reste. Trop haut, on dépasse la cible.</p>
    <p><b>Kd</b> regarde à quelle vitesse l'erreur change et freine avant d'arriver. Trop haut, il réagit au bruit de la mesure.</p>`
  },
  {
    question: "Comment contrôler un élément chauffant avec un relais à partir du pourcentage calculé par le PID ?",
    points: ["Le relais est ON ou OFF seulement", "Cycle fixe (1 s)", "Temps ON = pourcentage du cycle", "Exemple : 30 % → 300 ms ON, 700 ms OFF", "Avec millis(), sans delay"],
    reponse: `<p>Un relais ne peut pas chauffer « à moitié ». On découpe le temps en cycles fixes de 1 seconde et on garde le relais fermé pendant le pourcentage du cycle. À 30 %, il est activé 300 ms et désactivé 700 ms.</p>
    <p>On le fait avec <code>millis()</code> pour ne pas bloquer la boucle : <code>on = now - debutCycle &lt; sortie * 10</code>.</p>`
  },
  {
    question: "Explique le fonctionnement de MQTT (broker, topics, publish/subscribe) avec l'exemple de la yogourtière.",
    points: ["Broker au centre (Mosquitto sur le Raspberry Pi)", "Publish dans un topic, subscribe pour recevoir", "yogourt/temp : l'ESP publie chaque seconde", "yogourt/control : l'ESP est abonné, on/off", "TCP, port 1883"],
    reponse: `<p>MQTT est un protocole publish/subscribe sur TCP (port 1883). Les clients ne se parlent pas directement : ils passent par un <b>broker</b>, ici Mosquitto sur le Raspberry Pi.</p>
    <p>La yogourtière <b>publie</b> la température dans <code>yogourt/temp</code> chaque seconde. Un autre client (ex. MQTTX) s'abonne à ce topic pour la voir.</p>
    <p>La yogourtière est <b>abonnée</b> à <code>yogourt/control</code> : quand un client y publie <b>off</b>, elle arrête de chauffer; <b>on</b>, elle recommence.</p>`
  },
  {
    question: "Quelle est la différence entre le mode AP et le mode STA de l'ESP8266 ? Quand utiliser chacun ?",
    points: ["AP : l'ESP crée son réseau (192.168.4.1)", "STA : l'ESP rejoint un réseau existant", "AP au TP2 : on se connecte directement à la yogourtière", "STA au TP3 : même réseau que le broker"],
    reponse: `<p>En <b>AP</b> (point d'accès), l'ESP crée son propre réseau wifi; on s'y connecte et sa page est à 192.168.4.1. Pratique quand il n'y a pas de réseau (TP2).</p>
    <p>En <b>STA</b> (client), l'ESP se connecte à un réseau existant et reçoit une IP. Il faut ça pour joindre d'autres appareils du réseau, comme le broker MQTT sur le Raspberry Pi (TP3).</p>`
  },
  {
    question: "TCP vs UDP, et HTTP vs MQTT : compare-les.",
    points: ["TCP : connexion, ordre, fiable", "UDP : sans connexion, rapide, pertes possibles", "HTTP : requête/réponse, le client demande", "MQTT : publish/subscribe par un broker", "HTTP et MQTT roulent sur TCP"],
    reponse: `<table>
      <tr><th></th><th>Idée</th></tr>
      <tr><td>TCP</td><td>Avec connexion, ordre et livraison garantis</td></tr>
      <tr><td>UDP</td><td>Sans connexion, plus rapide, pertes possibles</td></tr>
      <tr><td>HTTP</td><td>Requête/réponse : le client demande (la page fait fetch chaque seconde)</td></tr>
      <tr><td>MQTT</td><td>Publish/subscribe par un broker : on reçoit quand quelqu'un publie</td></tr>
    </table>
    <p>HTTP et MQTT roulent tous les deux sur TCP.</p>`
  },
  {
    question: "Pourquoi faut-il éviter delay() dans la loop de l'ESP8266 ? Comment faire plusieurs tâches à des rythmes différents ?",
    points: ["delay bloque tout", "Le web (handleClient) et MQTT (mqtt.loop) arrêtent de répondre", "millis() ne bloque pas", "Une variable « avant » par tâche", "Exemple : lecture aux 200 ms, calcul chaque seconde"],
    reponse: `<p><code>delay()</code> arrête tout le programme : pendant ce temps, <code>httpd.handleClient()</code> et <code>mqtt.loop()</code> ne roulent pas, donc la page et MQTT ne répondent plus.</p>
    <p>On utilise <code>millis()</code> avec une variable par tâche : <code>if (now - tLec &gt;= 200) { tLec = now; ... }</code> pour lire A0 aux 200 ms, et une autre pour le calcul aux 1000 ms.</p>`
  }
];

const cas = {
  enonce: `<p>Tu dois coder la <b>yogourtière</b> : un NodeMCU (ESP8266) contrôle le chauffage d'une mijoteuse.</p>
  <ul>
    <li>Relais sur <b>D1</b>, thermistance sur <b>A0</b> (3.3V et GND).</li>
    <li>Atteindre et garder <b>43 °C</b> avec la librairie PID, relais en intermittence.</li>
    <li>Une page web qui se met à jour chaque seconde, avec un bouton on/off.</li>
    <li>Une ligne par seconde sur le port série : température et % séparés par <code>\\t\\t</code>.</li>
    <li>MQTT : publier dans <code>yogourt/temp</code> chaque seconde, écouter <code>yogourt/control</code> (on/off).</li>
    <li>Jamais plus de <b>50 °C</b>.</li>
  </ul>`,
  etapes: [
    {
      partie: "Le wifi",
      question: "Pour que l'ESP joigne le broker MQTT sur le Raspberry Pi, quel mode wifi prends-tu ?",
      choix: [
        { texte: "WIFI_STA avec WiFi.begin(ssid, mdp)", bon: true, pourquoi: "L'ESP doit être sur le même réseau que le Raspberry Pi." },
        { texte: "WIFI_AP avec WiFi.softAP(ssid, mdp)", pourquoi: "En AP, l'ESP est seul sur son réseau et ne voit pas le broker." },
        { texte: "Pas besoin de wifi, MQTT passe par le câble USB", pourquoi: "Le câble USB sert au téléversement et au moniteur série." },
        { texte: "Les deux en même temps obligatoirement", pourquoi: "Le TP3 demande de passer d'AP à STA." }
      ]
    },
    {
      partie: "La lecture",
      question: "Comment lis-tu la température ?",
      choix: [
        { texte: "analogRead(A0) aux 200 ms, moyenne chaque seconde, puis la formule de la thermistance", bon: true, pourquoi: "On lisse le bruit sans faire décrocher le wifi." },
        { texte: "analogRead(A0) à chaque tour de loop", pourquoi: "Trop souvent : le wifi décroche." },
        { texte: "digitalRead(A0)", pourquoi: "Ça donne seulement 0 ou 1." },
        { texte: "analogRead(D1)", pourquoi: "D1 est le relais. La sonde est sur A0." }
      ]
    },
    {
      partie: "Le PID",
      question: "Qu'est-ce qui doit être dans setup() pour le PID ?",
      choix: [
        { texte: "SetOutputLimits(0, 100), SetSampleTime(1000) et SetMode(AUTOMATIC)", bon: true, pourquoi: "Un pourcentage, un calcul par seconde, et AUTOMATIC sinon Compute ne fait rien." },
        { texte: "Seulement pid.Compute()", pourquoi: "Compute va dans loop, et sans AUTOMATIC il ne fait rien." },
        { texte: "SetMode(MANUAL) pour commencer prudemment", pourquoi: "En MANUAL, la sortie ne change jamais." },
        { texte: "Rien, la librairie se configure toute seule", pourquoi: "La sortie serait de 0 à 255 et le PID en manuel." }
      ]
    },
    {
      partie: "Le relais",
      question: "Quelle ligne décide si le relais est allumé ?",
      choix: [
        { texte: "on = actif &amp;&amp; temp &lt; 48 &amp;&amp; now - tFen &lt; sortie * 10", bon: true, pourquoi: "Chauffage permis, sécurité sous 50 °C, et le bon % du cycle de 1 s." },
        { texte: "on = sortie > 50", pourquoi: "C'est tout ou rien, pas de l'intermittence." },
        { texte: "analogWrite(D1, sortie)", pourquoi: "Un relais n'est pas fait pour le PWM." },
        { texte: "on = temp < 43", pourquoi: "C'est un thermostat simple, pas le PID demandé." }
      ]
    },
    {
      partie: "Le web",
      question: "Comment la page reçoit-elle les valeurs ?",
      choix: [
        { texte: "Une route /data qui répond en JSON, et la page fait fetch chaque seconde", bon: true, pourquoi: "C'est ce que montrent hData et le setInterval de ta feuille." },
        { texte: "L'ESP envoie la page complète chaque seconde", pourquoi: "En HTTP, le serveur ne pousse rien de lui-même." },
        { texte: "La page lit le moniteur série", pourquoi: "Le navigateur n'a pas accès au port série." },
        { texte: "La page s'abonne à yogourt/temp", pourquoi: "Ta page parle HTTP à l'ESP, pas MQTT." }
      ]
    },
    {
      partie: "MQTT",
      question: "Où mets-tu le subscribe à yogourt/control ?",
      choix: [
        { texte: "Juste après un mqtt.connect réussi, donc à chaque reconnexion", bon: true, pourquoi: "Sinon, après une coupure, l'ESP n'écoute plus." },
        { texte: "Une seule fois dans setup()", pourquoi: "Perdu à la première reconnexion." },
        { texte: "Dans le callback onMsg", pourquoi: "Le callback ne roule que si on est déjà abonné." },
        { texte: "Dans hData", pourquoi: "C'est la route web, elle ne roule que quand la page demande." }
      ]
    },
    {
      partie: "MQTT",
      question: "Avec quels paramètres te connectes-tu au broker ?",
      choix: [
        { texte: "mqtt.connect(\"monId\", \"pi\", \"pi\") : un id unique, puis usager et mot de passe", bon: true, pourquoi: "L'exemple de la librairie n'a que l'id; le TP3 demande pi/pi." },
        { texte: "mqtt.connect(\"monId\")", pourquoi: "Le broker refuse : il manque l'usager et le mot de passe (code 4 ou 5)." },
        { texte: "mqtt.connect(\"pi\", \"pi\")", pourquoi: "Le premier paramètre est l'id du client." },
        { texte: "mqtt.connect(\"172.16.0.70\", 1883)", pourquoi: "L'adresse va dans setServer, pas dans connect." }
      ]
    },
    {
      partie: "La loop",
      question: "Qu'est-ce qui doit rouler à chaque tour de loop ?",
      choix: [
        { texte: "httpd.handleClient() et la gestion MQTT (mqtt.loop ou reconnexion)", bon: true, pourquoi: "Sinon la page et MQTT ne répondent pas." },
        { texte: "pid.Compute() et Serial.printf à chaque tour", pourquoi: "Ça va dans le bloc d'une seconde." },
        { texte: "delay(1000) pour respecter le rythme d'une seconde", pourquoi: "Ça bloque le web et MQTT." },
        { texte: "WiFi.begin() pour rester connecté", pourquoi: "On se connecte une fois dans setup." }
      ]
    }
  ],
  corrige: code(String.raw`
void setup() {
  Serial.begin(115200);
  pinMode(D1, OUTPUT);
  WiFi.mode(WIFI_STA);
  WiFi.begin("ssid", "motdepasse");
  while (WiFi.status() != WL_CONNECTED) delay(500);
  Serial.println(WiFi.localIP());

  LittleFS.begin();
  httpd.on("/data", hData);
  httpd.on("/toggle", hToggle);
  httpd.onNotFound(hFichier);
  httpd.begin();
  mqtt.setServer("172.16.0.70", 1883);   // IP du broker
  mqtt.setCallback(onMsg);
  pid.SetOutputLimits(0, 100);           // defaut 0-255
  pid.SetSampleTime(1000);
  pid.SetMode(AUTOMATIC);                // sinon Compute ne fait rien
}

void loop() {
  unsigned long now = millis();
  if (now - tLec >= 200) { tLec = now; somme += analogRead(A0); nb++; }
  if (now - tTick >= 1000 && nb > 0) {
    tTick = now;
    temp = celsius((double)somme / nb); somme = nb = 0;
    pid.Compute();
    Serial.printf("%.2f\t\t%.2f\n", temp, sortie);
    if (mqtt.connected()) mqtt.publish("yogourt/temp", String(temp, 2).c_str());
  }
  while (now - tFen >= 1000) tFen += 1000;         // cycle relais 1 s
  bool on = actif && temp < 48 && now - tFen < sortie * 10; // 30% = 300 ms
  digitalWrite(D1, on);
  httpd.handleClient();
  gererMqtt();
}
`),
  verifier: [
    "Le wifi est en STA pour joindre le broker (en AP au TP2 sans MQTT).",
    "SetMode(AUTOMATIC) et SetOutputLimits(0, 100) sont dans setup.",
    "Aucun long delay dans loop.",
    "La température est publiée avec 2 décimales dans yogourt/temp chaque seconde.",
    "Le subscribe à yogourt/control est refait à chaque reconnexion.",
    "Le relais ne chauffe jamais si on est à 48 °C ou plus.",
    "handleClient() et la gestion MQTT roulent à chaque tour de loop."
  ]
};
