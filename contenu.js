const fiches = [
  {
    titre: "Épicure : la connaissance et la physique",
    couleur: "",
    resume: "Les sens, les atomes, l'âme et les dieux",
    sections: [
      {
        titre: "L'idée centrale",
        html: `<p>Pour Épicure, le bonheur, c'est le <b>plaisir</b>. Mais attention : pas le plaisir de faire le party tous les soirs. Le plaisir épicurien, c'est surtout <b>ne pas souffrir dans son corps</b> et <b>ne pas être troublé dans son âme</b>.</p>
        <div class="citation">« Le plaisir est le principe et la fin de la vie bienheureuse. »<small>Épicure, Lettre à Ménécée</small></div>
        <div class="citation">« Tout bien et tout mal résident dans la sensation. »<small>Épicure, Lettre à Ménécée</small></div>
        <p>Deux sens du mot « épicurien » :</p>
        <ul>
          <li><b>Sens courant</b> : quelqu'un qui aime bien manger et boire.</li>
          <li><b>Sens philosophique</b> : une école socratique avec une physique <b>atomiste</b> et une conception <b>hédoniste</b> du bonheur.</li>
        </ul>`
      },
      {
        titre: "La connaissance : on part des sens (empirisme)",
        html: `<p>Pour connaître le monde, il faut partir de ce que nos <b>sensations</b> nous montrent. On peut ensuite raisonner sur ce qu'on ne voit pas, mais toujours à partir des sens.</p>
        <p><b>Nos sens ne nous trompent jamais.</b> Quand on se trompe, c'est notre <b>jugement</b> sur la sensation qui est faux, pas la sensation elle-même.</p>
        <p>D'où viennent nos erreurs ?</p>
        <ul>
          <li>Les opinions des autres</li>
          <li>Les coutumes, les traditions, notre culture</li>
          <li>Nos confusions et croyances irrationnelles</li>
          <li>Les <b>prénotions</b> (notions primitives) : elles nous aident à comprendre le monde, mais elles peuvent aussi déformer ce que nos sens nous donnent.</li>
        </ul>
        <div class="retenir"><b>Exemple pour ta dissert :</b> un bâton dans l'eau a l'air cassé. Ma vue ne se trompe pas : elle me montre exactement ce qu'elle reçoit. C'est moi qui me trompe si je juge que le bâton est vraiment cassé.</div>`
      },
      {
        titre: "La physique : seulement des atomes et du vide (matérialisme)",
        html: `<p>Pour Épicure, tout ce qui existe, c'est de la <b>matière</b> (des atomes) et du <b>vide</b>. Rien d'autre.</p>
        <div class="argument">
          1. On peut déduire l'existence des corps et du vide à partir de nos sens.<br>
          2. Nos sens ne nous indiquent l'existence de rien d'autre.<br>
          3. On doit seulement raisonner à partir de nos sensations.
          <div class="conclusion">C. Seuls le vide et les atomes existent.</div>
        </div>
        <p><b>Pourquoi des atomes ?</b> Quand une chose composée se défait, il doit rester quelque chose. Ces petits morceaux qui restent sont <b>insécables</b> (on ne peut pas les couper) et <b>immuables</b> (ils ne changent pas) : ce sont les atomes.</p>
        <p><b>Pourquoi du vide ?</b> Sans vide, les corps n'auraient pas d'endroit où exister ni où bouger.</p>
        <p>Comme il y a une infinité d'atomes, il peut y avoir une <b>infinité de mondes</b>.</p>`
      },
      {
        titre: "L'âme et les dieux",
        html: `<p><b>L'âme</b> est faite d'atomes très fins, mêlés aux atomes du corps (un mélange d'air et de chaleur). Quand le corps meurt, les atomes de l'âme se dispersent aussi. <b>L'âme est donc mortelle</b>.</p>
        <p><b>Les dieux</b> existent, mais ils ne sont pas comme la foule les imagine. Ils sont faits de matière, ils sont <b>parfaitement heureux</b> et ils ne changent pas. Ils sont donc <b>indifférents</b> à ce que font les humains : ils ne punissent personne.</p>
        <div class="citation">« N'est pas impie qui refuse les dieux populaires, mais qui, sur les dieux, projette les superstitions populaires. »<small>Épicure, Lettre à Ménécée</small></div>`
      },
      {
        titre: "Le lien entre la physique et l'éthique",
        html: `<p>Si seuls les atomes et le vide existent, alors le bien et le mal ne peuvent être que dans ce qu'on <b>ressent</b> : le plaisir et la douleur.</p>
        <p>Lucrèce (un disciple d'Épicure) l'explique avec les atomes : le miel goûte bon parce qu'il est fait d'atomes <b>lisses et ronds</b>, et une boisson amère est faite d'atomes <b>crochus</b> qui déchirent la chair.</p>
        <div class="retenir">C'est un bon lien à faire en dissertation : la physique d'Épicure (tout est matière) explique pourquoi son éthique est basée sur la sensation (plaisir et douleur).</div>`
      }
    ]
  },
  {
    titre: "Épicure : l'éthique",
    couleur: "",
    resume: "Le plaisir, les désirs, le quadruple remède",
    sections: [
      {
        titre: "L'hédonisme",
        html: `<p>L'<b>hédonisme</b>, c'est l'idée qu'une vie réussie, c'est maximiser les plaisirs et minimiser la souffrance. Pour l'hédoniste, le plaisir est :</p>
        <ul>
          <li>le bien le plus important,</li>
          <li>le principe de l'action morale.</li>
        </ul>
        <p><b>Bien intrinsèque</b> (bon en lui-même, dans toutes les conditions) : avoir du plaisir et éviter la souffrance.<br>
        <b>Bien instrumental</b> (bon parce qu'il apporte autre chose) : l'argent, la nourriture, les amis... ce qui permet d'avoir du plaisir.</p>`
      },
      {
        titre: "L'argument pour l'hédonisme",
        html: `<p><b>Hédonisme psychologique</b> (ce qu'on fait vraiment) :</p>
        <div class="argument">
          1. Tout le monde cherche le plaisir et évite la souffrance.<br>
          2. Quand on cherche le plaisir, ce n'est pas parce qu'il mène à un plus grand bien.<br>
          3. Quand on cherche autre chose, c'est parce que cette chose mène au plaisir ou évite la souffrance.
          <div class="conclusion">C. Le plaisir est la seule chose qu'on cherche pour elle-même.</div>
        </div>
        <p><b>Hédonisme éthique</b> (ce qu'on doit faire) :</p>
        <div class="argument">
          1. Le but de la vie est d'atteindre le bonheur.<br>
          2. Il faut chercher à atteindre le but de la vie.<br>
          3. Le bonheur, c'est le plaisir (et éviter la souffrance).
          <div class="conclusion">C. Il faut chercher le plaisir et éviter la souffrance.</div>
        </div>`
      },
      {
        titre: "Un hédonisme modéré (pas comme Aristippe ni Hégésias)",
        html: `<p><b>Aristippe de Cyrène</b> : hédonisme du <b>moment présent</b>. Profiter de tous les plaisirs, tout de suite.</p>
        <p><b>Hégésias de Cyrène</b> : hédonisme <b>pessimiste</b>. Le bonheur est impossible, parce que le corps souffre trop et que la Fortune (le hasard) empêche nos espoirs.</p>
        <p><b>Épicure, contre Aristippe :</b></p>
        <ul>
          <li>Le plus grand plaisir, c'est la <b>fin d'une douleur</b> (y compris celle d'un désir pas comblé).</li>
          <li>Tous les plaisirs ne sont pas bons à prendre : certains amènent plus de souffrance.</li>
          <li>Le bonheur, c'est l'<b>ataraxie</b> : l'absence de trouble, et le contrôle de ses désirs.</li>
        </ul>
        <p><b>Épicure, contre Hégésias :</b></p>
        <ul>
          <li>Notre vie n'est pas décidée d'avance par le destin : on est <b>libres</b> de choisir d'être heureux.</li>
          <li>La philosophie nous libère « de la souffrance dans le corps et du trouble dans l'âme ».</li>
          <li>Le bonheur est même <b>facile</b> !</li>
        </ul>`
      },
      {
        titre: "Le quadruple remède",
        html: `<p>Certaines croyances fausses nous font souffrir pour rien. La philosophie est comme une médecine de l'âme : elle les soigne avec 4 idées.</p>
        <div class="citation">« Vide est le discours du philosophe par lequel n'est guérie aucune affection de l'âme. »<small>Épicure</small></div>
        <h3>1. Les dieux ne sont pas à craindre</h3>
        <div class="argument">
          1. Dieu est un être éternel dans un état de bonheur parfait.<br>
          2. Ce bonheur parfait implique de ne pas se laisser troubler par les actions des humains.
          <div class="conclusion">C. Impossible que Dieu soit en colère à cause de nos actions.</div>
        </div>
        <h3>2. La mort n'est pas à craindre</h3>
        <p>L'âme est faite d'atomes qui se dispersent à la mort. Après la mort, on ne sent plus rien.</p>
        <div class="citation">« La mort n'est rien pour nous : quand nous sommes, la mort n'est pas là, et quand la mort est là, c'est nous qui ne sommes pas ! »<small>Épicure</small></div>
        <div class="argument">
          1. Si la mort nous affecte, c'est soit de notre vivant, soit quand on est mort.<br>
          2. De notre vivant, la mort n'est pas encore arrivée.<br>
          3. Quand on est mort, on n'existe plus, donc rien ne peut nous affecter.<br>
          4. Ce qui ne nous affecte pas n'est rien pour nous.
          <div class="conclusion">C. La mort n'est rien pour nous.</div>
        </div>
        <h3>3. Ce qui est bon peut être obtenu facilement</h3>
        <p>Il suffit de bien trier ses désirs (voir plus bas).</p>
        <h3>4. Il est facile de supporter la souffrance</h3>
        <ul>
          <li>Plus une douleur est <b>intense</b>, moins elle dure longtemps.</li>
          <li>Plus elle dure <b>longtemps</b>, moins elle est intense.</li>
          <li>On peut la compenser par le <b>souvenir</b> des plaisirs passés.</li>
          <li>On peut la compenser par l'<b>anticipation</b> des plaisirs futurs.</li>
        </ul>
        <div class="citation">« C'est à l'heureux et dernier jour de ma vie que je t'écris cette lettre. Mes intestins et ma vessie me causent une souffrance inexprimable. Mais pour compenser, je puise une grande joie dans le souvenir de mes ouvrages et de mes discours. »<small>Épicure, Lettre à Idoménée</small></div>`
      },
      {
        titre: "Les désirs : lesquels écouter ?",
        html: `<p><b>Désirs à combler</b> : les désirs <b>naturels et nécessaires</b> (pour vivre, pour le confort, pour le bonheur). Si on s'en prive, on souffre ou on meurt.</p>
        <ul>
          <li><b>Limités</b> : faciles à combler, ils disparaissent une fois comblés (ex. : boire quand on a soif).</li>
          <li><b>Stables</b> : les combler met fin à une souffrance et mène à l'ataraxie (le plus grand plaisir).</li>
        </ul>
        <p><b>Désirs à éviter</b> : les désirs <b>vains</b> (non naturels, sans fondement). Ils viennent de nos idées fausses et visent des choses qu'on ne peut pas vraiment obtenir.</p>
        <ul>
          <li><b>Infinis</b> : impossibles à combler complètement (ex. : être riche, célèbre).</li>
          <li><b>En mouvement</b> : ils créent d'autres désirs, donc toujours plus d'insatisfaction que de plaisir.</li>
        </ul>
        <div class="retenir"><b>Résumé de la vie bonne selon Épicure :</b> ne pas souffrir inutilement, éviter l'excès des faux plaisirs et limiter ses désirs.</div>`
      },
      {
        titre: "Les critiques d'Épicure",
        html: `<ul>
          <li><b>Des vies faciles qui ne sont pas bonnes ?</b> Une vie sans trouble ni effort est-elle vraiment une vie réussie ?</li>
          <li><b>Des vies de souffrance qui en valent la peine ?</b> Un athlète, un artiste ou un parent souffre pour quelque chose qui lui semble plus important que le plaisir.</li>
          <li><b>Et si Hégésias avait raison ?</b> Schopenhauer : la vie oscille comme un pendule entre la souffrance (désirer) et l'ennui (quand on a tout).</li>
          <li><b>Tout le monde cherche-t-il vraiment le plaisir ?</b> Certains choisissent le devoir, la vérité ou le sacrifice.</li>
          <li><b>Tous libres d'être heureux ?</b> La pauvreté, la maladie ou la guerre ne rendent pas le bonheur aussi « facile » qu'Épicure le dit.</li>
        </ul>`
      }
    ]
  },
  {
    titre: "Les stoïciens : physique et connaissance",
    couleur: "bleue",
    resume: "Le cosmos, le destin, les représentations",
    sections: [
      {
        titre: "Qui sont les stoïciens ?",
        html: `<p>Trois sens du mot « stoïcisme » :</p>
        <ul>
          <li><b>Sens courant</b> : rester impassible face à la souffrance.</li>
          <li><b>Sens philosophique</b> : une école socratique pour qui le bonheur et la vertu, c'est être capable d'<b>accepter son destin</b>.</li>
          <li><b>Sens étymologique</b> : le mot vient du <b>portique</b> (stoa) où enseignaient les premiers stoïciens.</li>
        </ul>
        <p><b>Zénon de Kition</b> (fondateur) était un riche marchand de Chypre, élève du cynique <b>Cratès</b>. Puis viennent <b>Sénèque</b>, <b>Épictète</b> (un esclave) et <b>Marc Aurèle</b> (un empereur). Leur influence se voit encore aujourd'hui, par exemple dans les <b>thérapies cognitivo-comportementales (TCC)</b>.</p>
        <div class="citation">« Le souverain bien, c'est une âme qui méprise les événements extérieurs et se réjouit par la vertu. »<small>Sénèque, De la vie heureuse</small></div>`
      },
      {
        titre: "La physique : Dieu, c'est le cosmos",
        html: `<ul>
          <li><b>Panthéisme</b> : Dieu n'a pas créé le cosmos, Dieu <b>est</b> le cosmos.</li>
          <li><b>Providence</b> : le cosmos a un but et une volonté.</li>
          <li>Le cosmos est comme un <b>organisme vivant</b> et rationnel : chaque partie a sa fonction.</li>
          <li>Le cosmos est <b>beau, juste et bon</b> : tout ce qui arrive est justifié.</li>
          <li><b>Déterminisme</b> : tout ce qui arrive est causé par un événement précédent. Chaque événement a sa cause et sa raison.</li>
          <li><b>Fatalisme</b> : il est impossible de changer ce qui arrive (notre destin). Le cosmos meurt et renaît, et à chaque cycle tout se reproduit exactement pareil.</li>
        </ul>
        <div class="retenir"><b>Grosse différence avec Épicure :</b> pour Épicure, le monde est fait d'atomes, sans but, et les dieux ne s'occupent pas de nous. Pour les stoïciens, le monde est un être rationnel avec un plan, et tout ce qui arrive a une raison.</div>`
      },
      {
        titre: "La connaissance : ce qu'on contrôle et ce qu'on ne contrôle pas",
        html: `<p>Le monde extérieur nous envoie des <b>impressions</b> (par les sens, par la pensée ou par le divin). Ces impressions sont <b>hors de notre contrôle</b>, et elles ne sont ni vraies ni fausses.</p>
        <p>Ce qui est <b>sous notre contrôle</b>, c'est notre <b>assentiment</b> : le fait d'accepter ou de rejeter une représentation. C'est là qu'on se trompe ou qu'on connaît.</p>
        <ul>
          <li><b>Erreur</b> : donner son assentiment à une représentation qui ne vient de rien, ou se tromper sur son origine.</li>
          <li><b>Connaissance</b> : donner son assentiment à une représentation qui vient d'un objet réel.</li>
        </ul>
        <p><b>Les leçons de la logique stoïcienne :</b></p>
        <ul>
          <li>Les mots et les concepts qu'on utilise influencent notre façon de voir le monde.</li>
          <li>On contrôle notre façon de réagir au monde et nos propres pensées.</li>
          <li>Nos croyances fausses viennent de notre <b>discours intérieur</b>. Elles nous font croire qu'on peut contrôler ce qu'on ne contrôle pas.</li>
        </ul>`
      }
    ]
  },
  {
    titre: "Les stoïciens : l'éthique",
    couleur: "bleue",
    resume: "Accepter son destin, choisir son attitude",
    sections: [
      {
        titre: "L'argument central : devoir suppose pouvoir",
        html: `<p>On ne peut pas dire que quelqu'un <b>doit</b> faire une chose s'il ne <b>peut</b> pas la faire.</p>
        <div class="argument">
          1. Le bien, c'est ce qu'on a le devoir de faire ; le mal, ce qu'on a le devoir d'éviter.<br>
          2. Pour avoir le devoir de faire une chose, il faut pouvoir choisir de la faire.<br>
          3. Les seules choses qu'on peut choisir, ce sont nos attitudes face au monde extérieur (vertus et vices).
          <div class="conclusion">C. Les seules choses bonnes sont les vertus, les seules choses mauvaises sont les vices.</div>
        </div>
        <p>Donc l'argent, la santé, la réputation, la mort... ne sont ni bons ni mauvais : ils sont <b>indifférents</b>, parce qu'ils ne dépendent pas de nous.</p>`
      },
      {
        titre: "Choisir mon attitude face à ce que je ne contrôle pas",
        html: `<p><b>Face au monde extérieur :</b></p>
        <div class="citation">« Ne cherche pas à ce que ce qui arrive arrive comme tu le veux, mais veuille que ce qui arrive arrive comme il arrive et tu seras heureux. »<small>Épictète</small></div>
        <p><b>Face aux autres :</b></p>
        <div class="citation">« L'ignorant n'attend jamais de lui-même son bien ou son mal, mais toujours des autres. Le philosophe n'attend que de lui-même tout son bien et tout son mal. »<small>Épictète</small></div>
        <p><b>Face à mon destin :</b></p>
        <div class="citation">« Le destin guide celui qui l'accepte, il traîne celui qui lui résiste. »<small>Sénèque</small></div>
        <div class="citation">« Souviens-toi que tu es comme un acteur dans le rôle que l'auteur a voulu te donner [...] Il dépend de toi de bien jouer le personnage qui t'est donné ; mais le choisir appartient à un autre. »<small>Épictète</small></div>`
      },
      {
        titre: "Choisir mes désirs",
        html: `<p><b>Désirer ce qui est présent</b>, parce qu'on ne contrôle pas ce qui arrivera demain. Marc Aurèle : faire chaque action « comme si c'était la dernière ».</p>
        <p><b>Désirer ce que la nature veut</b>. Certaines de nos envies viennent de l'éducation (des conventions) ou de fausses croyances. Ce qui dirige vraiment la nature, ce n'est <b>pas le plaisir</b> (contrairement à Épicure !), mais :</p>
        <ul>
          <li>l'instinct de conservation (aimer la vie),</li>
          <li>le désir de contribuer au cosmos (avoir des enfants, vivre dans une communauté saine),</li>
          <li>le désir d'être en harmonie avec le cosmos (raisonner, contempler).</li>
        </ul>
        <p>Il faut accepter la place que le destin nous donne dans la société : « C'est un bien pour les parties de céder au tout » (Épictète).</p>
        <p><b>La mort</b> : il est naturel d'aimer la vie, mais il ne faut pas craindre la mort. C'est un retour à l'unité du cosmos, ça fait partie de sa volonté autant que la vie.</p>
        <div class="citation">« Je ne suis pas éternel, mais je suis homme, partie du tout, comme l'heure l'est du jour. Je dois venir comme l'heure et passer comme elle. »<small>Épictète</small></div>`
      },
      {
        titre: "Choisir mes croyances : ce sont nos opinions qui nous font souffrir",
        html: `<div class="citation">« Ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont. Par exemple, la mort n'est point un mal, car si elle en était un, elle aurait paru telle à Socrate. »<small>Épictète</small></div>
        <div class="citation">« Ce n'est ni celui qui te dit des injures, ni celui qui te frappe, qui t'outrage ; mais c'est l'opinion que tu as d'eux [...] Si tu gagnes du temps, tu seras plus facilement maître de toi-même. »<small>Épictète</small></div>
        <p>Le seul espace de contrôle qu'on a, ce sont les <b>jugements</b> qu'on porte sur ce qui nous arrive. Ça semble peu, mais en éliminant nos idées erronées, nos mots trompeurs et nos représentations fausses, on peut se débarrasser de la souffrance. C'est comme ça que la philosophie peut rendre heureux <b>même celui qui n'a rien</b>.</p>`
      },
      {
        titre: "Les exercices spirituels",
        html: `<ul>
          <li><b>I. Adopter le point de vue de la nature</b> : voir les choses pour ce qu'elles sont. « Si tu aimes un pot de terre, dis-toi : J'aime un pot de terre. S'il se casse, tu n'en feras pas une maladie. »</li>
          <li><b>II. Penser au pire</b> : se préparer d'avance à ce qui peut arriver.</li>
          <li><b>III. Méditer sur le changement et la mort</b> : « Ne dis jamais : Je l'ai perdu. Mais : Je l'ai rendu. »</li>
          <li><b>IV. Se reconnaître comme partie du Tout</b> : je suis une petite partie du cosmos.</li>
        </ul>
        <p>Et surtout : la philosophie se prouve par les <b>actions</b>, pas par les belles paroles. Les brebis ne montrent pas au berger combien elles ont mangé, elles produisent de la laine et du lait (Épictète).</p>
        <div class="retenir"><b>Souffrance selon les stoïciens :</b> accepter celle qu'on ne contrôle pas et se débarrasser de celle qui vient de nos opinions.<br><b>Bonheur :</b> ne pas chercher à changer ce qui est hors de notre contrôle, mais apprendre à s'y ajuster.</div>`
      },
      {
        titre: "Les critiques des stoïciens",
        html: `<ul>
          <li><b>Sommes-nous vraiment libres de choisir nos émotions, nos préférences, nos croyances ?</b> On ne décide pas d'avoir peur ou d'être triste.</li>
          <li><b>Les jugements moraux et le déterminisme</b> : pour les stoïciens, on ne peut juger que l'<b>intention</b> des gens et leur capacité à accepter le monde, pas ce qu'ils font. Ça semble incompatible avec nos idées sur la justice.</li>
          <li><b>Une vision du cosmos difficile à accepter</b> : si tout est bon et justifié, comment expliquer les guerres, les maladies, les injustices ?</li>
          <li><b>Le progrès et le destin</b> : si tout le monde accepte tout, rien ne change.
            <div class="citation">« I am no longer accepting the things I cannot change. I am changing the things I cannot accept. »<small>Angela Y. Davis</small></div>
            <div class="citation">« L'homme raisonnable s'adapte au monde ; l'homme déraisonnable s'obstine à essayer d'adapter le monde à lui-même. Tout progrès dépend donc de l'homme déraisonnable. »<small>George Bernard Shaw</small></div>
          </li>
        </ul>`
      }
    ]
  },
  {
    titre: "Sceptiques et cyniques",
    couleur: "grise",
    resume: "Pyrrhon, Diogène et compagnie",
    sections: [
      {
        titre: "Le contexte : les héritiers de Socrate",
        html: `<p>Après la mort de Socrate (période hellénistique, 323 à 30 av. J.-C.), plusieurs écoles reprennent ses problèmes :</p>
        <ul>
          <li>une certaine image du <b>sage</b>, sans définition,</li>
          <li>le lien entre l'ignorance et le malheur, la connaissance et le bonheur,</li>
          <li>l'importance de <b>vivre</b> ses idées, pas juste d'en parler,</li>
          <li>l'attitude face à la <b>mort</b>.</li>
        </ul>`
      },
      {
        titre: "Les sceptiques (Pyrrhon)",
        html: `<p><b>La certitude n'est pas accessible aux humains.</b> Nos sens et notre raison ne peuvent ni dire vrai ni se tromper. Il faut donc <b>suspendre son jugement</b>.</p>
        <p>Résultat : d'abord l'<b>aphasie</b> (ne plus rien affirmer), puis l'<b>ataraxie</b> (la tranquillité).</p>
        <div class="argument">
          1. La sagesse, c'est de ne pas être dans la double ignorance.<br>
          2. La double ignorance, c'est prétendre connaître ce qu'on ne connaît pas.<br>
          3. Celui qui ne prétend jamais connaître ne peut pas être dans la double ignorance.
          <div class="conclusion">C. Celui qui ne prétend jamais connaître est nécessairement sage, indifférent et heureux.</div>
        </div>
        <p><b>La mort ?</b> On ignore si c'est un mal, il faut être indifférent. Pyrrhon disait qu'il n'y a aucune différence entre vivre et être mort.</p>`
      },
      {
        titre: "Les cyniques (Antisthène, Diogène, Cratès, Hipparchia)",
        html: `<p>Nos croyances fausses viennent de <b>la société</b> : elles nous font valoriser des choses artificielles.</p>
        <p><b>La sagesse</b> : défier et se moquer des conventions, simplicité volontaire, imiter la nature, <b>autarcie</b> (se suffire à soi-même), liberté.</p>
        <ul>
          <li>Diogène vit dans un tonneau, cherche « un homme » avec une lanterne en plein jour.</li>
          <li>Il jette son gobelet en voyant un enfant boire dans ses mains.</li>
          <li>À Alexandre le Grand qui lui offre ce qu'il veut : « Retire-toi de mon soleil. »</li>
          <li>Il s'entraîne à souffrir : il se roule dans le sable brûlant l'été, enlace des statues gelées l'hiver.</li>
          <li>« Qui est riche ? Celui qui se suffit à lui-même. »</li>
        </ul>
        <p><b>La souffrance</b> : il faut s'entraîner à l'endurer. <b>La mort</b> : elle est naturelle.</p>
        <div class="retenir">Les stoïciens viennent des cyniques (Zénon était l'élève de Cratès). Ils gardent l'idée de vivre selon la nature et l'indifférence aux biens extérieurs.</div>`
      }
    ]
  },
  {
    titre: "Méthode : la dissertation",
    couleur: "jaune",
    resume: "La structure et ce que le prof attend",
    sections: [
      {
        titre: "C'est quoi une dissertation ?",
        html: `<p>Un texte :</p>
        <ul>
          <li><b>argumentatif</b> : il défend une conclusion (une thèse),</li>
          <li><b>dialectique</b> : il est construit comme un dialogue, il répond aux objections.</li>
        </ul>
        <p>Ce que tu dois montrer :</p>
        <ol>
          <li>que tu peux expliquer le sens et l'importance d'une question philosophique,</li>
          <li>que tu as compris les idées des philosophes,</li>
          <li>que tu maîtrises l'argumentation.</li>
        </ol>`
      },
      {
        titre: "Introduction (150 à 200 mots)",
        html: `<p><b>1. Sujet amené</b> : pourquoi la question est importante. Soit son origine historique, soit pourquoi elle est pertinente aujourd'hui.</p>
        <p><b>2. Sujet posé</b> : pourquoi la question est difficile. Présente une réponse intuitive ou populaire, puis explique pourquoi elle ne suffit pas.</p>
        <p><b>3. Sujet divisé</b> : en une phrase, annonce les philosophes que tu vas présenter et ta position.</p>`
      },
      {
        titre: "Paragraphes 1 et 2 (200 à 300 mots chacun)",
        html: `<p>Chaque paragraphe présente la réponse d'un philosophe :</p>
        <ol>
          <li><b>Énoncer la réponse</b> du philosophe : une réponse précise, pas juste oui ou non.</li>
          <li><b>Expliquer</b> cette réponse : définir les termes importants, faire le lien avec sa théorie, donner un exemple, présenter des implications.</li>
          <li><b>Présenter un argument</b> du philosophe : pour appuyer sa thèse, ou lié à un élément important de sa théorie.</li>
        </ol>`
      },
      {
        titre: "Paragraphe 3 (150 à 200 mots) : ta position",
        html: `<p>Tu appliques ton esprit critique. Tu peux :</p>
        <ul>
          <li><b>Réfuter</b> : présenter un argument contre une des deux positions, ou contre les deux.</li>
          <li><b>Appuyer</b> : présenter un argument original qui soutient une des deux positions.</li>
        </ul>
        <div class="retenir">Les critiques vues en classe (Angela Davis, Schopenhauer, le déterminisme et la justice...) sont parfaites pour ce paragraphe.</div>`
      },
      {
        titre: "Les critères de correction",
        html: `<p><b>Contenu (80 %)</b></p>
        <ul>
          <li><b>Précision</b> : les idées des philosophes sont présentées correctement, avec nuance.</li>
          <li><b>Usage des concepts</b> : tu utilises le bon vocabulaire (ataraxie, déterminisme, assentiment...).</li>
          <li><b>Pertinence</b> : tout ce que tu écris sert à répondre à la question, rien de superflu.</li>
          <li><b>Appropriation</b> : tes exemples et formulations s'éloignent des notes de cours. Le prof veut voir que tu as compris, pas que tu as recopié.</li>
        </ul>
        <p><b>Forme (20 %)</b> : clarté, concision, liens entre les idées, idées expliquées de façon originale.</p>`
      },
      {
        titre: "Exemples du prof : clarté et liens",
        html: `<p><b>Clarté</b></p>
        <ul>
          <li>❌ « Socrate est un philosophe super connu. Socrate il dit il faut pas faire des mauvaises affaires. »</li>
          <li>😐 « Socrate, il pense qu'il ne faut pas faire de mauvaises choses. »</li>
          <li>✅ « Selon Socrate, il est plus important de ne pas faire le mal que d'éviter la mort. »</li>
        </ul>
        <p><b>Liens entre les idées</b></p>
        <ul>
          <li>❌ « Premièrement Socrate sait qu'il ne connaît rien. Deuxièmement, il est l'homme le plus sage. »</li>
          <li>✅ « Socrate sait qu'il ne connaît rien. <b>Pourtant</b>, il est l'homme le plus sage, <b>puisqu'</b>il est le seul à savoir ce qu'il ne sait pas. »</li>
        </ul>
        <p>Des mots de liaison utiles : <i>pourtant, puisque, car, donc, ainsi, c'est pourquoi, en effet, au contraire, alors que, par conséquent, autrement dit</i>.</p>`
      }
    ]
  },
  {
    titre: "Tableau comparatif",
    couleur: "rose",
    resume: "Les 4 écoles côte à côte",
    sections: [
      {
        titre: "Épicure vs les stoïciens",
        html: `<table>
          <tr><th>Question</th><th>Épicure</th><th>Stoïciens</th></tr>
          <tr><td>Que peut-on connaître ?</td><td>Empirisme. Seulement la matière et le vide.</td><td>Par les sens, la pensée et la divinité.</td></tr>
          <tr><td>D'où viennent nos croyances fausses ?</td><td>De nos idées sur ce que nos sens nous disent.</td><td>De notre discours intérieur.</td></tr>
          <tr><td>Comment nous rendent-elles malheureux ?</td><td>Elles nous font souffrir psychologiquement et donnent l'impression que le bonheur est difficile.</td><td>Elles nous font croire qu'on peut contrôler ce qu'on ne contrôle pas.</td></tr>
          <tr><td>Le cosmos ?</td><td>Matérialisme, atomisme. Indétermination.</td><td>Un tout organique, prédéterminé.</td></tr>
          <tr><td>Les dieux ?</td><td>Faits de matière, indifférents à notre destin.</td><td>Dieu, c'est le cosmos. Le cosmos est bon.</td></tr>
          <tr><td>La sagesse ?</td><td>L'absence de trouble (ataraxie).</td><td>L'indifférence et l'équanimité.</td></tr>
          <tr><td>Une vie réussie ?</td><td>Ne pas souffrir inutilement, éviter l'excès des faux plaisirs, limiter ses désirs.</td><td>Ne pas chercher à changer ce qui est hors de notre contrôle, mais s'y ajuster.</td></tr>
          <tr><td>Comment la philo rend heureux ?</td><td>Elle rejette les fausses croyances qui troublent l'âme et les faux plaisirs qui troublent le corps.</td><td>Vivre le présent, méditer, contempler, raisonner, se voir comme une partie du cosmos.</td></tr>
          <tr><td>Souffrance et bonheur ?</td><td>Pas de souffrance = nécessaire au bonheur. Elle est facile à éviter.</td><td>Accepter celle qu'on ne contrôle pas, éliminer celle qui vient de nos opinions.</td></tr>
          <tr><td>La mort ?</td><td>Indifférente : elle ne contient ni plaisir ni souffrance.</td><td>La volonté du cosmos, une chose qu'on ne contrôle pas.</td></tr>
        </table>`
      },
      {
        titre: "Sceptiques vs cyniques",
        html: `<table>
          <tr><th>Question</th><th>Sceptiques</th><th>Cyniques</th></tr>
          <tr><td>Que peut-on connaître ?</td><td>La certitude n'est pas accessible.</td><td>—</td></tr>
          <tr><td>D'où viennent nos croyances fausses ?</td><td>D'une confiance exagérée en nos sens et notre raison.</td><td>De la société.</td></tr>
          <tr><td>La sagesse ?</td><td>L'indifférence, la suspension du jugement.</td><td>Défier les conventions, simplicité, autarcie, imiter la nature.</td></tr>
          <tr><td>La souffrance ?</td><td>On ne sait pas si c'est bien ou mal.</td><td>Il faut s'entraîner à l'endurer.</td></tr>
          <tr><td>La mort ?</td><td>On ignore si c'est un mal : indifférence.</td><td>Elle est naturelle.</td></tr>
        </table>`
      }
    ]
  }
];

const situations = [
  {
    contexte: "Maxime part en voyage dans deux semaines. Depuis qu'il a acheté son billet d'avion, il n'arrête pas de penser que l'avion pourrait s'écraser. Il dort mal et n'a même plus hâte de partir.",
    question: "Que dirait Épicure à Maxime ?",
    choix: [
      { texte: "« Ta peur porte sur un état que tu ne vivras jamais : là où est la mort, tu n'es plus là pour la sentir. »", bon: true, pourquoi: "Oui ! C'est le 2e remède. L'âme est faite d'atomes qui se dispersent à la mort : il ne reste personne pour souffrir." },
      { texte: "« Ton âme survivra à ton corps, alors la mort n'est qu'un passage : il n'y a rien à craindre. »", pourquoi: "Piège : la conclusion ressemble à Épicure, mais pour lui l'âme est faite d'atomes et elle meurt avec le corps. C'est justement pour ça qu'il n'y a rien à craindre." },
      { texte: "« L'heure de ta mort est déjà fixée : t'inquiéter ne changera rien à ce qui doit arriver. »", pourquoi: "C'est du fatalisme, une idée stoïcienne. Épicure, lui, pense que notre vie n'est pas décidée d'avance par le destin." },
      { texte: "« Tu as raison de craindre la douleur d'un écrasement, mais pas la mort qui vient après. »", pourquoi: "Presque ! Mais Épicure ne dirait pas que cette crainte est justifiée : même une douleur intense est courte (4e remède). Il veut libérer Maxime de toute crainte inutile." }
    ],
    dissert: "Selon Épicure, craindre la mort est irrationnel. En effet, puisque l'âme est composée d'atomes qui se dispersent au moment de la mort, il ne reste plus personne pour ressentir quoi que ce soit. Ainsi, une personne qui a peur de prendre l'avion souffre maintenant pour un événement qui, s'il arrive, ne pourra jamais lui faire mal."
  },
  {
    contexte: "Même situation : Maxime a peur que son avion s'écrase.",
    question: "Que dirait un stoïcien (comme Épictète) à Maxime ?",
    choix: [
      { texte: "« Que l'avion tombe ne dépend pas de toi ; ce qui dépend de toi, c'est le jugement que tu portes sur la mort. »", bon: true, pourquoi: "Exact. Les stoïciens séparent ce qu'on contrôle (nos jugements) de ce qu'on ne contrôle pas (les événements). Ce qui trouble Maxime, c'est son opinion sur la mort." },
      { texte: "« Ta peur est naturelle : l'instinct de conservation fait partie de la volonté du cosmos, alors écoute-la. »", pourquoi: "Piège : les stoïciens disent bien qu'il est naturel d'aimer la vie, mais ils ajoutent qu'il ne faut PAS craindre la mort, qui fait aussi partie de la volonté du cosmos." },
      { texte: "« La mort n'est pas à craindre, puisque tu ne seras plus là pour la ressentir quand elle arrivera. »", pourquoi: "Même conclusion, mais c'est l'argument d'Épicure (basé sur la sensation). Les stoïciens parlent de destin et de contrôle." },
      { texte: "« Personne ne peut savoir si la mort est un bien ou un mal : suspends ton jugement et reste tranquille. »", pourquoi: "C'est la position sceptique (Pyrrhon). Les stoïciens, eux, affirment que la mort est voulue par le cosmos et donc indifférente." }
    ],
    dissert: "Pour les stoïciens, la mort fait partie de la volonté du cosmos, au même titre que la vie. Comme elle est hors de notre contrôle, il est inutile de s'en inquiéter. Ce qui trouble Maxime, ce n'est donc pas la mort elle-même, mais l'opinion qu'il en a. Comme le dit Épictète, « ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont »."
  },
  {
    contexte: "Camille vient de s'acheter le dernier téléphone. Une semaine plus tard, elle veut déjà la montre qui va avec, puis les écouteurs, puis un nouvel étui. Elle se sent toujours un peu insatisfaite.",
    question: "Comment Épicure analyserait-il les désirs de Camille ?",
    choix: [
      { texte: "Ce sont des désirs vains : ils ne viennent pas de la nature, en appellent toujours d'autres et ne peuvent jamais être comblés.", bon: true, pourquoi: "Oui. Ils sont infinis et « en mouvement » : chaque désir comblé en crée un nouveau, donc plus d'insatisfaction que de plaisir." },
      { texte: "Ce sont des désirs pour le confort : aujourd'hui, la technologie fait partie de ce dont on a besoin pour bien vivre.", pourquoi: "Piège : les désirs « pour le confort » existent chez Épicure, mais ils sont limités et disparaissent une fois comblés. Ceux de Camille ne s'arrêtent jamais." },
      { texte: "Ce sont des plaisirs, donc des biens : le seul problème, c'est qu'elle n'a pas assez d'argent pour tout s'offrir.", pourquoi: "C'est vrai que tout plaisir est bon pour Épicure, mais tous ne doivent pas être poursuivis : certains amènent plus de souffrance que de plaisir." },
      { texte: "Ce sont des désirs naturels qu'elle comble trop vite : elle devrait attendre un peu avant chaque achat.", pourquoi: "Le problème n'est pas la vitesse, mais la nature du désir : il ne vient pas de la nature, mais d'idées fausses (publicité, comparaison)." }
    ],
    dissert: "Épicure distingue les désirs naturels et nécessaires, qui sont limités et faciles à combler, des désirs vains, qui sont infinis. Par exemple, une personne qui veut toujours le dernier téléphone, puis la montre assortie, puis de nouveaux écouteurs, n'arrivera jamais à l'ataraxie, puisque chaque désir comblé en crée un nouveau. Ainsi, le plaisir épicurien n'est pas d'accumuler, mais de limiter ses désirs."
  },
  {
    contexte: "Thomas a publié une vidéo sur les réseaux sociaux. Quelqu'un a écrit un commentaire méchant. Thomas est enragé, il veut répondre tout de suite et il y pense toute la soirée.",
    question: "Quel conseil lui donnerait Épictète ?",
    choix: [
      { texte: "« Ce n'est pas le commentaire qui te blesse, mais l'opinion que tu t'en fais. Laisse passer du temps avant de réagir. »", bon: true, pourquoi: "C'est presque mot pour mot Épictète : « c'est l'opinion que tu as d'eux » qui t'outrage, et « si tu gagnes du temps, tu seras plus facilement maître de toi-même »." },
      { texte: "« Ta colère est légitime, mais cache-la : un sage ne montre jamais ses émotions devant les autres. »", pourquoi: "Piège : c'est le sens courant de « stoïque » (rester impassible). Épictète ne dit pas de cacher sa colère, mais de corriger le jugement qui la cause." },
      { texte: "« Cette personne a été injuste avec toi : c'est à elle de changer d'attitude, pas à toi. »", pourquoi: "Pour Épictète, c'est l'attitude de l'ignorant : il attend son bien ou son mal des autres. Le sage n'attend que de lui-même." },
      { texte: "« Pense aux vidéos qui t'ont rendu fier : ce souvenir va compenser la peine causée par l'insulte. »", pourquoi: "Compenser une douleur par le souvenir des plaisirs passés, c'est la stratégie d'Épicure (4e remède)." }
    ],
    dissert: "Pour Épictète, la seule chose que nous contrôlons vraiment, c'est le jugement que nous portons sur les événements. Par exemple, quand quelqu'un reçoit un commentaire méchant en ligne, ce n'est pas le commentaire qui le blesse, mais l'opinion qu'il s'en fait. C'est pourquoi le sage stoïcien prend le temps de réfléchir avant de réagir : il reste ainsi maître de lui-même."
  },
  {
    contexte: "Sarah a appris qu'elle n'a pas été acceptée dans le programme universitaire qu'elle voulait. Elle pleure et répète : « C'est injuste, ça n'aurait jamais dû arriver. »",
    question: "Que lui répondrait un stoïcien ?",
    choix: [
      { texte: "« Ce refus ne dépend plus de toi. Ce qui dépend de toi, c'est la façon dont tu vas jouer le rôle qui t'est donné. »", bon: true, pourquoi: "Oui, c'est l'image de l'acteur d'Épictète : on ne choisit pas son rôle, mais on peut bien le jouer." },
      { texte: "« C'est injuste, mais tu es libre de choisir d'être heureuse : ta vie n'est pas décidée d'avance. »", pourquoi: "Piège : « notre vie n'est pas décidée d'avance », c'est la réponse d'Épicure à Hégésias. Les stoïciens sont déterministes : tout ce qui arrive est voulu par le cosmos." },
      { texte: "« Une peine aussi intense ne dure jamais longtemps : dans quelques jours, tu iras déjà mieux. »", pourquoi: "C'est Épicure : plus une douleur est intense, plus elle est courte." },
      { texte: "« Ne renonce jamais : le sage stoïcien se bat contre l'adversité jusqu'à ce qu'il obtienne ce qu'il veut. »", pourquoi: "Le résultat de l'admission n'est pas sous son contrôle. Vouloir forcer ce qu'on ne contrôle pas, c'est justement ce qui rend malheureux selon les stoïciens." }
    ],
    dissert: "Selon les stoïciens, le cosmos est rationnel et tout ce qui arrive a une raison. Il est donc inutile de lutter contre un événement qui est déjà arrivé. Par exemple, une étudiante refusée dans le programme de son choix ne peut pas changer cette décision. Par contre, elle peut choisir son attitude. Comme l'écrit Sénèque, « le destin guide celui qui l'accepte, il traîne celui qui lui résiste »."
  },
  {
    contexte: "Jules a mal au dos tous les jours depuis un accident. Les médecins disent que la douleur ne partira peut-être jamais complètement.",
    question: "Comment Épicure aiderait-il Jules à vivre avec sa douleur ?",
    choix: [
      { texte: "Une douleur qui dure longtemps est moins forte, et il peut la compenser par le souvenir des plaisirs passés et ceux à venir.", bon: true, pourquoi: "Exact, c'est le 4e remède : « il est facile de supporter la souffrance ». Épicure l'a fait lui-même sur son lit de mort (Lettre à Idoménée)." },
      { texte: "Sa douleur n'est pas vraiment un mal : c'est seulement son jugement sur la douleur qui le fait souffrir.", pourquoi: "Piège : c'est la position stoïcienne. Pour Épicure, la douleur est un vrai mal (tout mal réside dans la sensation), mais on peut la supporter." },
      { texte: "Il devrait rechercher les plaisirs les plus intenses possibles pour faire oublier sa douleur.", pourquoi: "C'est plutôt Aristippe. Épicure se méfie des plaisirs intenses qui amènent plus de souffrance." },
      { texte: "Une douleur aussi longue empêche le bonheur : il doit d'abord guérir avant de pouvoir être heureux.", pourquoi: "Ça ressemble à Hégésias (le bonheur est impossible quand le corps souffre). Épicure pense que le bonheur reste possible et même facile." }
    ],
    dissert: "Épicure reconnaît que certaines souffrances sont inévitables, mais il affirme qu'elles sont faciles à supporter. En effet, plus une douleur dure longtemps, moins elle est intense. De plus, on peut la compenser par le souvenir des plaisirs passés. Épicure en donne lui-même l'exemple dans sa Lettre à Idoménée : malgré une souffrance « inexprimable » le jour de sa mort, il trouve de la joie dans le souvenir de ses discours."
  },
  {
    contexte: "Ton amie te dit : « Moi, je suis épicurienne ! Je sors tous les soirs, je mange au resto, je bois, je profite de la vie au max ! »",
    question: "Qu'est-ce qui cloche dans ce que dit ton amie ?",
    choix: [
      { texte: "Elle confond les deux sens du mot : Épicure cherche l'absence de trouble, et certains plaisirs causent plus de souffrance qu'ils n'en valent.", bon: true, pourquoi: "Exactement. Son mode de vie ressemble plutôt à celui d'Aristippe." },
      { texte: "Elle a raison sur le fond, puisque le plaisir est le seul bien, mais le mot juste serait « hédoniste ».", pourquoi: "Piège : Épicure est bien hédoniste, mais son hédonisme est modéré. Sortir tous les soirs amène des souffrances (fatigue, dépenses) qu'il conseillerait d'éviter." },
      { texte: "Elle a raison, à condition de ne rien regretter le lendemain : seul compte le plaisir du moment présent.", pourquoi: "Profiter du moment présent sans penser au lendemain, c'est Aristippe. Épicure pense justement aux conséquences des plaisirs." },
      { texte: "Elle se trompe, car pour Épicure le bonheur ne vient pas du plaisir, mais de la vertu.", pourquoi: "C'est la position stoïcienne. Pour Épicure, le plaisir est bien « le principe et la fin de la vie bienheureuse »." }
    ],
    dissert: "Contrairement au sens courant du mot « épicurien », Épicure ne recommande pas de profiter de tous les plaisirs. Selon lui, le plus grand plaisir est l'ataraxie, c'est-à-dire l'absence de trouble. Ainsi, une personne qui fait la fête tous les soirs risque de subir plus de souffrances (fatigue, dépenses, malaises) que de plaisirs, ce qui va à l'encontre du véritable hédonisme épicurien."
  },
  {
    contexte: "Léo a menti à ses parents. Depuis, il a peur que Dieu le punisse et ça l'empêche d'être tranquille.",
    question: "Que dirait Épicure à Léo ?",
    choix: [
      { texte: "Un dieu parfaitement heureux ne se laisse pas troubler par nos actions : il ne peut donc pas être en colère contre lui.", bon: true, pourquoi: "C'est le 1er remède : les dieux ne sont pas à craindre." },
      { texte: "Les dieux n'existent pas vraiment : ce sont des inventions de la foule, il n'a donc rien à craindre.", pourquoi: "Piège ! Épicure dit que les dieux existent. Ce qui est faux, ce sont les idées que la foule s'en fait." },
      { texte: "Ce que le divin veut arrivera de toute façon : sa peur ne changera rien à ce qui lui est destiné.", pourquoi: "Un divin qui a une volonté et un destin, c'est le cosmos des stoïciens. Les dieux d'Épicure ne s'occupent pas de nous." },
      { texte: "Les dieux jugent nos actes, mais un dieu parfaitement bon finit toujours par pardonner.", pourquoi: "Pour Épicure, les dieux ne jugent rien du tout : ils sont indifférents à ce que font les humains." }
    ],
    dissert: "Pour Épicure, avoir peur des dieux est irrationnel. En effet, les dieux sont des êtres éternels dans un état de bonheur parfait. Or, un être parfaitement heureux ne peut pas se laisser troubler par les actions des humains. Il est donc impossible que les dieux se mettent en colère à cause de nos fautes, et cette peur ne fait que nous priver de l'ataraxie."
  },
  {
    contexte: "Le chat de Maya, qu'elle avait depuis 12 ans, vient de mourir. Elle est inconsolable.",
    question: "Quel exercice spirituel stoïcien Épictète lui proposerait-il ?",
    choix: [
      { texte: "Se dire « je l'ai rendu » plutôt que « je l'ai perdu » : ce qu'on aime nous est seulement prêté.", bon: true, pourquoi: "Oui, c'est l'exercice de méditer sur le changement et la mort. On profite des choses « comme les passants d'une hôtellerie »." },
      { texte: "Se rappeler les meilleurs moments passés avec son chat : ces souvenirs vont compenser sa peine.", pourquoi: "Compenser par les souvenirs heureux, c'est Épicure (4e remède)." },
      { texte: "Se dire que la mort n'est rien pour son chat, puisqu'il ne ressent plus rien maintenant.", pourquoi: "C'est l'argument d'Épicure sur la mort. Et ça ne règle pas la peine de Maya, qui vient de la perte." },
      { texte: "Ne plus montrer sa tristesse et ne plus en parler, pour prouver qu'elle est forte.", pourquoi: "C'est le sens courant de « stoïque ». Les stoïciens ne demandent pas de cacher ses émotions, mais de changer son jugement." }
    ],
    dissert: "Les stoïciens proposent des exercices spirituels pour se préparer aux pertes. Épictète recommande par exemple de ne jamais dire « je l'ai perdu », mais plutôt « je l'ai rendu ». Ainsi, une personne dont l'animal meurt peut comprendre qu'il ne lui appartenait pas vraiment : il lui avait été prêté par le cosmos. Cette façon de penser lui permet de transformer sa souffrance en acceptation."
  },
  {
    contexte: "Noah a honte d'aller à l'école avec un vieux manteau usé. Il a l'impression que tout le monde le juge.",
    question: "Qu'est-ce qu'un cynique comme Diogène lui dirait ?",
    choix: [
      { texte: "Sa honte vient d'une convention de la société ; le vrai riche, c'est celui qui se suffit à lui-même.", bon: true, pourquoi: "C'est l'esprit cynique : critiquer les artifices de la société et cultiver l'autarcie." },
      { texte: "Ce qui le trouble, ce n'est pas son manteau, mais son opinion sur ce que les autres pensent de lui.", pourquoi: "Très proche, mais c'est la formulation d'Épictète (stoïcien). Le cynique insiste plutôt sur la société et ses conventions artificielles." },
      { texte: "Avoir chaud est un désir naturel et nécessaire : un manteau simple et usé suffit amplement.", pourquoi: "C'est un raisonnement épicurien (le tri des désirs)." },
      { texte: "Il ne peut pas être certain que les autres le jugent : il devrait suspendre son jugement.", pourquoi: "C'est une réponse sceptique." }
    ],
    dissert: "Pour les cyniques, nos croyances fausses viennent de la société, qui nous fait valoriser des choses artificielles. Une personne qui a honte de porter des vêtements usés souffre donc à cause d'une convention, et non à cause d'un vrai manque. Diogène affirmait d'ailleurs que le riche est « celui qui se suffit à lui-même »."
  },
  {
    contexte: "Tu regardes une paille dans un verre d'eau : elle a l'air cassée. Ton ami dit : « Tu vois, nos sens nous mentent ! »",
    question: "Que répondrait Épicure ?",
    choix: [
      { texte: "Sa vue rapporte fidèlement ce qu'elle reçoit ; l'erreur vient du jugement qu'on ajoute à la sensation.", bon: true, pourquoi: "C'est la théorie de l'erreur d'Épicure : la sensation n'est jamais fausse, c'est notre jugement qui l'est." },
      { texte: "Ses sens se sont trompés cette fois-ci, mais en général on peut leur faire confiance.", pourquoi: "Piège : Épicure dit que les sens ne trompent JAMAIS, pas « presque jamais »." },
      { texte: "L'impression ne dépend pas de nous, mais on est responsable d'y donner ou non notre assentiment.", pourquoi: "C'est très proche de l'idée, mais c'est le vocabulaire stoïcien (impression, assentiment)." },
      { texte: "Puisque nos sens peuvent nous tromper, il ne faut jamais leur accorder notre confiance.", pourquoi: "C'est la position sceptique. Épicure est empiriste : il fait confiance aux sens." }
    ],
    dissert: "Épicure adopte une théorie de la connaissance empiriste : toute connaissance part des sensations. Selon lui, les sens ne nous trompent jamais. Par exemple, quand une paille semble cassée dans un verre d'eau, la vue rapporte fidèlement ce qu'elle perçoit. L'erreur vient plutôt du jugement que l'on porte sur cette sensation, lorsqu'on conclut que la paille est réellement brisée."
  },
  {
    contexte: "Une militante pour le climat lit Marc Aurèle et dit : « Si tout le monde accepte le monde tel qu'il est, rien ne va jamais changer ! »",
    question: "Quelle critique du stoïcisme fait-elle ?",
    choix: [
      { texte: "Accepter tout ce qui arrive mène à la passivité : le progrès dépend de ceux qui refusent le monde tel qu'il est.", bon: true, pourquoi: "C'est la critique du progrès (Angela Davis, G. B. Shaw)." },
      { texte: "Le cosmos stoïcien est censé être bon et juste, ce qui est difficile à croire devant une catastrophe écologique.", pourquoi: "C'est aussi une critique vue en classe, mais la militante ne parle pas de la bonté du cosmos : elle parle de ce qui arrive si tout le monde accepte." },
      { texte: "On ne choisit pas ses émotions : sa colère face à la crise climatique ne peut pas simplement être « jugée autrement ».", pourquoi: "Autre vraie critique des stoïciens, mais ce n'est pas celle qu'elle fait." },
      { texte: "Si tout est déterminé, on ne peut juger les gens que sur leurs intentions, ce qui contredit notre idée de la justice.", pourquoi: "Encore une vraie critique, mais elle porte sur la justice, pas sur le changement du monde." }
    ],
    dissert: "On peut toutefois reprocher aux stoïciens d'encourager une certaine passivité. En effet, si chacun accepte le monde tel qu'il est, aucune injustice ne sera jamais corrigée. Par exemple, les mouvements pour le climat ou pour les droits civiques n'auraient jamais existé si leurs militants avaient simplement accepté leur sort. Comme l'affirme Angela Davis, il faut parfois changer les choses qu'on ne peut pas accepter."
  },
  {
    contexte: "Une nageuse s'entraîne 6 heures par jour depuis 10 ans. Elle a mal partout, elle a sacrifié ses fins de semaine, mais elle dit : « Ça en vaut la peine, je veux aller aux Olympiques. »",
    question: "Quelle critique d'Épicure peut-on faire avec cet exemple ?",
    choix: [
      { texte: "Certaines vies pleines de souffrance valent la peine : le plaisir n'est peut-être pas le seul bien qu'on poursuit.", bon: true, pourquoi: "Exact. Elle choisit la souffrance pour un but qu'elle juge plus important que le plaisir." },
      { texte: "Elle montre que le bonheur est impossible quand le corps souffre autant : Hégésias avait raison contre Épicure.", pourquoi: "Elle ne dit pas qu'elle est malheureuse, au contraire : elle dit que ça en vaut la peine." },
      { texte: "Une fois ses médailles gagnées, elle risque de tomber dans l'ennui, comme le prédit Schopenhauer.", pourquoi: "C'est une vraie critique de l'hédonisme, mais ce n'est pas ce que l'exemple montre." },
      { texte: "Elle prouve que les désirs vains rendent malheureux, ce qui confirme la théorie d'Épicure.", pourquoi: "La question demande une critique. Et rien ne montre qu'elle est malheureuse." }
    ],
    dissert: "On peut cependant critiquer l'hédonisme d'Épicure. En effet, certaines vies remplies de souffrance semblent valoir la peine d'être vécues. Par exemple, une athlète olympique accepte des années de douleur et de sacrifices pour atteindre son objectif. Si le plaisir était vraiment le seul bien, un tel choix serait irrationnel. Pourtant, la plupart des gens admirent ce genre de parcours."
  },
  {
    contexte: "Un homme voulait aider une personne âgée à traverser la rue, mais il l'a fait trébucher et elle s'est cassé la hanche. Un autre homme a voulu voler une personne âgée, mais il a raté son coup et elle n'a rien eu.",
    question: "Pourquoi cet exemple pose-t-il problème aux stoïciens ?",
    choix: [
      { texte: "Ils ne peuvent juger que l'intention, puisque les conséquences ne dépendent pas de nous ; ça heurte notre idée de la justice.", bon: true, pourquoi: "Oui, c'est la critique « jugements moraux et déterminisme »." },
      { texte: "Ils devraient déclarer les deux hommes innocents, puisque tout ce qui arrive est voulu par le cosmos.", pourquoi: "Non : les stoïciens jugent l'intention, donc le voleur a un vice. Le problème est ailleurs : ils ne tiennent pas compte de la blessure réelle." },
      { texte: "Ils jugeraient plus sévèrement le premier homme, car c'est lui qui a causé une vraie blessure.", pourquoi: "C'est le contraire : pour les stoïciens, seule l'intention compte, et le premier voulait bien faire." },
      { texte: "Ils ne pourraient pas trancher, car on ne peut jamais connaître avec certitude l'intention de quelqu'un.", pourquoi: "Ce doute sur la certitude ressemble au scepticisme, pas aux stoïciens." }
    ],
    dissert: "Le déterminisme stoïcien pose aussi un problème moral. Puisque les conséquences de nos actes ne dépendent pas de nous, les stoïciens ne peuvent juger que les intentions. Ainsi, celui qui blesse quelqu'un en voulant l'aider serait plus vertueux que celui qui rate un vol. Cette conclusion semble pourtant incompatible avec notre conception de la justice, qui tient compte des gestes réellement posés."
  },
  {
    contexte: "Émilie dit : « Moi, je ne m'en fais jamais. De toute façon, on ne peut être sûr de rien, alors à quoi bon s'en faire ? »",
    question: "De quelle école Émilie se rapproche-t-elle ?",
    choix: [
      { texte: "Des sceptiques : la certitude est inaccessible, donc on suspend son jugement et on devient tranquille.", bon: true, pourquoi: "C'est Pyrrhon : suspension du jugement, puis aphasie, puis ataraxie." },
      { texte: "Des épicuriens : elle cherche l'ataraxie, c'est-à-dire l'absence de trouble dans l'âme.", pourquoi: "Piège : le but (la tranquillité) ressemble à Épicure, mais sa raison (« on ne peut être sûr de rien ») est sceptique. Épicure fait confiance aux sens." },
      { texte: "Des stoïciens : elle refuse de se laisser troubler par ce qu'elle ne contrôle pas.", pourquoi: "Elle ne parle pas de contrôle, mais de l'impossibilité de savoir." },
      { texte: "Des cyniques : elle refuse les inquiétudes artificielles que la société nous impose.", pourquoi: "Elle ne critique pas la société." }
    ],
    dissert: "Pour les sceptiques, comme Pyrrhon, la certitude n'est pas accessible aux humains. Il faut donc suspendre son jugement. Cette attitude mène d'abord à l'aphasie, puis à l'ataraxie, c'est-à-dire à la tranquillité de l'âme."
  },
  {
    contexte: "Félix est convaincu qu'il doit être le meilleur de sa classe pour être heureux. Chaque fois qu'il a moins de 90 %, il est découragé pendant des jours.",
    question: "Qu'est-ce qu'Épicure ET les stoïciens auraient en commun pour l'aider ?",
    choix: [
      { texte: "Les deux verraient dans sa souffrance le fruit d'une croyance fausse, dont la philosophie peut le libérer.", bon: true, pourquoi: "Bien vu ! C'est un point commun important : pour les deux écoles, la philosophie soigne l'âme en éliminant les fausses croyances." },
      { texte: "Les deux lui diraient que ses notes ne dépendent pas de lui et qu'il doit donc accepter ses résultats.", pourquoi: "Ça, c'est seulement stoïcien. Épicure ne parle pas de ce qui dépend de nous ou non." },
      { texte: "Les deux lui diraient que sa déception est une douleur courte, compensée par ses réussites passées.", pourquoi: "Ça, c'est seulement Épicure (4e remède)." },
      { texte: "Les deux lui diraient que la réussite est un bien, mais qu'il faut la rechercher avec modération.", pourquoi: "Pour les stoïciens, seule la vertu est un bien : la réussite est indifférente." }
    ],
    dissert: "Bien qu'ils s'opposent sur plusieurs points, Épicure et les stoïciens s'entendent sur une idée : nos souffrances viennent souvent de nos croyances fausses. Par exemple, un élève convaincu qu'il doit être le meilleur pour être heureux souffre à cause de cette idée. Pour Épicure, il s'agit d'un désir vain ; pour les stoïciens, d'un jugement sur une chose qui ne dépend pas entièrement de lui."
  }
];

const quiDit = [
  { phrase: "Le plaisir est le principe et la fin de la vie heureuse.", reponse: "Épicure", pourquoi: "C'est l'hédonisme d'Épicure (Lettre à Ménécée)." },
  { phrase: "Les seules choses bonnes sont les vertus, les seules mauvaises sont les vices.", reponse: "Stoïciens", pourquoi: "C'est la conclusion de l'argument « devoir suppose pouvoir »." },
  { phrase: "Nos souffrances viennent souvent de nos croyances fausses.", reponse: "Les deux", pourquoi: "Épicure : les fausses croyances troublent l'âme. Stoïciens : ce sont nos opinions qui nous troublent." },
  { phrase: "Tout ce qui existe, ce sont des atomes et du vide.", reponse: "Épicure", pourquoi: "C'est le matérialisme atomiste d'Épicure." },
  { phrase: "Dieu, c'est le cosmos lui-même.", reponse: "Stoïciens", pourquoi: "C'est le panthéisme stoïcien." },
  { phrase: "Il ne faut pas craindre la mort.", reponse: "Les deux", pourquoi: "Épicure : la mort n'est rien pour nous (on ne la ressent pas). Stoïciens : c'est la volonté du cosmos et ça ne dépend pas de nous. Même conclusion, raisons différentes !" },
  { phrase: "Tout ce qui arrive est déterminé, et on ne peut pas changer son destin.", reponse: "Stoïciens", pourquoi: "Déterminisme et fatalisme stoïciens. Épicure, lui, pense qu'on est libres et que le monde est indéterminé." },
  { phrase: "On est libres de choisir d'être heureux, notre vie n'est pas décidée d'avance par le destin.", reponse: "Épicure", pourquoi: "C'est la réponse d'Épicure à Hégésias." },
  { phrase: "Les dieux ne s'occupent pas des humains.", reponse: "Épicure", pourquoi: "Pour Épicure, les dieux sont heureux et indifférents. Pour les stoïciens, au contraire, le cosmos divin a une volonté et un but (providence)." },
  { phrase: "La douleur est un véritable mal.", reponse: "Épicure", pourquoi: "Pour Épicure, tout mal réside dans la sensation. Pour les stoïciens, la douleur est indifférente : le seul mal, c'est le vice." },
  { phrase: "Il faut distinguer ce qui dépend de nous et ce qui ne dépend pas de nous.", reponse: "Stoïciens", pourquoi: "C'est le cœur de l'éthique stoïcienne (Épictète)." },
  { phrase: "La philosophie est une sorte de médecine pour l'âme.", reponse: "Les deux", pourquoi: "Épicure le dit explicitement (« vide est le discours du philosophe qui ne guérit aucune affection de l'âme »), et les stoïciens utilisent des exercices spirituels pour la même raison." },
  { phrase: "Le bonheur, c'est l'absence de trouble (ataraxie).", reponse: "Épicure", pourquoi: "L'ataraxie est au centre de l'éthique d'Épicure. Les stoïciens parlent plutôt d'indifférence et d'équanimité." },
  { phrase: "Ce que la nature veut vraiment, ce n'est pas le plaisir, mais se conserver et vivre en harmonie avec le cosmos.", reponse: "Stoïciens", pourquoi: "C'est une critique directe de l'hédonisme d'Épicure." },
  { phrase: "Nos sens ne nous trompent jamais, c'est notre jugement qui se trompe.", reponse: "Épicure", pourquoi: "C'est la théorie de l'erreur d'Épicure. Les stoïciens disent quelque chose de proche, mais avec le vocabulaire de l'assentiment." },
  { phrase: "L'erreur vient de l'assentiment qu'on donne à une représentation fausse.", reponse: "Stoïciens", pourquoi: "Impression (hors contrôle) + assentiment (sous contrôle) : c'est la théorie stoïcienne de la connaissance." },
  { phrase: "Il faut désirer ce qui est présent.", reponse: "Stoïciens", pourquoi: "Marc Aurèle : agir comme si chaque action était la dernière, car on ne contrôle pas demain." },
  { phrase: "Il faut limiter ses désirs pour être heureux.", reponse: "Les deux", pourquoi: "Épicure : éviter les désirs vains. Stoïciens : choisir ses désirs, désirer ce que la nature veut." },
  { phrase: "L'âme survit à la mort du corps.", reponse: "Aucun des deux", pourquoi: "Piège ! Pour Épicure, l'âme est faite d'atomes qui se dispersent. Pour les stoïciens, la mort est un retour à l'unité du cosmos, pas une survie personnelle." },
  { phrase: "Il faut profiter de tous les plaisirs du moment présent.", reponse: "Aucun des deux", pourquoi: "C'est Aristippe de Cyrène. Épicure est un hédoniste modéré, et les stoïciens ne cherchent pas le plaisir." },
  { phrase: "Le bonheur est impossible, car le corps souffre trop et la Fortune empêche nos espoirs.", reponse: "Aucun des deux", pourquoi: "C'est Hégésias, l'hédoniste pessimiste. Épicure et les stoïciens pensent tous les deux que le bonheur est possible." },
  { phrase: "La douleur physique n'est pas un mal.", reponse: "Stoïciens", pourquoi: "Pour les stoïciens, elle est indifférente : seul le vice est un mal. Pour Épicure, elle est un vrai mal, même si on peut la supporter." },
  { phrase: "On ne peut jamais être certain de rien, il faut suspendre son jugement.", reponse: "Aucun des deux", pourquoi: "C'est le scepticisme de Pyrrhon. Épicure fait confiance aux sens, et les stoïciens pensent qu'on peut connaître par l'assentiment donné aux bonnes représentations." },
  { phrase: "Notre malheur vient de croire qu'on contrôle ce qu'on ne contrôle pas.", reponse: "Stoïciens", pourquoi: "C'est la réponse stoïcienne à « comment nos croyances fausses nous rendent malheureux ». Épicure parle plutôt de croyances qui font paraître le bonheur difficile." }
];

const idees = [
  {
    sujet: "Faut-il craindre la mort ?",
    epicure: [
      "Non. La mort n'est rien pour nous : « quand nous sommes, la mort n'est pas là, et quand la mort est là, nous ne sommes plus ».",
      "L'âme est faite d'atomes qui se dispersent à la mort : il ne reste personne pour souffrir.",
      "La mort ne contient ni plaisir ni souffrance, donc elle n'est ni bonne ni mauvaise.",
      "Craindre la mort, c'est souffrir maintenant pour rien : c'est une fausse croyance (2e remède)."
    ],
    stoiciens: [
      "Non. La mort fait partie de la volonté du cosmos, autant que la vie.",
      "C'est un retour à l'unité du cosmos : « je dois venir comme l'heure et passer comme elle » (Épictète).",
      "La mort ne dépend pas de nous, donc elle est indifférente.",
      "Ce qui nous effraie, c'est notre opinion sur la mort, pas la mort (Épictète et l'exemple de Socrate).",
      "Exercice spirituel : méditer sur la mort pour s'y préparer."
    ],
    critiques: [
      "On peut craindre de perdre tout ce qu'on aurait pu vivre (projets, proches) : la mort nous prive de quelque chose, même si on ne la ressent pas.",
      "On ne choisit pas ses émotions : la peur de la mort est peut-être un instinct naturel (même les stoïciens parlent d'instinct de conservation).",
      "La peur de la mort nous pousse à prendre soin de nous (porter sa ceinture, aller chez le médecin)."
    ],
    exemples: [
      "Quelqu'un qui a peur de prendre l'avion.",
      "Une personne qui reçoit un diagnostic grave.",
      "L'anxiété face aux changements climatiques ou aux catastrophes."
    ]
  },
  {
    sujet: "Peut-on être heureux en souffrant ?",
    epicure: [
      "La souffrance est un vrai mal, mais elle est facile à supporter (4e remède).",
      "Douleur intense = courte ; douleur longue = faible.",
      "On peut la compenser par le souvenir des plaisirs passés et l'anticipation des plaisirs futurs.",
      "Exemple d'Épicure lui-même : Lettre à Idoménée, heureux le jour de sa mort malgré la douleur.",
      "Beaucoup de souffrances sont inutiles : elles viennent des désirs vains et des fausses croyances."
    ],
    stoiciens: [
      "Oui. La souffrance physique ne dépend pas de nous, donc elle est indifférente : seul le vice est un mal.",
      "Il faut accepter la souffrance qu'on ne contrôle pas et se débarrasser de celle qui vient de nos opinions.",
      "« Ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont. »",
      "La philosophie peut rendre heureux même celui qui n'a rien (Épictète était esclave)."
    ],
    critiques: [
      "Hégésias et Schopenhauer : la vie oscille entre souffrance et ennui, le bonheur est peut-être impossible.",
      "Certaines souffrances (dépression, douleur chronique, guerre) semblent impossibles à « juger autrement ».",
      "Peut-on vraiment choisir nos émotions ?",
      "Certaines vies de souffrance en valent la peine (athlète, parent, militant) : la souffrance peut avoir un sens."
    ],
    exemples: [
      "Un athlète qui s'entraîne malgré la douleur.",
      "Une personne atteinte de douleur chronique.",
      "Un étudiant qui vit un échec."
    ]
  },
  {
    sujet: "Faut-il limiter ses désirs pour être heureux ?",
    epicure: [
      "Oui. Il faut combler les désirs naturels et nécessaires (pour vivre, pour le confort, pour le bonheur).",
      "Il faut éviter les désirs vains : infinis (impossibles à combler) et en mouvement (ils en créent d'autres).",
      "Le plus grand plaisir, c'est la fin d'une douleur et l'ataraxie, pas l'accumulation.",
      "Ce qui est bon peut être obtenu facilement (3e remède)."
    ],
    stoiciens: [
      "Oui. Il faut choisir ses désirs et ses aversions.",
      "Désirer ce qui est présent, car on ne contrôle pas demain.",
      "Désirer ce que la nature veut : se conserver, contribuer au cosmos, vivre en harmonie avec lui.",
      "Certains désirs viennent de l'éducation ou de fausses croyances.",
      "Ne pas désirer ce qui ne dépend pas de nous (richesse, réputation)."
    ],
    critiques: [
      "Sans ambition ni désir, il n'y aurait pas de progrès (sciences, arts, droits).",
      "Schopenhauer : une fois tous les désirs comblés, on tombe dans l'ennui.",
      "Qui décide de ce qui est « naturel » ? Les besoins changent avec la société (ex. : Internet)."
    ],
    exemples: [
      "La surconsommation, vouloir toujours le dernier téléphone.",
      "Les réseaux sociaux qui créent des envies (influenceurs).",
      "Le minimalisme comme mode de vie."
    ]
  },
  {
    sujet: "Le bonheur dépend-il de nous ?",
    epicure: [
      "Oui. On n'est pas déterminés par le destin, on est libres de choisir d'être heureux (contre Hégésias).",
      "Le bonheur est même facile : il suffit de rejeter les fausses croyances et de trier ses désirs.",
      "La philosophie nous libère de la souffrance du corps et du trouble de l'âme."
    ],
    stoiciens: [
      "Oui, mais seulement en partie : on ne contrôle pas les événements, mais on contrôle notre jugement sur eux.",
      "Le bonheur ne vient jamais des autres ni des choses extérieures : « le philosophe n'attend que de lui-même tout son bien ».",
      "« Veuille que ce qui arrive arrive comme il arrive et tu seras heureux. »",
      "Image de l'acteur : on ne choisit pas son rôle, mais on peut bien le jouer."
    ],
    critiques: [
      "Les conditions de vie (pauvreté, maladie, guerre) influencent énormément le bonheur : est-on vraiment tous libres d'être heureux ?",
      "On ne choisit pas toujours ses émotions ni ses croyances.",
      "Paradoxe stoïcien : si tout est déterminé, comment peut-on choisir son attitude ?"
    ],
    exemples: [
      "Deux personnes qui vivent le même échec, mais réagissent différemment.",
      "Une personne en situation de pauvreté.",
      "Les thérapies cognitivo-comportementales (TCC), inspirées des stoïciens."
    ]
  },
  {
    sujet: "Faut-il accepter les choses qu'on ne peut pas changer ?",
    epicure: [
      "Épicure ne croit pas au destin : le monde est fait d'atomes, sans plan.",
      "Mais il accepte les souffrances inévitables et apprend à les supporter (4e remède).",
      "Il faut accepter la mort, car elle n'est rien pour nous."
    ],
    stoiciens: [
      "Oui, c'est le cœur de leur éthique : ne pas chercher à changer ce qui est hors de notre contrôle, mais s'y ajuster.",
      "Le cosmos est rationnel, beau, juste et bon : tout ce qui arrive est justifié.",
      "« Le destin guide celui qui l'accepte, il traîne celui qui lui résiste » (Sénèque).",
      "Marc Aurèle : aimer du fond du cœur tout ce qui nous arrive."
    ],
    critiques: [
      "Angela Davis : « I am changing the things I cannot accept. »",
      "G. B. Shaw : tout progrès dépend de l'homme « déraisonnable » qui veut adapter le monde.",
      "Accepter l'injustice peut nous rendre complices.",
      "Difficile de croire que les guerres et les maladies sont « justes et bonnes »."
    ],
    exemples: [
      "Les militants pour le climat.",
      "Le mouvement des droits civiques aux États-Unis (Angela Davis).",
      "Accepter une rupture amoureuse."
    ]
  },
  {
    sujet: "Le plaisir est-il le bien le plus important ?",
    epicure: [
      "Oui. Le plaisir est le seul bien intrinsèque (bon en lui-même).",
      "Argument : tout le monde cherche le plaisir et fuit la souffrance (hédonisme psychologique), donc il faut chercher le plaisir (hédonisme éthique).",
      "Mais un plaisir modéré : l'ataraxie, pas les excès (contre Aristippe).",
      "Lien avec sa physique : tout bien et tout mal résident dans la sensation."
    ],
    stoiciens: [
      "Non. Le seul bien, c'est la vertu (argument « devoir suppose pouvoir »).",
      "Le plaisir ne dépend pas entièrement de nous, donc il est indifférent.",
      "Ce que la nature veut, ce n'est pas le plaisir, mais se conserver et vivre en harmonie avec le cosmos.",
      "« Le souverain bien, c'est une âme qui méprise les événements extérieurs et se réjouit par la vertu » (Sénèque)."
    ],
    critiques: [
      "Tout le monde cherche-t-il vraiment le plaisir ? (sacrifice, devoir, vérité)",
      "Des vies faciles qui ne sont pas bonnes, des vies de souffrance qui en valent la peine.",
      "Contre les stoïciens : est-il vraiment possible d'être indifférent au plaisir et à la douleur ?"
    ],
    exemples: [
      "Un parent qui se sacrifie pour son enfant.",
      "Un lanceur d'alerte qui dit la vérité malgré les conséquences.",
      "Quelqu'un qui choisit un métier difficile mais qui a du sens."
    ]
  },
  {
    sujet: "D'où viennent nos malheurs ?",
    epicure: [
      "De nos fausses croyances : peur des dieux, peur de la mort, croire que le bonheur est difficile.",
      "De nos désirs vains, qui sont infinis.",
      "Nos erreurs viennent de notre jugement sur les sensations, des opinions des autres et des coutumes."
    ],
    stoiciens: [
      "De nos opinions sur les choses, pas des choses elles-mêmes (Épictète).",
      "De notre discours intérieur, des mots et des concepts trompeurs.",
      "De l'illusion de pouvoir contrôler ce qu'on ne contrôle pas.",
      "D'attendre notre bonheur des autres plutôt que de nous-mêmes."
    ],
    critiques: [
      "Certains malheurs sont bien réels et ne viennent pas de nos opinions (guerre, maladie, pauvreté).",
      "Dire que le malheur vient de nos opinions peut culpabiliser les gens qui souffrent.",
      "Les cyniques diraient que nos malheurs viennent surtout de la société et de ses conventions."
    ],
    exemples: [
      "L'anxiété de performance à l'école.",
      "La comparaison sur les réseaux sociaux.",
      "Les TCC, qui travaillent sur les pensées automatiques."
    ]
  }
];

const sujets = [
  {
    titre: "Faut-il craindre la mort ?",
    intro: {
      amene: "Aujourd'hui, l'anxiété liée à la santé ou aux catastrophes est très répandue, et la peur de mourir influence plusieurs de nos décisions. Cette question préoccupait déjà les philosophes de l'Antiquité, qui y voyaient l'un des principaux obstacles au bonheur.",
      pose: "Spontanément, la plupart des gens répondent qu'il est normal de craindre la mort, puisqu'elle met fin à tout ce qui compte pour nous. Pourtant, cette peur nous fait souffrir dès maintenant, pour un événement que nous ne vivrons jamais vraiment de l'intérieur. Est-il alors raisonnable de la craindre ?",
      divise: "Nous verrons d'abord la position d'Épicure, puis celle des stoïciens, avant de montrer que, malgré leurs arguments, une certaine crainte de la mort reste légitime."
    },
    etapes: [
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quelle est la meilleure façon d'énoncer la réponse d'Épicure ?",
        choix: [
          { texte: "Selon Épicure, il ne faut pas craindre la mort, car elle n'est rien pour nous : tant que nous vivons, elle n'est pas là, et quand elle arrive, nous ne sommes plus là pour la ressentir.", bon: true, pourquoi: "Réponse précise : elle dit non ET pourquoi, avec la bonne raison." },
          { texte: "Selon Épicure, il ne faut pas craindre la mort, car l'âme est immortelle et ne souffre donc pas de la mort du corps.", pourquoi: "La conclusion est bonne, mais la raison est fausse : pour Épicure, l'âme est faite d'atomes et meurt avec le corps." },
          { texte: "Selon Épicure, il ne faut pas craindre la mort, car elle fait partie de l'ordre naturel et ne dépend pas de nous.", pourquoi: "C'est la raison des stoïciens (le contrôle, l'ordre du cosmos), pas celle d'Épicure." }
        ]
      },
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quel lien avec sa théorie permet le mieux d'expliquer cette réponse ?",
        choix: [
          { texte: "Sa physique matérialiste : l'âme est faite d'atomes qui se dispersent à la mort, donc il ne reste plus rien pour ressentir.", bon: true, pourquoi: "Excellent : tu montres que l'éthique d'Épicure découle de sa physique." },
          { texte: "Sa théorie des désirs : vouloir vivre éternellement est un désir vain, qui ne peut jamais être comblé.", pourquoi: "Ce n'est pas faux, mais ça n'explique pas POURQUOI la mort n'est rien pour nous. Le lien avec les atomes de l'âme est beaucoup plus direct." },
          { texte: "Sa théorie de la connaissance : nos sens ne nous montrent rien de ce qui vient après la mort, donc on ne peut rien en savoir.", pourquoi: "Ça ressemble au scepticisme. Épicure ne dit pas qu'on ne peut rien savoir : il affirme que la mort n'est rien." }
        ]
      },
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quel argument d'Épicure est bien formulé ?",
        choix: [
          { texte: "1. Si la mort nous affecte, c'est de notre vivant ou quand on est mort. 2. De notre vivant, elle n'est pas là. 3. Quand on est mort, on n'existe plus. C. La mort ne nous affecte jamais.", bon: true, pourquoi: "Bien structuré : les prémisses mènent logiquement à la conclusion." },
          { texte: "1. La mort fait partie de l'ordre du cosmos. 2. On ne peut pas changer l'ordre du cosmos. C. Il est inutile de craindre la mort.", pourquoi: "Argument valide, mais stoïcien ! Garde-le pour ton 2e paragraphe." },
          { texte: "1. Tout le monde finit par mourir. 2. Ce qui est naturel ne peut pas être mauvais. C. La mort n'est pas à craindre.", pourquoi: "« La mort est naturelle », c'est la position des cyniques. Épicure, lui, raisonne à partir de la sensation." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quelle est la meilleure façon d'énoncer la réponse des stoïciens ?",
        choix: [
          { texte: "Pour les stoïciens, il ne faut pas craindre la mort parce qu'elle est voulue par le cosmos et ne dépend pas de nous : seule notre opinion sur elle peut nous troubler.", bon: true, pourquoi: "Précis, et ça montre la différence avec Épicure : même conclusion, autres raisons." },
          { texte: "Pour les stoïciens, il ne faut pas craindre la mort, car une fois morts, nous ne ressentons plus aucune souffrance.", pourquoi: "C'est la raison d'Épicure (la sensation), pas celle des stoïciens." },
          { texte: "Pour les stoïciens, il faut rester impassible devant la mort et ne jamais montrer sa peur aux autres.", pourquoi: "C'est le sens courant de « stoïque ». Il ne s'agit pas de cacher sa peur, mais de ne plus l'avoir en changeant son jugement." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quel exemple illustre le mieux la position stoïcienne ?",
        choix: [
          { texte: "Une personne qui apprend qu'elle a une maladie incurable ne peut pas changer ce diagnostic, mais elle peut choisir comment vivre le temps qu'il lui reste.", bon: true, pourquoi: "Exemple original et bien relié à la théorie (ce qui dépend de nous et ce qui n'en dépend pas)." },
          { texte: "Une personne malade qui se rappelle ses plus beaux souvenirs pour oublier sa peur de mourir.", pourquoi: "Compenser par les souvenirs, c'est Épicure." },
          { texte: "Une personne malade qui refuse de penser à sa mort et continue sa vie comme si de rien n'était.", pourquoi: "Au contraire, les stoïciens méditent sur la mort pour s'y préparer (exercice spirituel III)." }
        ]
      },
      {
        partie: "Paragraphe 3 : ta position",
        question: "Quel argument critique est le plus pertinent pour ce sujet ?",
        choix: [
          { texte: "Même si on ne ressent pas la mort, elle nous prive de tout ce qu'on aurait pu vivre : il est donc légitime de craindre cette perte.", bon: true, pourquoi: "Très bon : ça attaque directement la prémisse d'Épicure (« ce qui ne nous affecte pas n'est rien pour nous »)." },
          { texte: "Épicure a tort, car la mort fait souffrir : beaucoup de gens meurent dans de grandes douleurs.", pourquoi: "Ça confond mourir et être mort. La douleur avant la mort arrive de notre vivant, et Épicure y répond avec le 4e remède." },
          { texte: "Les stoïciens ont tort, car la mort n'est pas voulue par un cosmos : c'est seulement des atomes qui se dispersent.", pourquoi: "Ce n'est pas TON argument, c'est la physique d'Épicure. Le paragraphe 3 demande une réflexion critique personnelle." }
        ]
      }
    ],
    modele: [
      { titre: "Paragraphe 1 : Épicure", html: `<span class="m-these">Selon Épicure, il ne faut pas craindre la mort, car elle n'est rien pour nous.</span> <span class="m-explication">Pour comprendre cette thèse, il faut se rappeler que, pour lui, seuls les atomes et le vide existent. L'âme est donc elle aussi composée d'atomes, mêlés à ceux du corps. Au moment de la mort, ces atomes se dispersent : il ne reste plus personne pour ressentir quoi que ce soit. Or, pour Épicure, tout bien et tout mal résident dans la sensation.</span> <span class="m-argument">Il en conclut que la mort ne peut nous affecter ni de notre vivant, puisqu'elle n'est pas encore là, ni quand nous sommes morts, puisque nous n'existons plus. Comme il l'écrit : « quand nous sommes, la mort n'est pas là, et quand la mort est là, c'est nous qui ne sommes pas ».</span> <span class="m-exemple">Ainsi, une personne qui n'ose pas prendre l'avion de peur d'un écrasement souffre maintenant pour un événement qui, s'il arrive, ne lui fera jamais mal.</span> <span class="m-lien">Cette peur est donc une croyance fausse, qui nous empêche d'atteindre l'ataraxie.</span>` },
      { titre: "Paragraphe 2 : les stoïciens", html: `<span class="m-these">Les stoïciens arrivent à la même conclusion, mais pour des raisons différentes : il ne faut pas craindre la mort, car elle fait partie de la volonté du cosmos et ne dépend pas de nous.</span> <span class="m-explication">Pour eux, Dieu est le cosmos lui-même, un être rationnel dont chaque événement a une cause et une raison. La mort n'est qu'un retour à l'unité du tout. Comme elle est hors de notre contrôle, elle n'est ni bonne ni mauvaise : elle est indifférente. Seule notre opinion sur la mort peut nous troubler.</span> <span class="m-argument">En effet, puisque le bien est ce qu'on a le devoir de faire et qu'on ne peut avoir le devoir que de ce qu'on peut choisir, seules nos attitudes peuvent être bonnes ou mauvaises.</span> <span class="m-exemple">Par exemple, une personne qui reçoit un diagnostic incurable ne peut pas changer sa maladie. Elle peut cependant choisir de vivre le temps qui lui reste avec sérénité.</span> <span class="m-lien">Comme le dit Épictète, « je dois venir comme l'heure et passer comme elle ».</span>` },
      { titre: "Paragraphe 3 : ta position", html: `<span class="m-these">Malgré la force de ces arguments, il semble légitime de ressentir une certaine crainte face à la mort.</span> <span class="m-argument">En effet, Épicure affirme que ce qui ne nous affecte pas n'est rien pour nous. Pourtant, la mort nous prive de tout ce que nous aurions pu vivre. Un jeune qui meurt à vingt ans perd des années de projets, d'amitiés et d'expériences, même s'il ne ressent pas cette perte.</span> <span class="m-explication">De plus, les stoïciens reconnaissent eux-mêmes que l'instinct de conservation est naturel. Il paraît donc difficile de demander à quelqu'un de ne ressentir aucune peur face à ce que sa propre nature le pousse à éviter.</span> <span class="m-lien">Ainsi, s'il est inutile de se laisser paralyser par la peur de la mort, cette crainte reste, dans une certaine mesure, raisonnable.</span>` }
    ]
  },
  {
    titre: "Peut-on être heureux malgré la souffrance ?",
    intro: {
      amene: "Que ce soit à cause d'une maladie, d'une perte ou d'un échec, personne n'échappe complètement à la souffrance. Les philosophes de l'époque hellénistique, qui vivaient dans un monde instable après les conquêtes d'Alexandre, se sont demandé comment rester heureux dans ces conditions.",
      pose: "On pense souvent que le bonheur est simplement l'absence de souffrance : tant qu'on a mal, on ne peut pas être heureux. Pourtant, certaines personnes semblent sereines malgré de grandes épreuves. La souffrance empêche-t-elle vraiment le bonheur ?",
      divise: "Nous présenterons d'abord la réponse d'Épicure, puis celle des stoïciens, et nous défendrons ensuite que leur confiance dans notre capacité à surmonter la souffrance est exagérée."
    },
    etapes: [
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quelle est la réponse précise d'Épicure ?",
        choix: [
          { texte: "Pour Épicure, la souffrance est un vrai mal, mais on peut quand même être heureux, car la plupart des souffrances sont inutiles et les autres sont faciles à supporter.", bon: true, pourquoi: "Nuancé : la douleur est un mal (il est hédoniste) ET le bonheur reste possible." },
          { texte: "Pour Épicure, la souffrance n'empêche pas le bonheur, car c'est seulement notre opinion sur la douleur qui nous fait souffrir.", pourquoi: "C'est l'idée d'Épictète. Pour Épicure, la douleur est un vrai mal, pas seulement une opinion." },
          { texte: "Pour Épicure, on n'est heureux que si l'on évite toute souffrance, ce qui est rarement possible dans une vie.", pourquoi: "Ça se rapproche d'Hégésias. Épicure pense au contraire que le bonheur est facile." }
        ]
      },
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quelle explication est la plus complète ?",
        choix: [
          { texte: "Plus une douleur est intense, plus elle est courte ; plus elle est longue, moins elle est intense. On peut aussi la compenser par des souvenirs heureux.", bon: true, pourquoi: "C'est le 4e remède au complet." },
          { texte: "Il faut accepter la souffrance qu'on ne contrôle pas et se libérer de celle qui vient de nos opinions.", pourquoi: "C'est la position stoïcienne sur la souffrance." },
          { texte: "Il faut s'entraîner à endurer la souffrance pour qu'elle nous touche de moins en moins.", pourquoi: "C'est la méthode des cyniques (Diogène dans le sable brûlant)." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quel est le meilleur argument stoïcien pour ce sujet ?",
        choix: [
          { texte: "1. Le bien, c'est ce qu'on a le devoir de faire. 2. On n'a le devoir que de ce qu'on peut choisir. 3. On ne peut choisir que nos attitudes. C. Seule la vertu est un bien, donc la douleur n'est pas un mal.", bon: true, pourquoi: "C'est l'argument central des stoïciens, et il répond au sujet : si la douleur n'est pas un mal, elle n'empêche pas le bonheur." },
          { texte: "1. Le cosmos est rationnel et bon. 2. Tout ce qui arrive est voulu par le cosmos. C. La douleur est un bien.", pourquoi: "Piège : pour les stoïciens, la douleur n'est pas un bien, elle est INDIFFÉRENTE. Seule la vertu est un bien." },
          { texte: "1. Tout bien et tout mal résident dans la sensation. 2. La douleur est une sensation désagréable. C. La douleur est un mal.", pourquoi: "C'est un raisonnement épicurien." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quelle phrase fait le meilleur lien entre les deux philosophes ?",
        choix: [
          { texte: "Contrairement à Épicure, qui voit la douleur comme un mal à gérer, les stoïciens la jugent indifférente, puisqu'elle ne dépend pas de nous.", bon: true, pourquoi: "« Contrairement à » montre la différence, « puisque » donne la raison." },
          { texte: "Comme Épicure, les stoïciens considèrent la douleur comme un mal, mais ils pensent qu'on peut la rendre indifférente par la pensée.", pourquoi: "Pour les stoïciens, la douleur n'est pas un mal du tout. La comparaison est fausse." },
          { texte: "De plus, les stoïciens parlent eux aussi de la souffrance, mais d'une manière assez différente d'Épicure.", pourquoi: "« De plus » ne montre pas d'opposition, et « assez différente » ne dit pas en quoi." }
        ]
      },
      {
        partie: "Paragraphe 3 : ta position",
        question: "Quelle critique est la plus solide ?",
        choix: [
          { texte: "On ne choisit pas toujours nos émotions : une personne en dépression ne peut pas simplement décider de juger sa situation autrement.", bon: true, pourquoi: "C'est une critique vue en classe, avec un exemple concret." },
          { texte: "Épicure se contredit, car il dit que la douleur est un mal tout en affirmant qu'on peut être heureux en souffrant.", pourquoi: "Ce n'est pas une contradiction : il explique que la douleur se supporte et se compense. Cette critique ne tient pas." },
          { texte: "La souffrance peut être utile, puisqu'elle nous avertit d'un danger, comme la douleur d'une brûlure.", pourquoi: "C'est vrai, mais ça ne répond pas à la question : peut-on être heureux en souffrant ?" }
        ]
      }
    ],
    modele: [
      { titre: "Paragraphe 1 : Épicure", html: `<span class="m-these">Pour Épicure, la souffrance est un véritable mal, mais elle n'empêche pas d'être heureux.</span> <span class="m-explication">En tant qu'hédoniste, il considère que le plaisir est le seul bien recherché pour lui-même et que tout mal réside dans la sensation. Cependant, son hédonisme est modéré : le bonheur consiste surtout dans l'ataraxie, c'est-à-dire l'absence de trouble. Selon lui, la plupart de nos souffrances sont inutiles, car elles viennent de croyances fausses et de désirs vains.</span> <span class="m-argument">Quant aux souffrances inévitables, elles sont faciles à supporter : plus une douleur est intense, plus elle est brève, et plus elle dure, moins elle est forte. On peut aussi la compenser par le souvenir des plaisirs passés.</span> <span class="m-exemple">Épicure en donne lui-même l'exemple : le jour de sa mort, malgré une douleur « inexprimable », il se dit heureux grâce au souvenir de ses discours.</span>` },
      { titre: "Paragraphe 2 : les stoïciens", html: `<span class="m-these">Contrairement à Épicure, les stoïciens affirment que la douleur n'est pas un mal du tout : on peut donc être pleinement heureux en souffrant.</span> <span class="m-argument">Leur raisonnement repose sur l'idée que le devoir suppose le pouvoir. Puisqu'on ne peut avoir le devoir de faire que ce qu'on peut choisir, et qu'on ne choisit que nos attitudes, seules la vertu et le vice peuvent être bons ou mauvais.</span> <span class="m-explication">La douleur physique, qui ne dépend pas de nous, est donc indifférente. Ce qui nous fait réellement souffrir, c'est l'opinion que nous avons de ce qui nous arrive. Comme le dit Épictète, « ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont ».</span> <span class="m-exemple">Par exemple, deux étudiants qui échouent au même examen peuvent réagir très différemment : l'un se décourage, l'autre y voit une occasion d'apprendre.</span>` },
      { titre: "Paragraphe 3 : ta position", html: `<span class="m-these">Ces deux philosophies me semblent toutefois surestimer notre capacité à maîtriser la souffrance.</span> <span class="m-argument">En effet, elles supposent que nous pouvons choisir nos croyances et nos émotions. Or, une personne en dépression ne peut pas simplement décider de voir sa situation autrement, et une douleur chronique ne devient pas toujours plus faible avec le temps.</span> <span class="m-lien">Ainsi, même si changer notre regard sur les épreuves peut nous aider, il serait injuste de faire croire aux personnes qui souffrent que leur malheur vient seulement de leurs opinions.</span>` }
    ]
  },
  {
    titre: "Faut-il accepter ce qu'on ne peut pas changer ?",
    intro: {
      amene: "Aujourd'hui, les livres de développement personnel et les thérapies cognitivo-comportementales s'inspirent beaucoup des stoïciens et nous invitent à « lâcher prise ». Pourtant, plusieurs mouvements sociaux affirment au contraire qu'il ne faut jamais accepter l'injustice.",
      pose: "Il semble raisonnable de dire qu'il ne sert à rien de se battre contre ce qu'on ne peut pas changer. Mais comment savoir d'avance ce qui est vraiment impossible à changer ? Et accepter, n'est-ce pas parfois abandonner ?",
      divise: "Nous verrons d'abord la position d'Épicure, puis celle des stoïciens, avant de défendre l'idée que l'acceptation doit avoir des limites."
    },
    etapes: [
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quelle est la nuance importante à faire sur Épicure ?",
        choix: [
          { texte: "Épicure ne croit pas au destin (le monde est fait d'atomes, sans plan), mais il accepte les souffrances inévitables et la mort, qu'il apprend à ne pas craindre.", bon: true, pourquoi: "Bonne nuance : il n'est pas fataliste, mais il accepte l'inévitable." },
          { texte: "Épicure pense, comme les stoïciens, que tout est déterminé, mais il en conclut qu'il faut profiter du plaisir présent.", pourquoi: "Épicure n'est pas déterministe : il répond à Hégésias que notre vie n'est pas décidée d'avance." },
          { texte: "Épicure pense que nous sommes libres, donc qu'il ne faut accepter aucune souffrance, puisqu'on peut toujours l'éviter.", pourquoi: "Piège : il reconnaît que certaines souffrances sont inévitables, et il apprend à les supporter." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quel lien avec la physique stoïcienne explique leur position ?",
        choix: [
          { texte: "Le cosmos est un être rationnel et bon, où tout est déterminé et justifié : résister au destin est donc inutile et déraisonnable.", bon: true, pourquoi: "Excellent : l'éthique (accepter) vient de la physique (déterminisme, providence)." },
          { texte: "Le cosmos est fait d'atomes qui bougent sans but : il est donc inutile de vouloir le contrôler.", pourquoi: "C'est la physique d'Épicure." },
          { texte: "Le cosmos est rationnel, mais les humains peuvent en changer le cours grâce à leur raison.", pourquoi: "C'est contraire au fatalisme stoïcien : on ne peut pas changer ce qui arrive." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quelle citation est la plus pertinente ici ?",
        choix: [
          { texte: "« Le destin guide celui qui l'accepte, il traîne celui qui lui résiste. » (Sénèque)", bon: true, pourquoi: "Parfaite ici : elle parle directement d'accepter son destin." },
          { texte: "« Ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont. » (Épictète)", pourquoi: "Bonne citation stoïcienne, mais elle porte sur nos opinions. Celle de Sénèque parle directement d'accepter ce qu'on ne peut pas changer." },
          { texte: "« I am no longer accepting the things I cannot change. I am changing the things I cannot accept. » (Angela Davis)", pourquoi: "C'est une critique des stoïciens : garde-la pour ton 3e paragraphe." }
        ]
      },
      {
        partie: "Paragraphe 3 : ta position",
        question: "Quel argument critique fonctionne le mieux ?",
        choix: [
          { texte: "Si tout le monde acceptait ce qui semble impossible à changer, aucun progrès social n'aurait eu lieu : il faut parfois refuser l'inacceptable.", bon: true, pourquoi: "C'est la critique du progrès vue en classe." },
          { texte: "Accepter ce qu'on ne peut pas changer est sage, puisque lutter contre l'impossible ne fait que créer de la souffrance.", pourquoi: "C'est un bon argument, mais il APPUIE les stoïciens. La question demande une critique." },
          { texte: "Il est impossible de tout accepter, car notre instinct de conservation nous pousse naturellement à résister.", pourquoi: "Faible : les stoïciens disent eux-mêmes que l'instinct de conservation est naturel, sans l'opposer à l'acceptation." }
        ]
      }
    ],
    modele: [
      { titre: "Paragraphe 2 : les stoïciens", html: `<span class="m-these">Pour les stoïciens, il faut accepter tout ce qui est hors de notre contrôle et apprendre à s'y ajuster.</span> <span class="m-explication">Cette position découle de leur physique. Selon eux, Dieu est le cosmos lui-même, un être rationnel qui a une volonté et un but. Tout ce qui arrive est déterminé par une cause et justifié par une raison. Il est donc impossible de changer notre destin, et vouloir le faire ne peut que nous rendre malheureux.</span> <span class="m-argument">Comme le résume Sénèque, « le destin guide celui qui l'accepte, il traîne celui qui lui résiste ».</span> <span class="m-exemple">Par exemple, une personne qui vit une rupture amoureuse ne peut pas forcer l'autre à revenir. En acceptant la situation, elle cesse de souffrir pour ce qu'elle ne contrôle pas et peut se concentrer sur son attitude.</span> <span class="m-lien">Le bonheur ne dépend donc pas des événements, mais de notre capacité à les accepter.</span>` },
      { titre: "Paragraphe 3 : ta position", html: `<span class="m-these">Pourtant, l'acceptation stoïcienne me semble dangereuse lorsqu'elle s'applique aux injustices.</span> <span class="m-argument">En effet, si chacun acceptait ce qui semble impossible à changer, aucun progrès social n'aurait jamais eu lieu. Le droit de vote des femmes ou la fin de la ségrégation raciale paraissaient impossibles à obtenir avant que des militants refusent de s'y résigner. Comme l'affirme Angela Davis, il faut parfois « changer les choses qu'on ne peut pas accepter ».</span> <span class="m-lien">Ainsi, s'il est sage d'accepter ce qui est vraiment hors de notre portée, comme la mort ou le passé, il faut refuser d'accepter ce qui peut être transformé par l'action collective.</span>` }
    ]
  }
];

const ecriture = [
  {
    contexte: "Tu veux présenter la thèse d'Épicure sur le plaisir.",
    question: "Quelle phrase est la meilleure ?",
    choix: [
      { texte: "Selon Épicure, le plaisir est le seul bien recherché pour lui-même, mais il doit être modéré pour mener à l'ataraxie.", bon: true, pourquoi: "Claire, précise et nuancée." },
      { texte: "Selon Épicure, il faut rechercher tous les plaisirs, car le plaisir est le seul bien recherché pour lui-même.", pourquoi: "Imprécis : Épicure ne veut pas qu'on recherche TOUS les plaisirs." },
      { texte: "Épicure est un philosophe hédoniste, c'est-à-dire qu'il accorde une grande importance au plaisir dans sa philosophie.", pourquoi: "Bien écrit, mais trop vague : on ne sait pas vraiment ce qu'il pense du plaisir." }
    ]
  },
  {
    contexte: "Tu veux relier deux idées : les stoïciens pensent qu'on ne contrôle pas les événements, et ils pensent que la douleur est indifférente.",
    question: "Quelle formulation montre le meilleur lien ?",
    choix: [
      { texte: "Puisque les événements ne dépendent pas de nous, les stoïciens jugent que la douleur qu'ils causent est indifférente.", bon: true, pourquoi: "« Puisque » montre que la 2e idée découle de la 1re." },
      { texte: "Les stoïciens jugent que la douleur est indifférente ; de plus, ils pensent que les événements ne dépendent pas de nous.", pourquoi: "« De plus » ajoute une idée, mais ne montre pas que l'une explique l'autre." },
      { texte: "Les stoïciens jugent que la douleur est indifférente, donc les événements ne dépendent pas de nous.", pourquoi: "Le lien est à l'envers : c'est parce que les événements ne dépendent pas de nous que la douleur est indifférente." }
    ]
  },
  {
    contexte: "Tu veux montrer une différence entre Épicure et les stoïciens sur la douleur.",
    question: "Quelle phrase est la meilleure ?",
    choix: [
      { texte: "Alors qu'Épicure voit la douleur comme un mal qu'on peut apprendre à supporter, les stoïciens la jugent indifférente, puisqu'elle ne dépend pas de nous.", bon: true, pourquoi: "« Alors que » oppose, « puisque » justifie." },
      { texte: "Épicure et les stoïciens s'opposent sur la douleur : le premier la juge indifférente, alors que les seconds la voient comme un vrai mal.", pourquoi: "Bien construit, mais les positions sont inversées !" },
      { texte: "Comme Épicure, les stoïciens pensent que la douleur est facile à supporter, puisqu'elle ne dépend pas de nous.", pourquoi: "« Comme Épicure » crée un faux rapprochement : leurs raisons sont très différentes." }
    ]
  },
  {
    contexte: "Le critère d'« appropriation » demande que tes exemples s'éloignent des notes de cours.",
    question: "Quel exemple montre le mieux que tu as compris les désirs vains d'Épicure ?",
    choix: [
      { texte: "Un influenceur qui gagne 10 000 abonnés veut tout de suite en avoir 100 000, puis un million : il n'est jamais satisfait.", bon: true, pourquoi: "Original, actuel, et ça montre un désir infini et « en mouvement »." },
      { texte: "Une personne qui veut un manteau chaud pour l'hiver, même si elle en a déjà un vieux.", pourquoi: "C'est un désir pour le confort, limité : une fois comblé, il disparaît." },
      { texte: "Une personne qui reprend du gâteau au chocolat alors qu'elle n'a plus vraiment faim.", pourquoi: "C'est un excès d'un plaisir naturel. Un désir vain se reconnaît à ce qu'il est infini et en appelle toujours d'autres." }
    ]
  },
  {
    contexte: "Tu commences ton paragraphe 3 (ta position).",
    question: "Quelle phrase d'ouverture est la meilleure ?",
    choix: [
      { texte: "Malgré la force de l'argument stoïcien, il semble difficile d'admettre que nous puissions choisir toutes nos émotions.", bon: true, pourquoi: "Elle reconnaît la force de l'adversaire et annonce clairement la critique." },
      { texte: "Les stoïciens ont tort de penser que nous pouvons choisir nos émotions, comme le montrent plusieurs exemples.", pourquoi: "Pas assez nuancé, et « plusieurs exemples » reste vague." },
      { texte: "Après avoir présenté Épicure et les stoïciens, il est maintenant temps de donner mon opinion sur la question.", pourquoi: "Ça annonce le paragraphe sans rien dire (critère de concision)." }
    ]
  },
  {
    contexte: "Dans ton introduction, tu dois écrire le « sujet posé » pour la question : « Le bonheur dépend-il de nous ? »",
    question: "Quel sujet posé est le meilleur ?",
    choix: [
      { texte: "On pense souvent que le bonheur dépend de ce qui nous arrive. Pourtant, deux personnes qui vivent la même situation peuvent réagir très différemment.", bon: true, pourquoi: "Une réponse intuitive, puis pourquoi elle ne suffit pas : c'est la consigne du sujet posé." },
      { texte: "Le bonheur est une question importante, car tout le monde veut être heureux, et les philosophes en parlent depuis l'Antiquité.", pourquoi: "Ça explique l'importance de la question : c'est un sujet amené." },
      { texte: "On pense souvent que le bonheur dépend de nous. Épicure est d'accord, mais les stoïciens pensent qu'il n'en dépend qu'en partie.", pourquoi: "Ça présente déjà les réponses des philosophes au lieu d'expliquer la difficulté." }
    ]
  },
  {
    contexte: "Tu veux citer Épictète dans ton paragraphe.",
    question: "Quelle intégration de citation est la meilleure ?",
    choix: [
      { texte: "Comme l'affirme Épictète, « ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont ». Autrement dit, notre souffrance vient de notre façon de juger.", bon: true, pourquoi: "La citation est introduite, puis expliquée dans tes mots." },
      { texte: "Comme l'affirme Épictète, « ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont ». Cette citation résume bien la pensée stoïcienne.", pourquoi: "La citation n'est pas expliquée : « résume bien » ne montre pas que tu l'as comprise." },
      { texte: "Épictète affirme que ce sont les choses elles-mêmes qui nous troublent, et non nos opinions. Autrement dit, notre souffrance vient des événements.", pourquoi: "La citation est inversée !" }
    ]
  },
  {
    contexte: "Tu veux expliquer le mot « ataraxie » dans ta dissertation.",
    question: "Quelle définition est la meilleure ?",
    choix: [
      { texte: "L'ataraxie, c'est-à-dire l'absence de trouble dans l'âme, est pour Épicure le plus grand des plaisirs.", bon: true, pourquoi: "Le terme est défini directement, et correctement." },
      { texte: "L'ataraxie, c'est-à-dire l'indifférence face à tout ce qui arrive, est pour Épicure le plus grand des plaisirs.", pourquoi: "L'indifférence, c'est plutôt les stoïciens et les sceptiques. L'ataraxie, c'est l'absence de trouble." },
      { texte: "L'ataraxie, c'est-à-dire l'absence de douleur dans le corps, est pour Épicure le plus grand des plaisirs.", pourquoi: "L'ataraxie concerne l'âme, pas le corps." }
    ]
  }
];
