// Semaine 8 : accord de l'adjectif · pluriel des noms composés · nombres
addLessons({
r22:{
  regle:`<p>L'adjectif s'accorde en <b>genre</b> et en <b>nombre</b> avec le nom ou le pronom qu'il qualifie, où qu'il soit placé.</p>
  <div class="rulebox"><dl class="pair">
    <dt>règle</dt><dd><i>une analyse <mark>précise</mark>, des arguments <mark>convaincants</mark></i></dd>
    <dt>plusieurs noms</dt><dd>pluriel ; si les genres sont mélangés, <mark>masculin</mark> : <i>une analyse et un commentaire <mark>précis</mark></i></dd>
    <dt>demi</dt><dd>invariable devant le nom : <i>une <mark>demi</mark>-heure</i> ; accord en genre après : <i>deux heures et <mark>demie</mark></i></dd>
    <dt>adverbe</dt><dd>adjectif employé avec un verbe → invariable : <i>ces livres coûtent <mark>cher</mark>, elles parlent <mark>fort</mark></i></dd>
  </dl></div>`,
  expl:`<p>L'erreur la plus fréquente : l'adjectif <b>attribut</b>, placé après <i>être, sembler, paraître</i>, qu'on oublie d'accorder.</p>
  <div class="ex">
    <p class="ko">Les résultats sont satisfaisant.</p>
    <p class="ok">Les résultats sont <b>satisfaisants</b>. <span class="muted">(qu'est-ce qui est satisfaisant ? les résultats)</span></p>
    <p class="ok">Les étudiantes, <b>épuisées</b> par l'examen, se reposent.</p>
    <p class="ko">Ces ordinateurs coûtent chers.</p>
    <p class="ok">Ces ordinateurs coûtent <b>cher</b>. <span class="muted">(cher modifie le verbe)</span></p>
  </div>
  <div class="tip"><b>Féminins à surveiller :</b> public → publique ; complet → complète ; nouveau → nouvelle ; actuel → actuelle ; bref → brève.</div>`,
  quiz:[
    ["Une étude ___.", ["intéressante","intéressant"], 0, "Accord avec « étude », féminin."],
    ["Des résultats et des analyses ___.", ["précis","précises"], 0, "Genres mélangés → masculin pluriel."],
    ["Elles sont ___ de leur choix.", ["satisfaites","satisfait"], 0, "Attribut accordé avec « elles »."],
    ["Une ___-heure de pause.", ["demi","demie"], 0, "Devant le nom, demi est invariable."],
    ["Il est deux heures et ___.", ["demie","demi"], 0, "Après le nom, accord en genre avec « heure »."],
    ["Ces livres coûtent ___.", ["cher","chers"], 0, "« cher » modifie le verbe → invariable."],
    ["Une grand-mère et un grand-père ___.", ["attentionnés","attentionnées"], 0, "Genres mélangés → masculin pluriel."],
    ["Les étudiantes, ___ par l'examen, se reposent.", ["épuisées","épuisés"], 0, "Accord avec « les étudiantes »."],
    ["Elles parlent ___.", ["fort","fortes"], 0, "« fort » modifie le verbe → invariable."],
    ["Des questions ___.", ["actuelles","actuels"], 0, "Accord avec « questions », féminin pluriel."],
    ["S", "Une réponse ___. (clair)", "claire", "Accord avec « réponse », féminin."],
    ["S", "Des arguments ___. (convaincant)", "convaincants", "Accord avec « arguments », masculin pluriel."],
    ["S", "Les conclusions sont ___. (provisoire)", "provisoires", "Attribut accordé avec « conclusions »."],
    ["S", "Une politique ___. (public)", "publique", "Féminin de public : publique."],
    ["S", "Des idées ___. (original)", "originales", "Accord avec « idées », féminin pluriel."],
    ["S", "Des efforts ___. (nouveau)", "nouveaux", "Pluriel de nouveau : nouveaux."],
    ["S", "Une démarche ___. (complet)", "complète", "Féminin de complet : complète."],
    ["C", "Les résultats sont satisfaisant.", "Les résultats sont satisfaisants.", "Attribut accordé avec « les résultats »."],
    ["C", "Une analyse et un commentaire précises.", "Une analyse et un commentaire précis.", "Genres mélangés → masculin pluriel."],
    ["C", "Ces ordinateurs coûtent chers.", "Ces ordinateurs coûtent cher.", "« cher » modifie le verbe → invariable."]
  ]},
r23:{
  regle:`<p>Dans un nom composé, seuls les <b>noms</b> et les <b>adjectifs</b> peuvent prendre la marque du pluriel. Les verbes, adverbes et prépositions restent invariables.</p>
  <div class="rulebox"><dl class="pair">
    <dt>nom + nom</dt><dd>les deux s'accordent : <i>des choux-<mark>fleurs</mark></i></dd>
    <dt>adj + nom</dt><dd>les deux s'accordent : <i>des coffres-<mark>forts</mark>, des sous-<mark>sols</mark></i></dd>
    <dt>verbe + nom</dt><dd>seul le nom : <i>des tire-<mark>bouchons</mark>, des ouvre-<mark>boîtes</mark></i></dd>
    <dt>nom + de + nom</dt><dd>seul le premier : <i>des <mark>chefs</mark>-d'œuvre, des <mark>arcs</mark>-en-ciel</i></dd>
    <dt>adverbe + nom</dt><dd>seul le nom : <i>des arrière-<mark>pensées</mark>, des haut-<mark>parleurs</mark></i></dd>
  </dl></div>`,
  expl:`<p>Décomposez le mot et demandez-vous ce que chaque partie veut dire : <i>un haut-parleur</i> est un appareil qui parle <b>haut</b> (adverbe) → <i>des haut-parleurs</i>.</p>
  <div class="ex">
    <p class="ok">des <b>chefs</b>-d'œuvre <span class="muted">(des chefs de l'œuvre)</span></p>
    <p class="ko">des chef-d'œuvres</p>
    <p class="ok">des tire-<b>bouchons</b> <span class="muted">(on tire des bouchons : « tire » est un verbe)</span></p>
    <p class="ok">des <b>comptes rendus</b> <span class="muted">(sans trait d'union)</span></p>
  </div>
  <div class="tip"><b>Rectifications de 1990 :</b> elles admettent le pluriel régulier pour certains mots (des après-midis, des porte-paroles). Les deux formes sont acceptées aux examens.</div>`,
  quiz:[
    ["Le pluriel correct est :", ["des choux-fleurs","des chou-fleurs"], 0, "Nom + nom : les deux s'accordent."],
    ["Le pluriel correct est :", ["des chefs-d'œuvre","des chef-d'œuvres"], 0, "Nom + de + nom : seul le premier s'accorde."],
    ["Le pluriel correct est :", ["des arcs-en-ciel","des arc-en-ciels"], 0, "Nom + en + nom : seul le premier s'accorde."],
    ["Le pluriel correct est :", ["des coffres-forts","des coffre-forts"], 0, "Nom + adjectif : les deux s'accordent."],
    ["Le pluriel correct est :", ["des arrière-pensées","des arrières-pensées"], 0, "« arrière » est un adverbe : invariable."],
    ["Le pluriel correct est :", ["des tire-bouchons","des tires-bouchons"], 0, "« tire » est un verbe : invariable."],
    ["Le pluriel correct est :", ["des wagons-restaurants","des wagon-restaurant"], 0, "Nom + nom : les deux s'accordent."],
    ["Le pluriel correct est :", ["des porte-parole","des portes-paroles"], 0, "« porte » est un verbe : il ne prend jamais de s."],
    ["Le pluriel correct est :", ["des sous-titres","des sous-titre"], 0, "« sous » est invariable, « titre » s'accorde."],
    ["Le pluriel correct est :", ["des ouvre-boîtes","des ouvres-boîtes"], 0, "« ouvre » est un verbe : invariable."],
    ["S", "un timbre-poste → des ___", "timbres-poste", "On colle des timbres pour la poste : seul « timbre » s'accorde."],
    ["S", "un oiseau-mouche → des ___", "oiseaux-mouches", "Nom + nom : les deux s'accordent."],
    ["S", "un garde-fou → des ___", "garde-fous", "« garde » est ici un verbe : seul « fou » s'accorde."],
    ["S", "un haut-parleur → des ___", "haut-parleurs", "« haut » est un adverbe : seul « parleur » s'accorde."],
    ["S", "un rendez-vous → des ___", "rendez-vous", "Verbe + pronom : invariable."],
    ["S", "un sous-sol → des ___", "sous-sols", "« sous » est invariable, « sol » s'accorde."],
    ["S", "un pot-de-vin → des ___", "pots-de-vin", "Nom + de + nom : seul le premier s'accorde."],
    ["C", "Il a rédigé plusieurs compte-rendus.", ["Il a rédigé plusieurs comptes rendus.","Il a rédigé plusieurs comptes-rendus."], "« compte rendu » : les deux mots s'accordent."],
    ["C", "Le musée expose des chef-d'œuvres.", ["Le musée expose des chefs-d'œuvre.","Le musée expose des chefs-d'oeuvre."], "Nom + de + nom : seul le premier s'accorde."],
    ["C", "Ils ont installé des hauts-parleurs.", "Ils ont installé des haut-parleurs.", "« haut » est un adverbe : invariable."]
  ]},
r24:{
  regle:`<p>Les nombres s'écrivent en lettres dans les textes rédigés. Trois mots posent problème : <i>vingt, cent</i> et <i>mille</i>.</p>
  <div class="rulebox"><dl class="pair">
    <dt>vingt, cent</dt><dd>prennent un <b>s</b> quand ils sont multipliés <b>et</b> terminent le nombre : <i>quatre-<mark>vingts</mark>, deux <mark>cents</mark></i> ; sinon pas de s : <i>quatre-vingt-trois, deux cent dix</i></dd>
    <dt>mille</dt><dd>toujours invariable : <i>trois <mark>mille</mark></i></dd>
    <dt>million</dt><dd><i>million, milliard, millier</i> sont des noms : <i>deux <mark>millions</mark></i></dd>
    <dt>et</dt><dd><i>vingt et un, trente et un… soixante et onze</i>, mais <i>quatre-vingt-un</i></dd>
  </dl></div>`,
  expl:`<p>Traits d'union : l'usage traditionnel les met seulement entre les dizaines et les unités (<i>vingt-deux, deux cent dix</i>). Depuis 1990, on peut les mettre partout (<i>deux-cent-dix, vingt-et-un</i>). Les deux sont acceptés.</p>
  <div class="ex">
    <p class="ko">Il y avait quatre-vingt personnes.</p>
    <p class="ok">Il y avait <b>quatre-vingts</b> personnes.</p>
    <p class="ok"><b>Deux cent cinquante</b> étudiants. <span class="muted">(cent n'est pas à la fin)</span></p>
    <p class="ok">Page <b>deux cent</b>. <span class="muted">(= deux-centième : invariable)</span></p>
  </div>
  <div class="tip"><b>Astuce :</b> dans les copies, les chiffres sont admis pour les dates, les pourcentages et les grands nombres (12 %, 2026, 3 millions).</div>`,
  quiz:[
    ["80 s'écrit :", ["quatre-vingts","quatre-vingt"], 0, "« vingt » multiplié et en fin de nombre → s."],
    ["85 s'écrit :", ["quatre-vingt-cinq","quatre-vingts-cinq"], 0, "« vingt » n'est pas à la fin → pas de s."],
    ["200 s'écrit :", ["deux cents","deux cent"], 0, "« cent » multiplié et en fin de nombre → s."],
    ["250 s'écrit :", ["deux cent cinquante","deux cents cinquante"], 0, "« cent » n'est pas à la fin → pas de s."],
    ["3 000 s'écrit :", ["trois mille","trois milles"], 0, "« mille » est toujours invariable."],
    ["2 000 000 s'écrit :", ["deux millions","deux million"], 0, "« million » est un nom : il prend un s."],
    ["21 s'écrit :", ["vingt et un","vingt-un"], 0, "On écrit « et » pour 21, 31, 41, 51, 61 et 71."],
    ["« Ouvrez à la page 200 » se lit : page deux ___.", ["cent","cents"], 0, "Employé comme ordinal (deux-centième) → invariable."],
    ["300 étudiants s'écrit :", ["trois cents étudiants","trois cent étudiants"], 0, "« cent » multiplié et en fin de nombre → s."],
    ["4 000 000 d'habitants s'écrit :", ["quatre millions d'habitants","quatre million d'habitants"], 0, "« million » est un nom : il prend un s."],
    ["S", "80 → ___", "quatre-vingts", "« vingt » multiplié et en fin de nombre → s."],
    ["S", "500 → ___", ["cinq cents","cinq-cents"], "« cent » multiplié et en fin de nombre → s."],
    ["S", "2 000 → ___", ["deux mille","deux-mille"], "« mille » est invariable."],
    ["S", "71 → ___", ["soixante et onze","soixante-et-onze"], "On écrit « et » pour 71."],
    ["S", "180 → ___", ["cent quatre-vingts","cent-quatre-vingts"], "« vingt » multiplié et en fin de nombre → s."],
    ["S", "320 → ___", ["trois cent vingt","trois-cent-vingt"], "« cent » n'est pas à la fin → pas de s."],
    ["S", "3 000 000 → ___", "trois millions", "« million » est un nom : il prend un s."],
    ["C", "Il y avait quatre-vingt personnes dans l'amphithéâtre.", "Il y avait quatre-vingts personnes dans l'amphithéâtre.", "« vingt » multiplié et en fin de nombre → s."],
    ["C", "Le livre coûte deux cent euros.", ["Le livre coûte deux cents euros.","Le livre coûte deux-cents euros."], "« cent » multiplié et en fin de nombre → s."],
    ["C", "Cette ville compte trois milles habitants.", ["Cette ville compte trois mille habitants.","Cette ville compte trois-mille habitants."], "« mille » est invariable."]
  ]}
});
