const fiches = [
  {
    titre: "Docker : images et containers",
    resume: "Image, container, standard OCI",
    sections: [
      {
        titre: "Image vs container",
        html: `<p>Une <b>image</b>, c'est le modèle : un ensemble de couches en lecture seule qui contient le code, les librairies et la config. On la construit avec un <b>Dockerfile</b>.</p>
        <p>Un <b>container</b>, c'est une image <b>qui roule</b>. On peut lancer plusieurs containers à partir de la même image.</p>
        <div class="retenir"><b>Image = la recette. Container = le plat servi.</b></div>`
      },
      {
        titre: "Le standard OCI",
        html: `<p>Les images construites avec Docker suivent le standard <b>OCI</b> (Open Container Initiative). Elles peuvent donc rouler ailleurs que dans Docker :</p>
        <ul>
          <li><b>containerd</b> (utilisé par Kubernetes)</li>
          <li><b>CRI-O</b></li>
          <li><b>Podman</b></li>
        </ul>
        <div class="contexte"><b>Piège d'examen :</b> « Une image Docker roule seulement dans Docker » → <b>Faux</b>.</div>
        <p>La vraie limite, c'est l'<b>architecture du processeur</b> : une image construite seulement pour ARM (ex. un Mac M1) ne roule pas sur un serveur x86 sans une version multi-architecture.</p>`
      }
    ]
  },
  {
    titre: "Kubernetes : Pods, déploiements et services",
    resume: "Pod, sidecar, Deployment, StatefulSet, Service, IP",
    sections: [
      {
        titre: "Le Pod",
        html: `<p>Le <b>Pod</b> est la <b>plus petite unité déployable</b> de Kubernetes. On ne déploie jamais un container tout seul : il est toujours dans un Pod.</p>
        <p>Un Pod peut contenir <b>plusieurs containers</b>. Ils partagent :</p>
        <ul>
          <li>la même adresse IP (ils se parlent par <b>localhost</b>);</li>
          <li>des volumes, s'ils sont montés dans les deux.</li>
        </ul>
        <p>C'est le patron <b>sidecar</b> : un container d'aide à côté du container principal (ex. un container qui envoie les logs, un proxy).</p>
        <div class="contexte"><b>Pièges d'examen :</b> « Plus petite unité = Pod » → <b>Vrai</b>. « Impossible d'avoir plusieurs containers dans un Pod » → <b>Faux</b>.</div>`
      },
      {
        titre: "Qui gère les Pods ?",
        html: `<table>
          <tr><th>Objet</th><th>À quoi ça sert</th></tr>
          <tr><td>Deployment</td><td>Pods <b>stateless</b> interchangeables. On choisit le nombre de répliques et Kubernetes les garde en vie.</td></tr>
          <tr><td>StatefulSet</td><td>Pods avec une <b>identité stable</b> (nom fixe, stockage à eux). Pour les bases de données.</td></tr>
        </table>`
      },
      {
        titre: "Le Service",
        html: `<p>Un Pod peut mourir et être recréé avec une <b>nouvelle adresse IP</b>. On ne peut donc pas se fier à l'IP d'un Pod.</p>
        <p>Le <b>Service</b> donne une <b>adresse stable</b> (et un nom DNS) devant un groupe de Pods et <b>répartit les requêtes</b> entre les répliques.</p>
        <p>Types de Service : <b>ClusterIP</b> (interne seulement, par défaut), <b>NodePort</b>, <b>LoadBalancer</b>.</p>`
      },
      {
        titre: "IP statique et bande statique",
        html: `<p>Kubernetes sépare la plage d'adresses des Services en deux bandes :</p>
        <ul>
          <li>la <b>bande statique</b> : le premier 16<sup>e</sup> de la plage (maximum 256 adresses), qu'on garde de préférence pour les IP qu'on assigne à la main;</li>
          <li>la <b>bande dynamique</b> : le reste, que Kubernetes donne automatiquement.</li>
        </ul>
        <p>Quand la bande dynamique est pleine, Kubernetes <b>pige aussi dans la bande statique</b>. Le risque de conflit est donc <b>plus faible</b>, mais <b>pas nul</b>.</p>
        <div class="contexte"><b>À valider avec tes notes :</b> ton résumé dit <b>Faux</b> pour « sans danger de conflit ». Si le prof a présenté la bande statique comme sécuritaire, la réponse attendue pourrait être Vrai.</div>`
      }
    ]
  },
  {
    titre: "Accéder à Kubernetes de l'extérieur",
    resume: "Port forward, NodePort, LoadBalancer, Ingress",
    sections: [
      {
        titre: "Le problème",
        html: `<p>Par défaut, rien à l'intérieur du cluster n'est joignable de l'extérieur. Il faut ouvrir une porte. L'examen demande <b>3 méthodes</b> avec <b>un avantage et un inconvénient</b> chacune. En voici 4 :</p>`
      },
      {
        titre: "Les 4 méthodes",
        html: `<table>
          <tr><th>Méthode</th><th>Avantage</th><th>Inconvénient</th></tr>
          <tr><td>Port forward</td><td>Très rapide, rien à déployer</td><td>Débogage seulement, pas « production ready »</td></tr>
          <tr><td>NodePort</td><td>Simple, marche sans fournisseur cloud</td><td>Ports limités (30000 à 32767) et il faut connaître l'IP d'un nœud</td></tr>
          <tr><td>LoadBalancer</td><td>Adresse externe stable, trafic réparti</td><td>Demande un fournisseur cloud; souvent un load balancer payant par service</td></tr>
          <tr><td>Ingress</td><td>Un seul point d'entrée pour plusieurs services, routage par URL, HTTPS</td><td>Demande un Ingress Controller et plus de config; surtout pour HTTP/HTTPS</td></tr>
        </table>
        <div class="retenir"><b>Truc :</b> l'Ingress n'est <b>pas</b> un type de Service. Il se place <b>devant</b> des Services et route selon l'URL.</div>`
      },
      {
        titre: "Lequel choisir ?",
        html: `<ul>
          <li>Tester un Pod une fois depuis ton portable → <b>port forward</b></li>
          <li>Lab sans cloud, un seul service → <b>NodePort</b></li>
          <li>Un service non-HTTP en production (ex. un jeu en TCP) → <b>LoadBalancer</b></li>
          <li>Plusieurs sites/API web sous un même domaine → <b>Ingress</b></li>
        </ul>`
      }
    ]
  },
  {
    titre: "Une base de données sur Kubernetes",
    resume: "StatefulSet, PV, PVC, Service, Secret",
    sections: [
      {
        titre: "Les éléments nécessaires",
        html: `<ol>
          <li><b>Le Pod de la BD</b>, géré par un <b>StatefulSet</b> (ou un Deployment à une seule réplique).</li>
          <li><b>Volume (PersistentVolume)</b> : le stockage qui <b>survit</b> au redémarrage du Pod.</li>
          <li><b>Volume Claim (PersistentVolumeClaim)</b> : la <b>demande</b> de stockage qui relie le Pod au volume.</li>
          <li><b>Service</b> : une adresse stable pour que les autres Pods joignent la BD.</li>
          <li><b>Secret</b> et <b>ConfigMap</b> : le mot de passe et la config (recommandés, mais absents du diagramme du corrigé).</li>
        </ol>`
      },
      {
        titre: "Pourquoi un volume ?",
        html: `<p>Le système de fichiers d'un container est <b>jetable</b> : si le Pod est recréé, tout ce qui a été écrit dedans disparaît. Sans volume persistant, ta BD perd ses données à chaque redémarrage.</p>
        <div class="contexte"><b>Piège :</b> un StatefulSet seul ne sauve pas les données. Il faut quand même un volume et un claim.</div>`
      }
    ]
  },
  {
    titre: "Kafka : topics, partitions et groupes",
    resume: "Groupes de consumers, offsets, partitions",
    sections: [
      {
        titre: "Le vocabulaire",
        html: `<ul>
          <li><b>Topic</b> : une catégorie de messages (ex. « commandes »).</li>
          <li><b>Partition</b> : un topic est coupé en partitions pour être lu en parallèle. L'ordre est garanti <b>dans</b> une partition, pas entre elles.</li>
          <li><b>Producer</b> : écrit les messages. <b>Consumer</b> : les lit.</li>
          <li><b>Offset</b> : la position de lecture. Chaque groupe garde <b>son propre</b> offset.</li>
          <li>Un message lu <b>ne disparaît pas</b> : Kafka le garde pendant la durée de rétention.</li>
        </ul>`
      },
      {
        titre: "Les groupes de consumers (question d'examen)",
        html: `<p><b>Plusieurs consumers dans le même groupe :</b> ils se <b>partagent</b> les partitions du topic. Chaque message va à <b>un seul</b> consumer du groupe. Ça sert à <b>répartir la charge</b>.</p>
        <p><b>2 consumers dans 2 groupes différents :</b> chaque groupe reçoit <b>tous</b> les messages et garde son propre offset. Ça sert quand <b>plusieurs services</b> ont besoin des mêmes données.</p>
        <p><b>Limite :</b> une partition est lue par <b>un seul consumer par groupe</b>. S'il y a plus de consumers que de partitions, les consumers en trop restent <b>inactifs</b>.</p>
        <div class="retenir"><b>Exemple :</b> topic à 3 partitions, groupe de 5 consumers → 3 travaillent, 2 attendent. Ajoute un 2<sup>e</sup> groupe → il reçoit lui aussi les 3 partitions au complet.</div>`
      }
    ]
  },
  {
    titre: "Appel API vs queue de messages",
    resume: "Quand utiliser l'un ou l'autre",
    sections: [
      {
        titre: "Comparaison",
        html: `<table>
          <tr><th></th><th>Appel API</th><th>Queue de messages</th></tr>
          <tr><td>Style</td><td>Synchrone : on attend la réponse</td><td>Asynchrone : on dépose et on continue</td></tr>
          <tr><td>Adresse</td><td>L'appelant doit trouver le service (un Service K8s devant)</td><td>Pas de découverte de service : les travailleurs <b>s'abonnent</b></td></tr>
          <tr><td>Pointes de charge</td><td>Le service peut être noyé</td><td>Les tâches attendent dans la queue</td></tr>
          <tr><td>Idéal pour</td><td>Requête qui demande une réponse tout de suite (ex. authentification)</td><td>Calculs longs, nombre de travailleurs qui varie (ex. IA)</td></tr>
        </table>`
      },
      {
        titre: "Comment justifier à l'examen",
        html: `<div class="dissert">« L'authentification communique par <b>appels API</b>, puisque ce pattern convient aux requêtes qui demandent une réponse. Les IA communiquent par <b>queue de messages</b>, puisque leur nombre de répliques est imprévisible : chaque travailleur s'abonne à la queue, donc pas de découverte de service. »</div>`
      }
    ]
  },
  {
    titre: "Monolithe, micro-services et stateless",
    resume: "Quand découper, pourquoi stateless",
    sections: [
      {
        titre: "On commence simple",
        html: `<p>Commencer un projet en mode distribué « au cas où », c'est une <b>mauvaise idée</b>. Le distribué ajoute beaucoup de complexité : réseau, déploiement, débogage, cohérence des données.</p>
        <p>On commence avec un <b>monolithe</b> bien organisé, puis on <b>extrait</b> ce que les <b>métriques</b> justifient (là où sont les pannes).</p>
        <div class="contexte"><b>Piège d'examen :</b> « Bonne idée de commencer en distribué » → <b>Faux</b>.</div>`
      },
      {
        titre: "Avantages et coûts des micro-services",
        html: `<table>
          <tr><th>Avantages</th><th>Coûts</th></tr>
          <tr><td>On réplique seulement la partie qui en a besoin</td><td>Latence réseau entre les services</td></tr>
          <tr><td>Une panne reste isolée</td><td>Débogage plus difficile</td></tr>
          <tr><td>Déploiements indépendants</td><td>Plus d'éléments à déployer et surveiller</td></tr>
        </table>`
      },
      {
        titre: "Stateless",
        html: `<p>Un service <b>stateless</b> ne garde rien en mémoire entre deux requêtes : l'état est dans une BD. N'importe quelle réplique peut répondre à n'importe quelle requête.</p>
        <div class="retenir">Stateless → on peut <b>augmenter le nombre de répliques</b> quand la charge monte.</div>`
      }
    ]
  },
  {
    titre: "MinMax",
    resume: "Profondeur vs fonction d'évaluation",
    sections: [
      {
        titre: "Le principe",
        html: `<p>MinMax explore l'arbre des coups possibles :</p>
        <ul>
          <li><b>MAX</b> (l'IA) choisit le coup qui donne le score le plus <b>haut</b>.</li>
          <li><b>MIN</b> (l'adversaire) choisit le coup qui donne le score le plus <b>bas</b>.</li>
          <li>Au bout de la profondeur choisie, une <b>fonction d'évaluation</b> donne un score au board.</li>
        </ul>
        <p>Chaque coup d'avance multiplie le nombre de positions à évaluer : le coût augmente <b>très vite</b> (exponentiel) avec la profondeur.</p>`
      },
      {
        titre: "Évaluation vs profondeur (question d'examen)",
        html: `<p>« Une excellente évaluation du board est <b>toujours</b> meilleure qu'une évaluation correcte sur plusieurs coups » → <b>Faux</b>.</p>
        <p>Le mot <b>« toujours »</b> est de trop. Regarder plusieurs coups d'avance révèle des menaces (une prise, un piège, un mat) que l'évaluation du board actuel peut manquer.</p>
        <div class="retenir">Les mots « toujours », « jamais », « impossible » dans un vrai ou faux = méfie-toi.</div>`
      }
    ]
  },
  {
    titre: "Cas pratique : le site d'échecs",
    resume: "Le corrigé officiel de la section 3",
    sections: [
      {
        titre: "Des pannes aux solutions",
        html: `<table>
          <tr><th>Pannes</th><th>Cause</th><th>Solution</th></tr>
          <tr><td>50 %</td><td>Trop d'utilisateurs de l'IA</td><td>Un micro-service par IA (3), plusieurs répliques, reliés par une queue de messages</td></tr>
          <tr><td>30 %</td><td>Trop de parties en ligne</td><td>Serveur principal allégé et stateless, donc réplicable</td></tr>
          <tr><td>20 %</td><td>Serveurs externes qui accaparent la BD</td><td>Micro-service d'authentification avec sa propre BD</td></tr>
        </table>
        <p style="font-size:13px;color:var(--gris)">Le lien pourcentages → solutions est déduit : le corrigé ne cite pas les pourcentages.</p>`
      },
      {
        titre: "Justifications à retenir",
        html: `<ul>
          <li><b>Stateless</b> : on peut ajouter des répliques quand la charge augmente.</li>
          <li><b>Authentification par appels API</b> : la requête attend une réponse. Service de type <b>LoadBalancer</b> pour répartir entre les répliques.</li>
          <li><b>IA par queue de messages</b> : nombre de répliques imprévisible, chaque travailleur s'abonne, pas de découverte de service.</li>
          <li><b>Réponse directe de l'IA au client</b> (optionnel) : allège le serveur principal quand rien n'est à sauvegarder (ex. analyse de partie).</li>
          <li><b>Deux BD</b> : si celle de l'authentification est surchargée, le reste fonctionne encore.</li>
        </ul>
        <a class="bouton" href="#corrige">Voir le diagramme du corrigé →</a>`
      }
    ]
  }
];

const vraiFaux = [
  {
    phrase: "Une image compilée à l'aide de Docker peut seulement rouler dans des containers Docker.",
    reponse: false,
    examen: true,
    pourquoi: "Les images suivent le standard OCI. Elles roulent aussi avec containerd, CRI-O ou Podman."
  },
  {
    phrase: "C'est une bonne idée de commencer un projet en mode distribué, en prévision d'une augmentation future du nombre d'utilisateurs.",
    reponse: false,
    examen: true,
    pourquoi: "Le distribué ajoute beaucoup de complexité. On commence simple, puis on extrait ce que les métriques justifient."
  },
  {
    phrase: "Dans Kubernetes, la plus petite unité déployable est un Pod. Il est impossible de déployer un container individuellement.",
    reponse: true,
    examen: true,
    pourquoi: "Un container est toujours déployé à l'intérieur d'un Pod."
  },
  {
    phrase: "Il est impossible de rouler plusieurs containers à l'intérieur du même Pod.",
    reponse: false,
    examen: true,
    pourquoi: "C'est possible : c'est le patron sidecar. Les containers partagent le réseau et peuvent partager des volumes."
  },
  {
    phrase: "Dans Kubernetes, on peut assigner une IP statique sans danger de conflit, tant qu'elle est dans la bande statique (premier 16e des adresses, maximum 256).",
    reponse: false,
    examen: true,
    pourquoi: "Le risque est faible mais pas nul : Kubernetes pige dans la bande statique quand la bande dynamique est pleine. À valider avec tes notes : si le prof présente cette bande comme sécuritaire, la réponse attendue pourrait être Vrai."
  },
  {
    phrase: "Dans un MinMax, une excellente fonction d'évaluation du board est toujours meilleure qu'une évaluation correcte qui regarde plusieurs coups dans le futur.",
    reponse: false,
    examen: true,
    pourquoi: "« Toujours » est de trop. Regarder plusieurs coups d'avance révèle des menaces que l'évaluation du board actuel peut manquer."
  },
  {
    phrase: "Les containers d'un même Pod partagent la même adresse IP et peuvent se parler par localhost.",
    reponse: true,
    pourquoi: "Ils partagent le même espace réseau. C'est ce qui rend le patron sidecar pratique."
  },
  {
    phrase: "Quand un Pod est recréé, il garde la même adresse IP qu'avant.",
    reponse: false,
    pourquoi: "Un nouveau Pod reçoit une nouvelle IP. C'est pour ça qu'on met un Service devant : il donne une adresse stable."
  },
  {
    phrase: "Un Ingress est un type de Service, au même titre que NodePort et LoadBalancer.",
    reponse: false,
    pourquoi: "L'Ingress est un objet séparé. Il se place devant des Services et route les requêtes HTTP selon l'URL. Il a besoin d'un Ingress Controller."
  },
  {
    phrase: "Le port forward est une bonne façon d'exposer une application en production.",
    reponse: false,
    pourquoi: "Le port forward sert au débogage. Il dépend de ta session kubectl et n'est pas « production ready »."
  },
  {
    phrase: "Par défaut, un Service NodePort utilise un port entre 30000 et 32767.",
    reponse: true,
    pourquoi: "C'est la plage par défaut. C'est aussi un inconvénient : on ne peut pas utiliser le port 80 ou 443 directement."
  },
  {
    phrase: "Dans Kafka, deux consumers du même groupe peuvent lire la même partition en même temps.",
    reponse: false,
    pourquoi: "Une partition est lue par un seul consumer par groupe. Deux groupes différents, par contre, peuvent lire la même partition."
  },
  {
    phrase: "Dans Kafka, une fois qu'un groupe a lu un message, les autres groupes ne peuvent plus le lire.",
    reponse: false,
    pourquoi: "Le message reste dans Kafka pendant la rétention. Chaque groupe a son propre offset et reçoit tous les messages."
  },
  {
    phrase: "Kafka garantit l'ordre des messages à l'intérieur d'une partition, mais pas entre les partitions.",
    reponse: true,
    pourquoi: "L'ordre est garanti seulement dans une partition. Si l'ordre compte, on envoie les messages liés dans la même partition (même clé)."
  },
  {
    phrase: "Ajouter plus de consumers que de partitions dans un groupe accélère toujours la lecture.",
    reponse: false,
    pourquoi: "Les consumers en trop restent inactifs. Pour lire plus en parallèle, il faut plus de partitions."
  },
  {
    phrase: "Un service stateless peut être répliqué facilement parce que n'importe quelle réplique peut répondre.",
    reponse: true,
    pourquoi: "Il ne garde rien en mémoire entre les requêtes; l'état est dans la BD. C'est la justification du corrigé."
  },
  {
    phrase: "Avec une queue de messages, le producteur doit connaître l'adresse de chaque travailleur.",
    reponse: false,
    pourquoi: "C'est l'inverse : le producteur dépose dans la queue et les travailleurs s'abonnent. Pas de découverte de service."
  },
  {
    phrase: "Si on supprime le Pod d'une base de données, les données sauvées dans un PersistentVolume sont perdues.",
    reponse: false,
    pourquoi: "Le PersistentVolume vit en dehors du Pod. Le nouveau Pod se rebranche dessus grâce au Volume Claim."
  },
  {
    phrase: "Un StatefulSet suffit pour que les données d'une BD survivent à un redémarrage, même sans volume.",
    reponse: false,
    pourquoi: "Le StatefulSet donne une identité stable, mais sans volume persistant (et son claim), les données sont dans le container et disparaissent."
  },
  {
    phrase: "Dans MinMax, chaque coup d'avance de plus fait augmenter très rapidement le nombre de positions à évaluer.",
    reponse: true,
    pourquoi: "Le nombre de positions est multiplié par le nombre de coups possibles à chaque niveau : la croissance est exponentielle."
  },
  {
    phrase: "Un appel API est le bon choix quand l'appelant a besoin d'une réponse tout de suite.",
    reponse: true,
    pourquoi: "C'est la justification du corrigé pour l'authentification : la requête demande une réponse."
  },
  {
    phrase: "Les micro-services rendent le débogage plus simple qu'avec un monolithe.",
    reponse: false,
    pourquoi: "C'est le contraire : une requête traverse plusieurs services sur le réseau. Les micro-services règlent des problèmes de charge et d'isolation, pas de débogage."
  }
];

const situations = [
  {
    contexte: "Ton site appelle un service de recommandations qui prend 10 secondes de calcul. Le soir, il y a des pointes énormes et le serveur web plante parce que trop de requêtes attendent en même temps.",
    question: "Quelle est la meilleure solution ?",
    choix: [
      { texte: "Mettre le calcul derrière une queue de messages, avec des travailleurs répliqués qui s'y abonnent", bon: true, pourquoi: "Les tâches attendent dans la queue au lieu de bloquer le serveur web, et on ajoute des travailleurs selon la charge." },
      { texte: "Garder l'appel API, mais mettre un Service LoadBalancer devant plus de répliques du service", pourquoi: "Ça aide, mais le serveur web attend encore 10 secondes par requête. Aux pointes, il reste noyé." },
      { texte: "Augmenter le timeout du serveur web pour qu'il attende plus longtemps", pourquoi: "Les requêtes s'accumulent encore plus longtemps : ça empire la surcharge." },
      { texte: "Mettre le calcul dans un container sidecar du serveur web", pourquoi: "Le sidecar est dans le même Pod : il est répliqué avec le serveur web et partage ses ressources. On n'isole pas le problème." }
    ],
    aRetenir: "Calcul long + charge imprévisible → queue de messages et travailleurs qui s'abonnent."
  },
  {
    contexte: "Quand un utilisateur se connecte, le serveur principal doit savoir <b>tout de suite</b> si son mot de passe est bon avant d'afficher la page.",
    question: "Comment le serveur principal devrait-il parler au micro-service d'authentification ?",
    choix: [
      { texte: "Par un appel API, à travers un Service Kubernetes devant les répliques d'authentification", bon: true, pourquoi: "La requête demande une réponse immédiate. Le Service répartit entre les répliques (le corrigé utilise un LoadBalancer)." },
      { texte: "Par une queue de messages, pour que l'authentification puisse avoir autant de répliques qu'on veut", pourquoi: "Les répliques ne sont pas le problème. Une queue sert à déposer du travail sans attendre; ici on doit attendre la réponse." },
      { texte: "En lisant directement la BD d'authentification depuis le serveur principal", pourquoi: "On recrée le couplage du monolithe : si la BD est surchargée, le serveur principal tombe avec elle." },
      { texte: "Par un topic Kafka avec un groupe de consumers pour l'authentification", pourquoi: "Kafka est asynchrone. Faire du requête-réponse par-dessus est compliqué et inutile ici." }
    ],
    aRetenir: "Besoin d'une réponse tout de suite → appel API."
  },
  {
    contexte: "Le topic Kafka « commandes » a <b>3 partitions</b>. Le groupe « facturation » a <b>5 consumers</b>.",
    question: "Qu'est-ce qui se passe ?",
    choix: [
      { texte: "3 consumers lisent chacun une partition; les 2 autres restent inactifs", bon: true, pourquoi: "Une partition = un seul consumer par groupe. Les consumers en trop attendent qu'un autre tombe." },
      { texte: "Les 5 consumers se partagent les 3 partitions à tour de rôle", pourquoi: "Non : une partition n'est jamais lue par deux consumers du même groupe en même temps." },
      { texte: "Chaque consumer reçoit tous les messages des 3 partitions", pourquoi: "Ça, c'est le comportement de groupes différents, pas de consumers dans le même groupe." },
      { texte: "Kafka crée 2 partitions de plus pour occuper tout le monde", pourquoi: "Kafka ne change pas le nombre de partitions tout seul. C'est un choix de configuration du topic." }
    ],
    aRetenir: "Plus de consumers que de partitions → les consumers en trop sont inactifs."
  },
  {
    contexte: "Le service de facturation <b>et</b> le service de statistiques ont tous les deux besoin de <b>toutes</b> les commandes du topic Kafka.",
    question: "Comment configurer leurs consumers ?",
    choix: [
      { texte: "Un groupe de consumers différent pour chaque service", bon: true, pourquoi: "Chaque groupe reçoit tous les messages avec son propre offset." },
      { texte: "Les deux services dans le même groupe, pour partager la charge", pourquoi: "Dans le même groupe, chaque message va à un seul consumer : chaque service n'aurait qu'une partie des commandes." },
      { texte: "Le producteur écrit chaque commande dans deux topics, un par service", pourquoi: "Ça marche, mais c'est de la duplication inutile : les groupes font exactement ça." },
      { texte: "La facturation lit le topic et renvoie chaque commande aux statistiques par appel API", pourquoi: "On couple les deux services : si la facturation tombe, les statistiques ne reçoivent plus rien." }
    ],
    aRetenir: "Plusieurs services veulent les mêmes données → groupes différents."
  },
  {
    contexte: "Une startup a 200 utilisateurs. Le CTO veut tout faire en micro-services sur Kubernetes dès le départ, « parce qu'on va grossir ».",
    question: "Que lui conseilles-tu ?",
    choix: [
      { texte: "Commencer par un monolithe bien découpé en modules, puis extraire des services quand les métriques le justifient", bon: true, pourquoi: "On évite la complexité du distribué tant qu'elle ne règle pas un vrai problème mesuré." },
      { texte: "Faire les micro-services maintenant, parce qu'il est impossible de découper un monolithe plus tard", pourquoi: "C'est faux : c'est exactement ce qu'on fait dans le cas du site d'échecs." },
      { texte: "Faire les micro-services, mais tous dans un seul Pod pour réduire les coûts", pourquoi: "On garde toute la complexité du réseau et on perd l'avantage de répliquer chaque partie séparément." },
      { texte: "Faire les micro-services, mais avec une seule BD partagée pour que ce soit plus simple", pourquoi: "On paie la complexité des micro-services et on garde le point de panne commun." }
    ],
    aRetenir: "On ne commence pas en distribué « au cas où ». On découpe selon les métriques."
  },
  {
    contexte: "Tu veux tester <b>une seule fois</b>, depuis ton portable, une requête vers un Pod du cluster de développement.",
    question: "Quelle méthode d'accès est la plus appropriée ?",
    choix: [
      { texte: "Port forward", bon: true, pourquoi: "Rapide, rien à déployer, parfait pour du débogage ponctuel." },
      { texte: "NodePort", pourquoi: "Ça marche, mais tu ouvres un port sur tous les nœuds de façon durable pour un test d'une minute." },
      { texte: "Ingress", pourquoi: "Il faut un Ingress Controller et de la config : beaucoup trop pour un test." },
      { texte: "LoadBalancer", pourquoi: "Tu crées une adresse publique (souvent payante) pour un test d'une minute." }
    ],
    aRetenir: "Débogage rapide → port forward. Production → Ingress ou LoadBalancer."
  },
  {
    contexte: "En production, tu as 3 applications web (le site, l'API, l'admin) à exposer en HTTPS sous un seul nom de domaine : /, /api et /admin.",
    question: "Quelle méthode choisir ?",
    choix: [
      { texte: "Un Ingress qui route selon le chemin de l'URL vers les 3 Services", bon: true, pourquoi: "Un seul point d'entrée, routage par URL et gestion du HTTPS." },
      { texte: "Trois Services LoadBalancer, un par application", pourquoi: "Ça marche, mais tu as 3 adresses (et souvent 3 load balancers payants) et pas de routage par chemin." },
      { texte: "Trois NodePort avec un DNS qui pointe vers un nœud", pourquoi: "Ports 30000+, il faut connaître l'IP d'un nœud et le HTTPS n'est pas géré." },
      { texte: "Un seul Service ClusterIP devant les 3 applications", pourquoi: "ClusterIP n'est joignable que de l'intérieur du cluster." }
    ],
    aRetenir: "Plusieurs services web, un seul domaine → Ingress."
  },
  {
    contexte: "Le Pod de ta base de données redémarre après une mise à jour et <b>toutes les données ont disparu</b>.",
    question: "Quelle est la cause la plus probable ?",
    choix: [
      { texte: "Il n'y a pas de volume persistant ni de Volume Claim : les données étaient dans le container", bon: true, pourquoi: "Le système de fichiers d'un container est jetable. Il faut un PersistentVolume relié par un claim." },
      { texte: "La BD est dans un Deployment au lieu d'un StatefulSet", pourquoi: "Le StatefulSet aide pour l'identité, mais sans volume persistant les données disparaissent quand même." },
      { texte: "Il n'y a pas de Service devant la BD", pourquoi: "Le Service donne une adresse stable. Il ne garde aucune donnée." },
      { texte: "Le mot de passe n'était pas dans un Secret", pourquoi: "Le Secret protège le mot de passe. Il n'a rien à voir avec la persistance." }
    ],
    aRetenir: "Données qui survivent = PersistentVolume + PersistentVolumeClaim."
  },
  {
    contexte: "Ton application écrit ses logs dans un fichier. Tu veux les envoyer à un système central <b>sans modifier le code</b> de l'application.",
    question: "Quelle est la meilleure approche dans Kubernetes ?",
    choix: [
      { texte: "Ajouter un container sidecar dans le même Pod qui lit le fichier par un volume partagé", bon: true, pourquoi: "Les containers d'un Pod peuvent partager un volume. C'est le patron sidecar." },
      { texte: "C'est impossible : un Pod ne peut contenir qu'un seul container", pourquoi: "Faux : un Pod peut contenir plusieurs containers." },
      { texte: "Déployer un autre Deployment qui lit les logs à travers un Service", pourquoi: "Un autre Pod ne peut pas lire les fichiers de ton container à travers le réseau." },
      { texte: "Ajouter l'outil de logs dans l'image de l'application", pourquoi: "Ça change l'image de l'application et mélange deux responsabilités. Le sidecar les garde séparées." }
    ],
    aRetenir: "Un container d'aide à côté de l'app = sidecar, même Pod."
  },
  {
    contexte: "Ton serveur garde la partie d'échecs en cours <b>en mémoire</b>. Tu passes à 3 répliques et des joueurs reçoivent « partie introuvable ».",
    question: "Que faut-il corriger ?",
    choix: [
      { texte: "Rendre le serveur stateless : sauvegarder l'état de la partie dans une BD partagée", bon: true, pourquoi: "Chaque requête peut aller à une réplique différente. L'état doit être hors du Pod." },
      { texte: "Revenir à une seule réplique pour éviter le problème", pourquoi: "Ça règle le bogue, mais tu perds la capacité de répondre à la charge : c'était le but." },
      { texte: "Remplacer le Service par un NodePort", pourquoi: "Ça change la façon d'entrer dans le cluster, pas le fait que les répliques ne partagent pas leur mémoire." },
      { texte: "Mettre une queue de messages entre le client et le serveur", pourquoi: "Une queue ne règle pas le fait que l'état est dans la mémoire d'une seule réplique." }
    ],
    aRetenir: "Plusieurs répliques → stateless, l'état est dans la BD."
  },
  {
    contexte: "Des serveurs publicitaires externes interrogent sans arrêt les infos des utilisateurs. Ils surchargent la BD et <b>tout le site tombe</b>.",
    question: "Quelle architecture règle le problème ?",
    choix: [
      { texte: "Un micro-service d'authentification avec sa propre BD, que les serveurs externes appellent par API", bon: true, pourquoi: "Si la BD d'authentification est surchargée, le reste fonctionne encore. Et on peut répliquer ce service." },
      { texte: "Ajouter des répliques du monolithe", pourquoi: "Toutes les répliques partagent encore la même BD : le goulot reste là." },
      { texte: "Donner aux serveurs externes un usager en lecture seule sur la BD", pourquoi: "La lecture seule protège les données, pas la charge. La BD est encore noyée." },
      { texte: "Faire passer les serveurs externes par une queue de messages", pourquoi: "Ils ont besoin d'une réponse à leurs requêtes : une queue ne convient pas." }
    ],
    aRetenir: "Séparer la BD = une surcharge n'arrête pas tout."
  },
  {
    contexte: "Les 3 IA du site d'échecs ont un nombre de répliques qui change beaucoup selon l'heure.",
    question: "Pourquoi le corrigé choisit-il une queue de messages plutôt que des appels API pour elles ?",
    choix: [
      { texte: "Chaque travailleur s'abonne à la queue : pas besoin de découverte de service et les tâches sont réparties", bon: true, pourquoi: "C'est la justification exacte du corrigé." },
      { texte: "Parce qu'une queue est toujours plus rapide qu'un appel API", pourquoi: "Pas nécessairement. L'avantage est le découplage, pas la vitesse." },
      { texte: "Parce qu'un Service Kubernetes ne peut pas répartir les requêtes entre plusieurs répliques", pourquoi: "Faux : un Service répartit justement entre les répliques." },
      { texte: "Parce que les IA ont besoin d'accéder à la base de données", pourquoi: "L'énoncé dit qu'aucune IA n'accède à une BD." }
    ],
    aRetenir: "Répliques imprévisibles → queue, les travailleurs s'abonnent."
  },
  {
    contexte: "Ton IA regarde <b>1 coup</b> d'avance avec une évaluation très détaillée. Elle perd souvent contre une IA qui regarde <b>4 coups</b> avec une évaluation simple.",
    question: "Quelle est la meilleure explication ?",
    choix: [
      { texte: "Regarder plus loin révèle des menaces (prises, pièges) que l'évaluation du board actuel ne voit pas", bon: true, pourquoi: "C'est pour ça qu'une excellente évaluation n'est pas « toujours » meilleure." },
      { texte: "L'évaluation détaillée doit avoir un bogue : une bonne évaluation devrait suffire", pourquoi: "Même parfaite, une évaluation d'un seul board ne voit pas ce qui arrive après." },
      { texte: "MinMax ne fonctionne qu'avec des évaluations simples", pourquoi: "MinMax accepte n'importe quelle fonction d'évaluation." },
      { texte: "L'IA à 4 coups calcule moins de positions, donc elle se trompe moins", pourquoi: "C'est l'inverse : elle calcule beaucoup plus de positions." }
    ],
    aRetenir: "Profondeur vs qualité de l'évaluation : c'est un compromis, pas un « toujours »."
  },
  {
    contexte: "Tu as construit ton image avec Docker. Le serveur de production utilise seulement <b>containerd</b>, sans Docker installé.",
    question: "Est-ce que ton image va rouler ?",
    choix: [
      { texte: "Oui, parce que l'image suit le standard OCI (si l'architecture du processeur correspond)", bon: true, pourquoi: "containerd lit les images OCI. Il faut seulement que l'image soit construite pour le bon processeur." },
      { texte: "Non, il faut installer Docker sur le serveur", pourquoi: "Pas besoin : containerd suffit. Kubernetes lui-même n'utilise plus Docker directement." },
      { texte: "Non, il faut reconstruire l'image avec un autre outil", pourquoi: "L'image est déjà au format OCI." },
      { texte: "Oui, mais seulement si le serveur a le même système d'exploitation que ton ordinateur", pourquoi: "Le container utilise le noyau Linux du serveur; ce qui compte, c'est l'architecture du processeur." }
    ],
    aRetenir: "Image Docker = image OCI → roule dans containerd, CRI-O, Podman."
  }
];

const developpement = [
  {
    question: "Kafka : explique comment les groupes de consumers fonctionnent (plusieurs consumers dans le même groupe vs 2 consumers dans 2 groupes différents).",
    examen: true,
    points: ["Même groupe : partage des partitions", "Chaque message va à un seul consumer du groupe", "Groupes différents : chaque groupe reçoit tout", "Chaque groupe a son propre offset", "Limite : 1 partition = 1 consumer par groupe"],
    reponse: `<p><b>Même groupe :</b> les consumers se partagent les partitions du topic. Chaque message est lu par un seul consumer du groupe. Ça sert à répartir la charge.</p>
    <p><b>Groupes différents :</b> chaque groupe reçoit tous les messages et garde son propre offset. Ça sert quand plusieurs services ont besoin des mêmes données.</p>
    <p><b>Limite :</b> une partition est lue par un seul consumer par groupe. Avec plus de consumers que de partitions, les consumers en trop restent inactifs.</p>`
  },
  {
    question: "Il est, par défaut, impossible d'envoyer une requête de l'extérieur de Kubernetes à un élément à l'intérieur. Donne 3 méthodes, avec un avantage et un inconvénient pour chacune.",
    examen: true,
    points: ["Port forward", "NodePort", "LoadBalancer", "Ingress", "Un avantage + un inconvénient pour chaque"],
    reponse: `<table>
      <tr><th>Méthode</th><th>Avantage</th><th>Inconvénient</th></tr>
      <tr><td>Port forward</td><td>Très rapide, rien à déployer</td><td>Débogage seulement, pas « production ready »</td></tr>
      <tr><td>NodePort</td><td>Simple, sans fournisseur cloud</td><td>Ports 30000 à 32767, il faut l'IP d'un nœud</td></tr>
      <tr><td>LoadBalancer</td><td>Adresse externe stable, trafic réparti</td><td>Fournisseur cloud, souvent payant par service</td></tr>
      <tr><td>Ingress</td><td>Un point d'entrée, routage par URL, HTTPS</td><td>Ingress Controller et plus de config; surtout HTTP</td></tr>
    </table>`
  },
  {
    question: "Quels sont les éléments nécessaires pour déployer une base de données sur Kubernetes ?",
    examen: true,
    points: ["Pod de la BD (StatefulSet)", "PersistentVolume", "PersistentVolumeClaim", "Service", "Secret / ConfigMap"],
    reponse: `<ul>
      <li><b>Pod de la BD</b>, géré par un StatefulSet (ou un Deployment à une réplique).</li>
      <li><b>PersistentVolume</b> : le stockage qui survit au Pod.</li>
      <li><b>PersistentVolumeClaim</b> : la demande qui relie le Pod au volume.</li>
      <li><b>Service</b> : adresse stable pour joindre la BD.</li>
      <li><b>Secret et ConfigMap</b> : mot de passe et configuration.</li>
    </ul>`
  },
  {
    question: "Quand faut-il utiliser un appel API plutôt qu'une queue de messages entre deux services ? Donne un exemple de chaque.",
    points: ["API = synchrone, on attend la réponse", "Queue = asynchrone, on dépose la tâche", "Queue : pas de découverte de service, les travailleurs s'abonnent", "Exemple API : authentification", "Exemple queue : calculs d'IA"],
    reponse: `<p><b>Appel API</b> quand l'appelant a besoin d'une réponse tout de suite. Exemple : le serveur principal demande à l'authentification si l'usager est valide.</p>
    <p><b>Queue de messages</b> quand le travail peut attendre ou que le nombre de travailleurs varie. Le producteur dépose la tâche, les travailleurs s'abonnent à la queue : pas de découverte de service, et les pointes s'accumulent dans la queue au lieu de faire tomber le service. Exemple : les IA du site d'échecs.</p>`
  },
  {
    question: "Pourquoi est-il important que les micro-services soient stateless ?",
    points: ["Rien en mémoire entre les requêtes", "État dans une BD", "N'importe quelle réplique peut répondre", "On peut ajouter des répliques selon la charge"],
    reponse: `<p>Un service stateless ne garde aucun état en mémoire entre deux requêtes : l'état est dans une BD. N'importe quelle réplique peut donc répondre à n'importe quelle requête, et le Service peut répartir librement. On peut alors <b>augmenter le nombre de répliques</b> quand la charge monte, et une réplique qui meurt ne fait rien perdre.</p>`
  },
  {
    question: "Pourquoi ne pas commencer un projet directement en micro-services ? Quand est-ce qu'on extrait un service ?",
    points: ["Complexité : réseau, déploiement, débogage", "Commencer par un monolithe bien organisé", "Extraire selon les métriques (pannes, charge)", "Extraire la partie qui a besoin d'être répliquée ou isolée"],
    reponse: `<p>Le distribué ajoute beaucoup de complexité : latence réseau, plus d'éléments à déployer, débogage à travers plusieurs services, cohérence des données. Tant qu'il n'y a pas de problème de charge, ce coût ne rapporte rien.</p>
    <p>On commence avec un monolithe bien organisé et on <b>extrait</b> une partie quand les <b>métriques</b> montrent qu'elle cause des pannes ou qu'elle doit être répliquée séparément (ex. les IA qui causent 50 % des pannes).</p>`
  }
];

const cas = {
  enonce: `<p>Un serveur <b>monolithe</b> fait rouler un site d'échecs. Le nombre d'utilisateurs a explosé et même le plus gros serveur ne suffit plus.</p>
  <p><b>Fonctionnalités :</b></p>
  <ul>
    <li>BD des infos d'authentification et du répertoire des parties jouées</li>
    <li>Partie en ligne contre un autre utilisateur</li>
    <li>Partie contre une IA (3 personnalités, aucune n'accède à une BD)</li>
    <li>Authentification, avec des serveurs externes (publicité) qui accèdent à ces infos</li>
  </ul>
  <p><b>Métriques des pannes :</b></p>
  <ul>
    <li>50 % : trop d'utilisateurs de l'IA en même temps</li>
    <li>20 % : les serveurs externes accaparent la BD des infos utilisateurs</li>
    <li>30 % : trop de parties en ligne en même temps</li>
  </ul>
  <p><b>À faire :</b> un diagramme des éléments déployés dans Kubernetes (ce qui roule dans chaque Pod, appel API ou queue de messages) et un texte qui justifie chaque extraction et chaque choix de communication.</p>`,
  etapes: [
    {
      partie: "Découper",
      question: "Quelles parties extrais-tu du serveur principal ?",
      choix: [
        { texte: "L'authentification et les IA, chacune dans son micro-service", bon: true, pourquoi: "Ce sont les deux sources de pannes qu'on peut isoler (50 % IA, 20 % authentification). Le serveur principal garde les parties en ligne." },
        { texte: "Seulement les IA, puisqu'elles causent 50 % des pannes", pourquoi: "Ça règle la plus grosse cause, mais les 20 % des serveurs externes restent : ils peuvent encore faire tomber tout le site." },
        { texte: "Chaque fonctionnalité, y compris un micro-service séparé pour chaque table de la BD", pourquoi: "Trop de découpage : on ajoute de la complexité sans que les métriques le justifient." },
        { texte: "Les parties en ligne, puisque c'est le cœur du site", pourquoi: "Les parties en ligne restent dans le serveur principal. On le rend stateless pour le répliquer." }
      ]
    },
    {
      partie: "Les IA",
      question: "Comment organises-tu les 3 IA ?",
      choix: [
        { texte: "Un micro-service par personnalité, chacun avec plusieurs répliques", bon: true, pourquoi: "Chaque IA peut avoir son propre nombre de répliques selon sa popularité." },
        { texte: "Un seul Pod qui contient les 3 IA dans 3 containers", pourquoi: "Elles seraient répliquées ensemble : impossible d'ajouter seulement des copies de l'IA populaire." },
        { texte: "Les 3 IA comme sidecars du serveur principal", pourquoi: "On garde le problème du monolithe : l'IA consomme les ressources du serveur principal." },
        { texte: "Un seul micro-service IA avec une seule réplique très puissante", pourquoi: "C'est le même problème que le monolithe : même le plus gros serveur ne suffit pas." }
      ]
    },
    {
      partie: "Communication",
      question: "Comment le serveur principal envoie-t-il le travail aux IA ?",
      choix: [
        { texte: "Par une queue de messages à laquelle les IA s'abonnent", bon: true, pourquoi: "Répliques imprévisibles, pas de découverte de service, les tâches sont réparties." },
        { texte: "Par appel API vers un Service devant chaque IA", pourquoi: "Possible, mais le serveur doit attendre chaque calcul et connaître chaque service. Le corrigé choisit la queue." },
        { texte: "Par la BD : le serveur écrit la demande et les IA la lisent", pourquoi: "Les IA n'accèdent à aucune BD, et on surchargerait la BD encore plus." },
        { texte: "Par port forward entre les Pods", pourquoi: "Le port forward sert à entrer dans le cluster pour déboguer, pas à faire parler des Pods." }
      ]
    },
    {
      partie: "Communication",
      question: "Comment le serveur principal et les serveurs externes parlent-ils à l'authentification ?",
      choix: [
        { texte: "Par appels API, avec un Service de type LoadBalancer devant les répliques", bon: true, pourquoi: "La requête demande une réponse. Le LoadBalancer répartit entre les répliques (justification du corrigé)." },
        { texte: "Par une queue de messages, comme les IA", pourquoi: "Ils ont besoin d'une réponse immédiate : la queue ne convient pas." },
        { texte: "Par accès direct à la BD d'authentification", pourquoi: "C'est exactement ce qui causait 20 % des pannes." },
        { texte: "Par un topic Kafka avec un groupe par serveur externe", pourquoi: "Asynchrone : mauvais choix pour une requête qui attend une réponse." }
      ]
    },
    {
      partie: "Bases de données",
      question: "Que fais-tu avec la base de données ?",
      choix: [
        { texte: "Deux BD : une pour l'authentification, une pour l'historique des parties", bon: true, pourquoi: "Si la BD d'authentification est surchargée, le reste de l'architecture fonctionne encore." },
        { texte: "Une seule BD, mais avec plus de répliques de Pods", pourquoi: "Répliquer une BD n'est pas simple, et les deux charges resteraient mélangées." },
        { texte: "Une BD pour chaque IA", pourquoi: "Les IA n'accèdent à aucune BD." },
        { texte: "Pas de BD : tout est gardé en mémoire dans les Pods", pourquoi: "Les Pods doivent être stateless et les données doivent survivre aux redémarrages." }
      ]
    },
    {
      partie: "Bases de données",
      question: "De quoi chaque BD a-t-elle besoin dans le diagramme ?",
      choix: [
        { texte: "Son Pod, un Service et un Volume Claim relié à un Volume", bon: true, pourquoi: "C'est ce qu'on voit dans le diagramme du corrigé (Secret et ConfigMap sont un plus)." },
        { texte: "Son Pod et un Ingress", pourquoi: "La BD ne doit pas être exposée à l'extérieur, et sans volume les données disparaissent." },
        { texte: "Seulement un StatefulSet", pourquoi: "Il manque le Service pour la joindre et le volume pour garder les données." },
        { texte: "Un Pod avec un sidecar qui fait des sauvegardes", pourquoi: "Ce n'est pas un élément nécessaire; il manque le Service et le volume." }
      ]
    },
    {
      partie: "Accès externe",
      question: "Comment le navigateur et les serveurs externes entrent-ils dans le cluster ?",
      choix: [
        { texte: "Par un Ingress (le port forward marche aussi, mais n'est pas production ready)", bon: true, pourquoi: "C'est ce que montre le diagramme du corrigé." },
        { texte: "Par port forward, c'est le plus simple", pourquoi: "Le corrigé le mentionne, mais précise que ce n'est pas production ready." },
        { texte: "Ils parlent directement à l'IP des Pods", pourquoi: "Les IP des Pods changent et ne sont pas joignables de l'extérieur." },
        { texte: "Par la queue de messages", pourquoi: "La queue est interne. Il faut une porte d'entrée vers le cluster." }
      ]
    },
    {
      partie: "Justifier",
      question: "Pourquoi le corrigé rend-il les micro-services stateless ?",
      choix: [
        { texte: "Pour pouvoir augmenter le nombre de répliques quand la charge devient trop grosse", bon: true, pourquoi: "C'est la première phrase du texte justificatif du corrigé." },
        { texte: "Parce que Kubernetes refuse les Pods qui gardent un état", pourquoi: "Kubernetes accepte les Pods avec état (StatefulSet). C'est un choix de design." },
        { texte: "Pour que les IA puissent répondre directement au client", pourquoi: "C'est une autre décision du corrigé, pour alléger le serveur principal." },
        { texte: "Pour ne plus avoir besoin de base de données", pourquoi: "C'est l'inverse : l'état va dans la BD." }
      ]
    }
  ],
  corrige: `<p>On sépare le serveur en <b>3 micro-services</b> : le serveur principal, l'authentification et les IA. Ils sont <b>stateless</b>, ce qui permet d'augmenter le nombre de répliques si la charge devient trop grosse pour un seul Pod.</p>
  <p>L'<b>authentification</b> communique par <b>appels API</b>, puisque ce pattern convient aux requêtes qui demandent une réponse. Son Service est de type <b>LoadBalancer</b> pour répartir les requêtes entre les répliques.</p>
  <p>Les <b>IA</b> communiquent par <b>queue de messages</b>, puisque leur nombre de répliques est plus imprévisible. Une queue bien configurée distribue les calculs de façon plus maintenable : pas de découverte de service, chaque travailleur s'abonne. Les IA <b>pourraient</b> envoyer certaines réponses directement au client pour alléger le serveur principal (ex. analyse de partie sans sauvegarde).</p>
  <p>On sépare la base de données en <b>deux</b> (authentification et reste du serveur) : si la BD d'authentification est surchargée, le reste de l'architecture fonctionne encore.</p>`,
  verifier: [
    "Chaque Pod qui reçoit des requêtes a un Service devant lui.",
    "Chaque BD a son Pod, son Service et son Volume Claim.",
    "Les accès externes (navigateur, serveurs publicitaires) passent par un Ingress.",
    "Chaque lien est identifié : appel API ou queue de messages.",
    "Le texte justifie chaque service extrait et chaque choix de communication."
  ]
};
