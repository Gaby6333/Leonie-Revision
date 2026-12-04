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
        <div class="retenir">💡 <b>Exemple pour ta dissert :</b> un bâton dans l'eau a l'air cassé. Ma vue ne se trompe pas : elle me montre exactement ce qu'elle reçoit. C'est moi qui me trompe si je juge que le bâton est vraiment cassé.</div>`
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
        <div class="retenir">💡 C'est un bon lien à faire en dissertation : la physique d'Épicure (tout est matière) explique pourquoi son éthique est basée sur la sensation (plaisir et douleur).</div>`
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
        <div class="retenir">💡 <b>Résumé de la vie bonne selon Épicure :</b> ne pas souffrir inutilement, éviter l'excès des faux plaisirs et limiter ses désirs.</div>`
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
        <div class="retenir">💡 <b>Grosse différence avec Épicure :</b> pour Épicure, le monde est fait d'atomes, sans but, et les dieux ne s'occupent pas de nous. Pour les stoïciens, le monde est un être rationnel avec un plan, et tout ce qui arrive a une raison.</div>`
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
        <div class="retenir">💡 <b>Souffrance selon les stoïciens :</b> accepter celle qu'on ne contrôle pas et se débarrasser de celle qui vient de nos opinions.<br><b>Bonheur :</b> ne pas chercher à changer ce qui est hors de notre contrôle, mais apprendre à s'y ajuster.</div>`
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
        <div class="retenir">💡 Les stoïciens viennent des cyniques (Zénon était l'élève de Cratès). Ils gardent l'idée de vivre selon la nature et l'indifférence aux biens extérieurs.</div>`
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
        <div class="retenir">💡 Les critiques vues en classe (Angela Davis, Schopenhauer, le déterminisme et la justice...) sont parfaites pour ce paragraphe.</div>`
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
      { texte: "« Ta peur de la mort est irrationnelle : quand tu es là, la mort n'est pas là, et quand elle est là, tu n'es plus là pour la ressentir. »", bon: true, pourquoi: "Oui ! C'est le 2e remède du quadruple remède. L'âme est faite d'atomes qui se dispersent à la mort : il n'y a plus personne pour souffrir." },
      { texte: "« Accepte que si l'avion tombe, c'est la volonté du cosmos. »", pourquoi: "Ça, c'est stoïcien. Pour Épicure, le monde n'a pas de volonté : ce sont juste des atomes et du vide." },
      { texte: "« Profite de tous les plaisirs possibles avant de partir, au cas où. »", pourquoi: "Ça ressemble plus à Aristippe (hédonisme du moment présent). Épicure est un hédoniste modéré : il ne veut pas qu'on coure après tous les plaisirs." },
      { texte: "« Prie les dieux pour qu'ils te protègent. »", pourquoi: "Non : pour Épicure, les dieux sont parfaitement heureux et indifférents aux humains. Ils n'interviennent pas dans nos vies." }
    ],
    dissert: "Selon Épicure, craindre la mort est irrationnel. En effet, puisque l'âme est composée d'atomes qui se dispersent au moment de la mort, il ne reste plus personne pour ressentir quoi que ce soit. Ainsi, une personne qui a peur de prendre l'avion souffre maintenant pour un événement qui, s'il arrive, ne pourra jamais lui faire mal."
  },
  {
    contexte: "Même situation : Maxime a peur que son avion s'écrase.",
    question: "Que dirait un stoïcien (comme Épictète) à Maxime ?",
    choix: [
      { texte: "« Que l'avion tombe ou non ne dépend pas de toi. Ce qui dépend de toi, c'est ton jugement sur la situation. »", bon: true, pourquoi: "Exact ! Les stoïciens séparent ce qu'on contrôle (nos jugements, nos attitudes) de ce qu'on ne contrôle pas (les événements). Ce qui fait souffrir Maxime, c'est son opinion sur la mort, pas la mort elle-même." },
      { texte: "« La mort n'est rien pour nous, car on ne la ressent pas. »", pourquoi: "C'est l'argument d'Épicure. Les stoïciens ne parlent pas de sensations, mais de destin et de contrôle." },
      { texte: "« Annule ton voyage, ça ne vaut pas la peine de stresser. »", pourquoi: "Non, ce serait laisser une fausse opinion décider pour lui. Le stoïcien travaille sur son jugement, pas sur l'événement." },
      { texte: "« On ne peut pas savoir si la mort est un mal, alors sois indifférent. »", pourquoi: "C'est la position des sceptiques (Pyrrhon). Les stoïciens, eux, affirment que la mort fait partie de la volonté du cosmos." }
    ],
    dissert: "Pour les stoïciens, la mort fait partie de la volonté du cosmos, au même titre que la vie. Comme elle est hors de notre contrôle, il est inutile de s'en inquiéter. Ce qui trouble Maxime, ce n'est donc pas la mort elle-même, mais l'opinion qu'il en a. Comme le dit Épictète, « ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont »."
  },
  {
    contexte: "Camille vient de s'acheter le dernier téléphone. Une semaine plus tard, elle veut déjà la montre qui va avec, puis les écouteurs, puis un nouvel étui. Elle se sent toujours un peu insatisfaite.",
    question: "Comment Épicure analyserait-il les désirs de Camille ?",
    choix: [
      { texte: "Ce sont des désirs vains : infinis et en mouvement. Ils créent toujours d'autres désirs, donc plus d'insatisfaction que de plaisir.", bon: true, pourquoi: "Parfait. Ces désirs ne sont ni naturels ni nécessaires. Ils viennent d'idées fausses (la publicité, ce que les autres ont) et ne peuvent jamais être comblés." },
      { texte: "Ce sont des désirs naturels et nécessaires, parce qu'aujourd'hui on a besoin d'un téléphone.", pourquoi: "Un téléphone peut être utile, mais vouloir sans cesse le dernier modèle et tous les accessoires, ça ne vient pas de la nature. C'est un désir qui ne s'arrête jamais." },
      { texte: "C'est bien, car le plaisir est le bien suprême : plus elle achète, plus elle est heureuse.", pourquoi: "C'est le piège ! Épicure est hédoniste, mais modéré : certains plaisirs amènent plus de souffrance (ici, l'insatisfaction constante)." },
      { texte: "Elle devrait accepter ses désirs, car ils font partie de son destin.", pourquoi: "C'est une idée stoïcienne déformée. Et les stoïciens diraient plutôt de désirer ce qui est présent." }
    ],
    dissert: "Épicure distingue les désirs naturels et nécessaires, qui sont limités et faciles à combler, des désirs vains, qui sont infinis. Par exemple, une personne qui veut toujours le dernier téléphone, puis la montre assortie, puis de nouveaux écouteurs, n'arrivera jamais à l'ataraxie, puisque chaque désir comblé en crée un nouveau. Ainsi, le plaisir épicurien n'est pas d'accumuler, mais de limiter ses désirs."
  },
  {
    contexte: "Thomas a publié une vidéo sur les réseaux sociaux. Quelqu'un a écrit un commentaire méchant. Thomas est enragé, il veut répondre tout de suite et il y pense toute la soirée.",
    question: "Quel conseil lui donnerait Épictète ?",
    choix: [
      { texte: "« Ce n'est pas cette personne qui t'irrite, c'est ton opinion sur ce qu'elle a dit. Prends du temps avant de réagir. »", bon: true, pourquoi: "C'est presque mot pour mot Épictète : « ce n'est ni celui qui te dit des injures [...] qui t'outrage ; mais c'est l'opinion que tu as d'eux ». Et « si tu gagnes du temps, tu seras plus facilement maître de toi-même »." },
      { texte: "« Réponds-lui pour te défendre, ta réputation est importante. »", pourquoi: "Pour les stoïciens, la réputation est un bien extérieur : elle ne dépend pas de nous, donc elle est indifférente." },
      { texte: "« Supprime ton compte, les réseaux sociaux sont une convention artificielle. »", pourquoi: "Ça ressemble plus aux cyniques (critique des conventions de la société)." },
      { texte: "« Pense aux plaisirs que tes autres vidéos t'ont apportés pour compenser. »", pourquoi: "Compenser par le souvenir des plaisirs, c'est une stratégie d'Épicure pour supporter la douleur." }
    ],
    dissert: "Pour Épictète, la seule chose que nous contrôlons vraiment, c'est le jugement que nous portons sur les événements. Par exemple, quand quelqu'un reçoit un commentaire méchant en ligne, ce n'est pas le commentaire qui le blesse, mais l'opinion qu'il s'en fait. C'est pourquoi le sage stoïcien prend le temps de réfléchir avant de réagir : il reste ainsi maître de lui-même."
  },
  {
    contexte: "Sarah a appris qu'elle n'a pas été acceptée dans le programme universitaire qu'elle voulait. Elle pleure et répète : « C'est injuste, ça n'aurait jamais dû arriver. »",
    question: "Que lui répondrait un stoïcien ?",
    choix: [
      { texte: "« Le résultat ne dépend plus de toi. Ce qui dépend de toi, c'est comment tu vas réagir et jouer le rôle que le destin te donne. »", bon: true, pourquoi: "Oui. C'est l'image de l'acteur d'Épictète : on ne choisit pas son rôle, mais on peut bien le jouer. Et « veuille que ce qui arrive arrive comme il arrive »." },
      { texte: "« Tu as raison, c'est injuste. Bats-toi pour changer le système d'admission. »", pourquoi: "Ça ressemble à la critique d'Angela Davis contre les stoïciens. Un stoïcien dirait plutôt d'accepter ce qu'on ne contrôle pas." },
      { texte: "« Ce n'est qu'une douleur passagère : plus elle est intense, plus elle sera courte. »", pourquoi: "C'est l'argument d'Épicure sur la gestion des souffrances inévitables (4e remède)." },
      { texte: "« Les universités sont des institutions artificielles, tu n'en as pas besoin. »", pourquoi: "C'est le genre de provocation qu'un cynique comme Diogène ferait." }
    ],
    dissert: "Selon les stoïciens, le cosmos est rationnel et tout ce qui arrive a une raison. Il est donc inutile de lutter contre un événement qui est déjà arrivé. Par exemple, une étudiante refusée dans le programme de son choix ne peut pas changer cette décision. Par contre, elle peut choisir son attitude. Comme l'écrit Sénèque, « le destin guide celui qui l'accepte, il traîne celui qui lui résiste »."
  },
  {
    contexte: "Jules a mal au dos tous les jours depuis un accident. Les médecins disent que la douleur ne partira peut-être jamais complètement.",
    question: "Comment Épicure aiderait-il Jules à vivre avec sa douleur ?",
    choix: [
      { texte: "Une douleur qui dure longtemps est moins intense. Et Jules peut la compenser par le souvenir de plaisirs passés et l'anticipation de plaisirs futurs.", bon: true, pourquoi: "Exact, c'est le 4e remède : « il est facile de supporter la souffrance ». Épicure lui-même l'a fait sur son lit de mort (Lettre à Idoménée)." },
      { texte: "La douleur n'est ni bonne ni mauvaise, elle est indifférente car elle ne dépend pas de lui.", pourquoi: "C'est la position stoïcienne. Pour Épicure, la douleur est un vrai mal (tout bien et tout mal résident dans la sensation)." },
      { texte: "Il devrait s'entraîner à endurer encore plus de douleur pour s'endurcir.", pourquoi: "C'est la méthode des cyniques (Diogène qui se roule dans le sable brûlant). Épicure, lui, cherche à éviter les souffrances inutiles." },
      { texte: "Le bonheur est impossible quand le corps souffre autant.", pourquoi: "Ça, c'est Hégésias, l'hédoniste pessimiste. Épicure pense justement le contraire : le bonheur est possible et même facile." }
    ],
    dissert: "Épicure reconnaît que certaines souffrances sont inévitables, mais il affirme qu'elles sont faciles à supporter. En effet, plus une douleur dure longtemps, moins elle est intense. De plus, on peut la compenser par le souvenir des plaisirs passés. Épicure en donne lui-même l'exemple dans sa Lettre à Idoménée : malgré une souffrance « inexprimable » le jour de sa mort, il trouve de la joie dans le souvenir de ses discours."
  },
  {
    contexte: "Ton amie te dit : « Moi, je suis épicurienne ! Je sors tous les soirs, je mange au resto, je bois, je profite de la vie au max ! »",
    question: "Qu'est-ce qui cloche dans ce que dit ton amie ?",
    choix: [
      { texte: "Elle confond le sens courant et le sens philosophique. Épicure prône un plaisir modéré, l'absence de trouble, et il dit que certains plaisirs amènent plus de souffrances.", bon: true, pourquoi: "Exactement. Son mode de vie ressemble plutôt à Aristippe (profiter du moment présent). Épicure dirait : attention au lendemain de veille !" },
      { texte: "Rien, Épicure dit que le plaisir est le but de la vie, donc elle a raison.", pourquoi: "C'est vrai qu'Épicure dit ça, mais il ne pense pas que tous les plaisirs sont bons à prendre. C'est un hédonisme modéré." },
      { texte: "Elle devrait plutôt dire qu'elle est stoïcienne.", pourquoi: "Non, les stoïciens ne cherchent pas le plaisir du tout. Pour eux, seule la vertu est bonne." },
      { texte: "Épicure est contre le plaisir, il veut qu'on vive dans un tonneau.", pourquoi: "Le tonneau, c'est Diogène le cynique ! Et Épicure n'est pas contre le plaisir : il en fait le principe de la vie heureuse." }
    ],
    dissert: "Contrairement au sens courant du mot « épicurien », Épicure ne recommande pas de profiter de tous les plaisirs. Selon lui, le plus grand plaisir est l'ataraxie, c'est-à-dire l'absence de trouble. Ainsi, une personne qui fait la fête tous les soirs risque de subir plus de souffrances (fatigue, dépenses, malaises) que de plaisirs, ce qui va à l'encontre du véritable hédonisme épicurien."
  },
  {
    contexte: "Léo a menti à ses parents. Depuis, il a peur que Dieu le punisse et ça l'empêche d'être tranquille.",
    question: "Que dirait Épicure à Léo ?",
    choix: [
      { texte: "Les dieux sont parfaitement heureux et rien ne peut les troubler, donc ils ne peuvent pas être en colère contre lui.", bon: true, pourquoi: "C'est le 1er remède : les dieux ne sont pas à craindre. Leur bonheur parfait implique qu'ils ne se laissent pas troubler par nos actions." },
      { texte: "Les dieux n'existent pas, donc il n'a rien à craindre.", pourquoi: "Attention, piège ! Épicure dit que les dieux existent. Ils ne sont juste pas comme la foule les imagine." },
      { texte: "Dieu, c'est le cosmos, et le cosmos veut que tout arrive comme ça arrive.", pourquoi: "C'est le panthéisme des stoïciens." },
      { texte: "Il devrait arrêter de mentir pour être vertueux, car seule la vertu est un bien.", pourquoi: "« Seule la vertu est un bien », c'est la conclusion de l'argument stoïcien." }
    ],
    dissert: "Pour Épicure, avoir peur des dieux est irrationnel. En effet, les dieux sont des êtres éternels dans un état de bonheur parfait. Or, un être parfaitement heureux ne peut pas se laisser troubler par les actions des humains. Il est donc impossible que les dieux se mettent en colère à cause de nos fautes, et cette peur ne fait que nous priver de l'ataraxie."
  },
  {
    contexte: "Le chat de Maya, qu'elle avait depuis 12 ans, vient de mourir. Elle est inconsolable.",
    question: "Quel exercice spirituel stoïcien Épictète lui proposerait-il ?",
    choix: [
      { texte: "Ne pas dire « Je l'ai perdu », mais « Je l'ai rendu ». Tout ce qu'on a nous est prêté par le cosmos.", bon: true, pourquoi: "Oui, c'est l'exercice de méditer sur le changement et la mort. On profite des choses « comme les passants d'une hôtellerie », en sachant qu'elles ne nous appartiennent pas." },
      { texte: "Se rappeler les bons moments avec son chat pour compenser la douleur.", pourquoi: "Compenser par les souvenirs heureux, c'est Épicure (4e remède)." },
      { texte: "Adopter tout de suite un autre chat pour combler le vide.", pourquoi: "Ce n'est pas un exercice stoïcien : ça ne change rien à son jugement sur la perte." },
      { texte: "Se dire qu'on ne peut pas savoir si la mort de son chat est un mal.", pourquoi: "Ça, c'est le scepticisme de Pyrrhon (suspension du jugement)." }
    ],
    dissert: "Les stoïciens proposent des exercices spirituels pour se préparer aux pertes. Épictète recommande par exemple de ne jamais dire « je l'ai perdu », mais plutôt « je l'ai rendu ». Ainsi, une personne dont l'animal meurt peut comprendre qu'il ne lui appartenait pas vraiment : il lui avait été prêté par le cosmos. Cette façon de penser lui permet de transformer sa souffrance en acceptation."
  },
  {
    contexte: "Noah a honte d'aller à l'école avec un vieux manteau usé. Il a l'impression que tout le monde le juge.",
    question: "Qu'est-ce qu'un cynique comme Diogène lui dirait ?",
    choix: [
      { texte: "Avoir honte de ça, c'est accorder de la valeur à une convention artificielle. Le vrai riche, c'est celui qui se suffit à lui-même.", bon: true, pourquoi: "C'est l'esprit cynique : critiquer les artifices de la société et cultiver l'autarcie. Diogène allait même jusqu'à cultiver volontairement l'humiliation pour s'en libérer." },
      { texte: "Il devrait économiser pour s'acheter un nouveau manteau.", pourquoi: "Ce serait donner raison à la convention sociale, tout le contraire du cynisme." },
      { texte: "Il ne peut pas être certain que les autres le jugent, donc il devrait suspendre son jugement.", pourquoi: "C'est une réponse sceptique." },
      { texte: "Le plaisir d'avoir un beau manteau est un désir naturel et nécessaire.", pourquoi: "Avoir chaud est naturel et nécessaire, mais avoir un beau manteau à la mode, c'est un désir vain (selon Épicure)." }
    ],
    dissert: "Pour les cyniques, nos croyances fausses viennent de la société, qui nous fait valoriser des choses artificielles. Une personne qui a honte de porter des vêtements usés souffre donc à cause d'une convention, et non à cause d'un vrai manque. Diogène affirmait d'ailleurs que le riche est « celui qui se suffit à lui-même »."
  },
  {
    contexte: "Tu regardes une paille dans un verre d'eau : elle a l'air cassée. Ton ami dit : « Tu vois, nos sens nous mentent ! »",
    question: "Que répondrait Épicure ?",
    choix: [
      { texte: "Les sens ne mentent jamais. C'est notre jugement sur la sensation qui peut être faux.", bon: true, pourquoi: "C'est la théorie de l'erreur d'Épicure. La vue montre exactement ce qu'elle reçoit. L'erreur, c'est de conclure que la paille est vraiment cassée." },
      { texte: "Ton ami a raison : la certitude n'est pas accessible aux humains.", pourquoi: "Ça, c'est la position des sceptiques, qui ne font pas confiance aux sens. Épicure est empiriste : il leur fait confiance." },
      { texte: "La perception est une impression hors de notre contrôle, mais notre assentiment est sous notre contrôle.", pourquoi: "C'est très proche de l'idée, mais c'est le vocabulaire stoïcien (impression, assentiment)." },
      { texte: "Il faut se fier à la raison plutôt qu'aux sens.", pourquoi: "Ça ressemble plus à Platon. Pour Épicure, on doit raisonner seulement à partir de nos sensations." }
    ],
    dissert: "Épicure adopte une théorie de la connaissance empiriste : toute connaissance part des sensations. Selon lui, les sens ne nous trompent jamais. Par exemple, quand une paille semble cassée dans un verre d'eau, la vue rapporte fidèlement ce qu'elle perçoit. L'erreur vient plutôt du jugement que l'on porte sur cette sensation, lorsqu'on conclut que la paille est réellement brisée."
  },
  {
    contexte: "Une militante pour le climat lit Marc Aurèle et dit : « Si tout le monde accepte le monde tel qu'il est, rien ne va jamais changer ! »",
    question: "Quelle critique du stoïcisme fait-elle ?",
    choix: [
      { texte: "La critique du progrès : accepter son destin peut mener à la passivité face aux injustices.", bon: true, pourquoi: "C'est la critique d'Angela Davis : « I am changing the things I cannot accept. » Et de G. B. Shaw : tout progrès dépend de l'homme « déraisonnable »." },
      { texte: "La critique sur la liberté de choisir ses émotions.", pourquoi: "C'est une autre critique : on ne choisit pas toujours ce qu'on ressent. Ici, elle parle plutôt du changement du monde." },
      { texte: "La critique de l'hédonisme : tout le monde ne cherche pas le plaisir.", pourquoi: "Ça, c'est une critique d'Épicure, pas des stoïciens." },
      { texte: "La critique des dieux : ils ne sont pas à craindre.", pourquoi: "Ce n'est pas une critique, c'est un des remèdes d'Épicure." }
    ],
    dissert: "On peut toutefois reprocher aux stoïciens d'encourager une certaine passivité. En effet, si chacun accepte le monde tel qu'il est, aucune injustice ne sera jamais corrigée. Par exemple, les mouvements pour le climat ou pour les droits civiques n'auraient jamais existé si leurs militants avaient simplement accepté leur sort. Comme l'affirme Angela Davis, il faut parfois changer les choses qu'on ne peut pas accepter."
  },
  {
    contexte: "Une nageuse s'entraîne 6 heures par jour depuis 10 ans. Elle a mal partout, elle a sacrifié ses fins de semaine, mais elle dit : « Ça en vaut la peine, je veux aller aux Olympiques. »",
    question: "Quelle critique d'Épicure peut-on faire avec cet exemple ?",
    choix: [
      { texte: "Certaines vies pleines de souffrance en valent la peine, donc le plaisir n'est peut-être pas le seul bien.", bon: true, pourquoi: "Exact. Cet exemple montre qu'on peut choisir la souffrance pour un but qu'on juge plus important que le plaisir (le dépassement, la réussite, le sens)." },
      { texte: "Elle a des désirs vains, donc elle donne raison à Épicure.", pourquoi: "C'est une façon de défendre Épicure, mais la question demande une critique." },
      { texte: "Elle devrait accepter son destin au lieu de vouloir changer les choses.", pourquoi: "C'est une idée stoïcienne, pas une critique d'Épicure." },
      { texte: "La certitude de gagner n'est pas accessible.", pourquoi: "Ça n'a pas de lien avec la thèse d'Épicure sur le plaisir." }
    ],
    dissert: "On peut cependant critiquer l'hédonisme d'Épicure. En effet, certaines vies remplies de souffrance semblent valoir la peine d'être vécues. Par exemple, une athlète olympique accepte des années de douleur et de sacrifices pour atteindre son objectif. Si le plaisir était vraiment le seul bien, un tel choix serait irrationnel. Pourtant, la plupart des gens admirent ce genre de parcours."
  },
  {
    contexte: "Un homme voulait aider une personne âgée à traverser la rue, mais il l'a fait trébucher et elle s'est cassé la hanche. Un autre homme a voulu voler une personne âgée, mais il a raté son coup et elle n'a rien eu.",
    question: "Pourquoi cet exemple pose-t-il problème aux stoïciens ?",
    choix: [
      { texte: "Les stoïciens jugent seulement l'intention, pas les conséquences. Ça semble incompatible avec nos idées de justice.", bon: true, pourquoi: "Oui ! C'est la critique « jugements moraux et déterminisme ». Comme les conséquences sont hors de notre contrôle, les stoïciens ne peuvent juger que l'intention. Pourtant, notre système de justice tient compte de ce que les gens ont réellement fait." },
      { texte: "Parce que les stoïciens pensent que seul le plaisir compte.", pourquoi: "Non, c'est Épicure qui met le plaisir au centre." },
      { texte: "Parce que les stoïciens ne croient pas au destin.", pourquoi: "C'est le contraire : les stoïciens sont déterministes et fatalistes." },
      { texte: "Parce que la personne âgée devrait être indifférente à sa douleur.", pourquoi: "C'est vrai pour un stoïcien, mais ce n'est pas le problème que l'exemple soulève." }
    ],
    dissert: "Le déterminisme stoïcien pose aussi un problème moral. Puisque les conséquences de nos actes ne dépendent pas de nous, les stoïciens ne peuvent juger que les intentions. Ainsi, celui qui blesse quelqu'un en voulant l'aider serait plus vertueux que celui qui rate un vol. Cette conclusion semble pourtant incompatible avec notre conception de la justice, qui tient compte des gestes réellement posés."
  },
  {
    contexte: "Émilie dit : « Moi, je ne m'en fais jamais. De toute façon, on ne peut être sûr de rien, alors à quoi bon s'en faire ? »",
    question: "De quelle école Émilie se rapproche-t-elle ?",
    choix: [
      { texte: "Des sceptiques : la certitude est impossible, donc on suspend son jugement et on devient indifférent.", bon: true, pourquoi: "C'est Pyrrhon : suspension du jugement, puis aphasie, puis ataraxie." },
      { texte: "Des épicuriens : elle cherche l'absence de trouble.", pourquoi: "Elle cherche bien la tranquillité, mais sa raison (« on ne peut être sûr de rien ») est sceptique. Épicure, lui, fait confiance aux sens." },
      { texte: "Des stoïciens : elle accepte son destin.", pourquoi: "Elle ne parle pas du destin ou du cosmos, mais de l'impossibilité de savoir." },
      { texte: "Des cyniques : elle se moque des conventions.", pourquoi: "Rien dans ce qu'elle dit ne critique la société." }
    ],
    dissert: "Pour les sceptiques, comme Pyrrhon, la certitude n'est pas accessible aux humains. Il faut donc suspendre son jugement. Cette attitude mène d'abord à l'aphasie, puis à l'ataraxie, c'est-à-dire à la tranquillité de l'âme."
  },
  {
    contexte: "Félix est convaincu qu'il doit être le meilleur de sa classe pour être heureux. Chaque fois qu'il a moins de 90 %, il est découragé pendant des jours.",
    question: "Qu'est-ce qu'Épicure ET les stoïciens auraient en commun pour l'aider ?",
    choix: [
      { texte: "Ils diraient tous les deux que sa souffrance vient d'une croyance fausse, et que la philosophie peut l'en libérer.", bon: true, pourquoi: "Bien vu ! C'est un point commun important pour une dissertation : pour les deux écoles, la philosophie est une médecine de l'âme qui élimine les fausses croyances. Mais Épicure parlerait de désir vain, et les stoïciens de jugement sur ce qu'il ne contrôle pas." },
      { texte: "Ils diraient tous les deux que le plaisir de la réussite est le bien suprême.", pourquoi: "Non, les stoïciens ne font pas du plaisir un bien. Et pour Épicure, ce désir de réussite est plutôt un désir vain." },
      { texte: "Ils diraient tous les deux que c'est la volonté du cosmos.", pourquoi: "Seuls les stoïciens parlent de la volonté du cosmos." },
      { texte: "Ils lui diraient d'abandonner l'école.", pourquoi: "Ni l'un ni l'autre ne dit ça !" }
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
  { phrase: "Il faut limiter ses désirs pour être heureux.", reponse: "Les deux", pourquoi: "Épicure : éviter les désirs vains. Stoïciens : choisir ses désirs, désirer ce que la nature veut." }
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
          { texte: "Selon Épicure, il ne faut pas craindre la mort, car elle n'est rien pour nous : tant que nous vivons, elle n'est pas là, et quand elle arrive, nous ne sommes plus là pour la ressentir.", bon: true, pourquoi: "C'est une réponse précise : elle dit non ET elle dit pourquoi." },
          { texte: "Non, pour Épicure il ne faut pas craindre la mort.", pourquoi: "Trop vague ! Le prof demande une réponse précise, pas juste un oui ou un non." },
          { texte: "Épicure est un philosophe grec qui a beaucoup parlé de la mort.", pourquoi: "Ce n'est pas une réponse à la question." }
        ]
      },
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quel lien avec sa théorie permet le mieux d'expliquer cette réponse ?",
        choix: [
          { texte: "Sa physique matérialiste : l'âme est faite d'atomes qui se dispersent à la mort, donc il ne reste plus rien pour ressentir.", bon: true, pourquoi: "Excellent : tu montres que l'éthique d'Épicure découle de sa physique. C'est ce genre de lien qui donne des points en « précision »." },
          { texte: "Son hédonisme : il faut profiter de la vie avant de mourir.", pourquoi: "C'est vague, et ça ressemble plus à Aristippe qu'à Épicure." },
          { texte: "Sa théorie des désirs : vouloir vivre éternellement est un désir vain.", pourquoi: "Ce n'est pas faux, mais ça n'explique pas pourquoi la mort n'est rien pour nous. Le lien avec les atomes de l'âme est beaucoup plus direct." }
        ]
      },
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quel argument d'Épicure est bien formulé ?",
        choix: [
          { texte: "1. Si la mort nous affecte, c'est de notre vivant ou quand on est mort. 2. De notre vivant, elle n'est pas là. 3. Quand on est mort, on n'existe plus. C. La mort ne nous affecte jamais, elle n'est rien pour nous.", bon: true, pourquoi: "Bien structuré : les prémisses mènent logiquement à la conclusion." },
          { texte: "1. La mort fait partie de la volonté du cosmos. 2. On ne peut pas contrôler le cosmos. C. Il ne faut pas craindre la mort.", pourquoi: "C'est un argument stoïcien ! Garde-le pour ton 2e paragraphe." },
          { texte: "1. Tout le monde meurt. C. Donc il ne faut pas avoir peur.", pourquoi: "Ce n'est pas l'argument d'Épicure, et la conclusion ne découle pas vraiment de la prémisse." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quelle est la meilleure façon d'énoncer la réponse des stoïciens ?",
        choix: [
          { texte: "Pour les stoïciens, il ne faut pas craindre la mort parce qu'elle fait partie de la volonté du cosmos et qu'elle ne dépend pas de nous : seule notre opinion sur la mort peut nous troubler.", bon: true, pourquoi: "Précis, et ça montre bien la différence avec Épicure : même conclusion, mais pour d'autres raisons." },
          { texte: "Les stoïciens sont d'accord avec Épicure.", pourquoi: "Ils arrivent à la même conclusion, mais pour des raisons très différentes. Il faut le montrer !" },
          { texte: "Les stoïciens pensent qu'il faut rester stoïque face à la mort.", pourquoi: "Ça utilise le sens courant du mot « stoïque » et ça n'explique rien." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quel exemple illustre le mieux la position stoïcienne ?",
        choix: [
          { texte: "Une personne qui apprend qu'elle a une maladie incurable ne peut pas changer ce diagnostic. Par contre, elle peut choisir comment vivre le temps qu'il lui reste et voir sa mort comme un retour au cosmos.", bon: true, pourquoi: "Exemple original et bien relié à la théorie (ce qui dépend de nous / ce qui n'en dépend pas)." },
          { texte: "Socrate n'avait pas peur de la mort.", pourquoi: "C'est un exemple qu'Épictète utilise, mais il est trop court et ne s'éloigne pas des notes. Le critère d'« appropriation » demande tes propres exemples." },
          { texte: "Une personne qui fait la fête parce qu'elle va mourir un jour.", pourquoi: "Ça n'a rien de stoïcien." }
        ]
      },
      {
        partie: "Paragraphe 3 : ta position",
        question: "Quel argument critique est le plus pertinent pour ce sujet ?",
        choix: [
          { texte: "Même si on ne ressent pas la mort, elle nous prive de tout ce qu'on aurait pu vivre : nos projets, nos proches, nos expériences. Il est donc légitime de craindre cette perte.", bon: true, pourquoi: "Très bon ! Cet argument attaque directement la prémisse d'Épicure (« ce qui ne nous affecte pas n'est rien pour nous ») et s'applique aussi aux stoïciens." },
          { texte: "Épicure et les stoïciens ont tort parce que tout le monde a peur de la mort.", pourquoi: "Ce n'est pas un argument : que tout le monde ait peur ne prouve pas qu'il soit raisonnable d'avoir peur." },
          { texte: "Les stoïciens ont tort, car le plaisir est le seul bien.", pourquoi: "C'est hors sujet : la question porte sur la mort." }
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
          { texte: "Pour Épicure, la souffrance est un vrai mal, mais on peut quand même être heureux, car la plupart des souffrances sont inutiles et les souffrances inévitables sont faciles à supporter.", bon: true, pourquoi: "C'est nuancé : tu montres qu'Épicure considère la douleur comme un mal (il est hédoniste) ET qu'il croit le bonheur possible." },
          { texte: "Pour Épicure, la souffrance n'est pas un mal, elle est indifférente.", pourquoi: "Non ! Ça, c'est stoïcien. Pour Épicure, tout mal réside dans la sensation, donc la douleur est un vrai mal." },
          { texte: "Pour Épicure, on ne peut pas être heureux si on souffre.", pourquoi: "C'est plutôt Hégésias, l'hédoniste pessimiste. Épicure lui répond justement que le bonheur est possible et facile." }
        ]
      },
      {
        partie: "Paragraphe 1 : Épicure",
        question: "Quelle explication est la plus complète ?",
        choix: [
          { texte: "Plus une douleur est intense, plus elle est courte ; plus elle est longue, moins elle est intense. On peut aussi la compenser par le souvenir des plaisirs passés et l'anticipation des plaisirs futurs.", bon: true, pourquoi: "C'est le 4e remède au complet." },
          { texte: "Il faut s'entraîner à souffrir pour devenir plus fort.", pourquoi: "C'est la méthode des cyniques (Diogène)." },
          { texte: "Il suffit de ne pas penser à sa douleur.", pourquoi: "Trop vague, et ce n'est pas ce qu'Épicure dit." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quel est le meilleur argument stoïcien pour ce sujet ?",
        choix: [
          { texte: "1. Le bien, c'est ce qu'on a le devoir de faire. 2. On a seulement le devoir de faire ce qu'on peut choisir. 3. On peut seulement choisir nos attitudes. C. Seule la vertu est un bien, donc la douleur physique n'est pas un mal.", bon: true, pourquoi: "C'est l'argument central des stoïciens, et il répond directement au sujet : si la douleur n'est pas un mal, elle ne peut pas empêcher le bonheur." },
          { texte: "1. Tout le monde cherche le plaisir. C. La souffrance est un mal.", pourquoi: "C'est l'hédonisme d'Épicure." },
          { texte: "1. On ne peut rien savoir. C. On ne sait pas si souffrir est un mal.", pourquoi: "C'est la position sceptique." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quelle phrase fait le meilleur lien entre les deux philosophes ?",
        choix: [
          { texte: "Contrairement à Épicure, qui voit la douleur comme un mal à gérer, les stoïciens considèrent qu'elle n'est pas un mal du tout, puisqu'elle ne dépend pas de nous.", bon: true, pourquoi: "Parfait : « contrairement à » montre la différence et « puisque » donne la raison. C'est exactement ce que le prof appelle la « qualité des liens »." },
          { texte: "Deuxièmement, les stoïciens.", pourquoi: "C'est l'exemple de mauvais lien que donne ton prof : une énumération sans vrai lien logique." },
          { texte: "Les stoïciens, eux aussi, parlent de la souffrance.", pourquoi: "C'est vrai, mais ça ne dit rien de leur position ni de la différence avec Épicure." }
        ]
      },
      {
        partie: "Paragraphe 3 : ta position",
        question: "Quelle critique est la plus solide ?",
        choix: [
          { texte: "On ne choisit pas toujours nos émotions : une personne en dépression ne peut pas simplement décider de juger sa situation autrement. La souffrance psychologique n'est pas toujours une question d'opinion.", bon: true, pourquoi: "C'est une critique vue en classe (« sommes-nous libres de choisir nos émotions ? »), avec un exemple concret." },
          { texte: "Ils ont tort parce que la souffrance, c'est triste.", pourquoi: "Ce n'est pas un argument." },
          { texte: "Épicure a raison parce qu'il est plus connu.", pourquoi: "La popularité ne prouve rien (c'est un sophisme)." }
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
          { texte: "Épicure ne croit pas au destin (le monde est fait d'atomes sans plan, nous sommes libres), mais il accepte les souffrances inévitables et la mort, qu'il apprend à ne pas craindre.", bon: true, pourquoi: "Bonne nuance : Épicure n'est pas fataliste comme les stoïciens, mais il prône une forme d'acceptation de l'inévitable." },
          { texte: "Épicure pense que tout est déterminé par le destin.", pourquoi: "Non, c'est le contraire : il répond à Hégésias que notre vie n'est pas prédéterminée par la fortune." },
          { texte: "Épicure pense qu'il faut tout changer pour avoir plus de plaisir.", pourquoi: "Non, il veut plutôt limiter ses désirs." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quel lien avec la physique stoïcienne explique leur position ?",
        choix: [
          { texte: "Le cosmos est un être rationnel, beau et bon, où tout est déterminé et justifié. Résister au destin est donc inutile et même déraisonnable.", bon: true, pourquoi: "Excellent : tu montres que l'éthique (accepter) vient de la physique (déterminisme, providence)." },
          { texte: "Le monde est fait d'atomes et de vide.", pourquoi: "C'est la physique d'Épicure." },
          { texte: "On ne peut rien savoir sur le cosmos.", pourquoi: "C'est la position sceptique." }
        ]
      },
      {
        partie: "Paragraphe 2 : les stoïciens",
        question: "Quelle citation est la plus pertinente ici ?",
        choix: [
          { texte: "« Le destin guide celui qui l'accepte, il traîne celui qui lui résiste. » (Sénèque)", bon: true, pourquoi: "Parfaite pour ce sujet : elle résume l'idée qu'il vaut mieux accepter que résister." },
          { texte: "« La mort n'est rien pour nous. » (Épicure)", pourquoi: "Mauvais philosophe et pas le bon sujet." },
          { texte: "« Je cherche un homme. » (Diogène)", pourquoi: "Diogène est un cynique et la citation n'a pas de lien avec le sujet." }
        ]
      },
      {
        partie: "Paragraphe 3 : ta position",
        question: "Quel argument critique fonctionne le mieux ?",
        choix: [
          { texte: "Si tout le monde acceptait ce qui semble impossible à changer, aucun progrès social n'aurait eu lieu. Comme le dit Angela Davis, il faut parfois changer les choses qu'on ne peut pas accepter.", bon: true, pourquoi: "C'est la critique du progrès vue en classe, avec une citation pertinente." },
          { texte: "Les stoïciens ont tort parce que le plaisir est le seul bien.", pourquoi: "Hors sujet." },
          { texte: "Accepter, c'est plate.", pourquoi: "Niveau de langage familier, et ce n'est pas un argument." }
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
      { texte: "Selon Épicure, le plaisir est le seul bien recherché pour lui-même, mais il doit être modéré pour mener à l'ataraxie.", bon: true, pourquoi: "Claire, précise, et elle utilise le vocabulaire philosophique (ataraxie)." },
      { texte: "Épicure il dit que le plaisir c'est super important, genre c'est la chose la plus importante.", pourquoi: "Niveau de langage trop familier (« il dit », « genre »), et c'est imprécis." },
      { texte: "Épicure est un philosophe très connu qui a parlé du plaisir et qui pense que c'est bien.", pourquoi: "Trop vague. Ça ne dit pas vraiment ce qu'Épicure pense." }
    ]
  },
  {
    contexte: "Tu veux relier deux idées : les stoïciens pensent qu'on ne contrôle pas les événements, et ils pensent que la douleur est indifférente.",
    question: "Quelle formulation montre le meilleur lien ?",
    choix: [
      { texte: "Puisque les événements ne dépendent pas de nous, les stoïciens considèrent que la douleur qu'ils causent est indifférente.", bon: true, pourquoi: "« Puisque » montre que la 2e idée découle de la 1re. Le lien logique est clair." },
      { texte: "Premièrement, on ne contrôle pas les événements. Deuxièmement, la douleur est indifférente.", pourquoi: "C'est le « mauvais » exemple du prof : une liste, sans lien logique." },
      { texte: "Les stoïciens disent qu'on ne contrôle pas les événements. La douleur est indifférente.", pourquoi: "Deux phrases juxtaposées : le lecteur ne voit pas pourquoi elles vont ensemble." }
    ]
  },
  {
    contexte: "Tu veux montrer une différence entre Épicure et les stoïciens sur la douleur.",
    question: "Quelle phrase est la meilleure ?",
    choix: [
      { texte: "Alors qu'Épicure considère la douleur comme un véritable mal qu'il faut apprendre à gérer, les stoïciens la jugent indifférente, puisqu'elle ne dépend pas de nous.", bon: true, pourquoi: "« Alors que » oppose les deux positions, et « puisque » justifie celle des stoïciens. C'est précis et bien lié." },
      { texte: "Épicure et les stoïciens ne sont pas d'accord sur la douleur.", pourquoi: "Vrai, mais ça ne dit pas en quoi ils ne sont pas d'accord." },
      { texte: "Épicure dit que la douleur c'est mal mais les stoïciens disent que non.", pourquoi: "Langage familier, et pas d'explication du pourquoi." }
    ]
  },
  {
    contexte: "Le critère d'« appropriation » demande que tes exemples s'éloignent des notes de cours.",
    question: "Quel exemple montre le mieux que tu as compris les désirs vains d'Épicure ?",
    choix: [
      { texte: "Un influenceur qui gagne 10 000 abonnés veut tout de suite en avoir 100 000, puis un million : il n'est jamais satisfait.", bon: true, pourquoi: "Exemple original, actuel, et qui illustre parfaitement un désir infini et « en mouvement »." },
      { texte: "Les désirs vains sont infinis et en mouvement.", pourquoi: "Ce n'est pas un exemple, c'est la définition recopiée des notes." },
      { texte: "Manger quand on a faim.", pourquoi: "C'est un exemple de désir naturel et nécessaire, pas d'un désir vain !" }
    ]
  },
  {
    contexte: "Tu commences ton paragraphe 3 (ta position).",
    question: "Quelle phrase d'ouverture est la meilleure ?",
    choix: [
      { texte: "Malgré la force de l'argument stoïcien, il semble difficile d'accepter que nous puissions choisir toutes nos émotions.", bon: true, pourquoi: "Elle reconnaît la force de l'adversaire (dialectique !) et annonce clairement la critique." },
      { texte: "Moi je pense que les stoïciens ont tort.", pourquoi: "Trop familier et pas nuancé. On ne sait pas sur quoi ils auraient tort." },
      { texte: "Il y a beaucoup de choses à dire sur ce sujet très intéressant.", pourquoi: "Phrase vide qui ne sert à rien (critère de concision)." }
    ]
  },
  {
    contexte: "Dans ton introduction, tu dois écrire le « sujet posé » pour la question : « Le bonheur dépend-il de nous ? »",
    question: "Quel sujet posé est le meilleur ?",
    choix: [
      { texte: "On pense souvent que le bonheur dépend de ce qui nous arrive : réussir, être en santé, être aimé. Pourtant, deux personnes qui vivent la même situation peuvent réagir de façon complètement différente, ce qui suggère que notre attitude joue aussi un rôle.", bon: true, pourquoi: "Il présente une réponse intuitive, puis explique pourquoi elle ne suffit pas. C'est exactement la consigne du sujet posé." },
      { texte: "Dans cette dissertation, nous allons parler d'Épicure et des stoïciens.", pourquoi: "Ça, c'est un sujet divisé (et assez faible)." },
      { texte: "Depuis toujours, les humains cherchent le bonheur.", pourquoi: "C'est un début de sujet amené, et c'est très général (le fameux « depuis la nuit des temps »)." }
    ]
  },
  {
    contexte: "Tu veux citer Épictète dans ton paragraphe.",
    question: "Quelle intégration de citation est la meilleure ?",
    choix: [
      { texte: "Comme l'affirme Épictète, « ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont ». Autrement dit, notre souffrance vient de notre façon de juger les événements.", bon: true, pourquoi: "La citation est introduite, puis expliquée dans tes mots (« autrement dit »). Une citation doit toujours être expliquée !" },
      { texte: "« Ce qui trouble les hommes, ce ne sont pas les choses, mais les opinions qu'ils en ont. »", pourquoi: "Une citation lancée sans introduction ni explication. Le prof ne sait pas si tu l'as comprise." },
      { texte: "Épictète a dit une phrase connue sur les opinions.", pourquoi: "Trop vague : on ne sait pas ce qu'il dit." }
    ]
  },
  {
    contexte: "Tu veux expliquer le mot « ataraxie » dans ta dissertation.",
    question: "Quelle définition est la meilleure ?",
    choix: [
      { texte: "L'ataraxie, c'est-à-dire l'absence de trouble dans l'âme, est pour Épicure le plus grand des plaisirs.", bon: true, pourquoi: "Le terme est défini directement dans la phrase (« c'est-à-dire ») et relié à la théorie." },
      { texte: "L'ataraxie est un concept important.", pourquoi: "On ne sait toujours pas ce que ça veut dire." },
      { texte: "L'ataraxie, c'est quand on est content.", pourquoi: "Imprécis : l'ataraxie, ce n'est pas la joie, c'est l'absence de trouble." }
    ]
  }
];
