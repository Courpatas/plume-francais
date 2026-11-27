// Semaine 6 : pronoms relatifs · virgule · majuscules
const P = {strict:true}; // ponctuation et majuscules vérifiées
addLessons({
r16:{
  regle:`<p>Le pronom relatif dépend de la <b>fonction</b> du mot qu'il remplace dans la subordonnée.</p>
  <div class="rulebox"><dl class="pair">
    <dt>qui</dt><dd>sujet : <i>l'étudiant <mark>qui</mark> parle</i></dd>
    <dt>que</dt><dd>COD : <i>le livre <mark>que</mark> je lis</i></dd>
    <dt>dont</dt><dd>remplace un complément introduit par <b>de</b> : parler de, avoir besoin de, être fier de → <i>le livre <mark>dont</mark> je parle</i></dd>
    <dt>où</dt><dd>lieu ou moment : <i>la ville <mark>où</mark> j'habite, le jour <mark>où</mark> il est parti</i></dd>
    <dt>lequel</dt><dd>après une préposition : <i>le projet <mark>sur lequel</mark> je travaille</i> ; avec à : <mark>auquel, à laquelle, auxquels</mark></dd>
  </dl></div>`,
  expl:`<p>Pour choisir, <b>reconstruisez la phrase simple</b> : « je parle <u>du</u> livre » → <i>dont</i> ; « je travaille <u>sur</u> le projet » → <i>sur lequel</i> ; « je pense <u>à</u> la question » → <i>à laquelle</i>.</p>
  <div class="ex">
    <p class="ko">C'est le livre dont je t'en ai parlé.</p>
    <p class="ok">C'est le livre <b>dont</b> je t'ai parlé. <span class="muted">(dont remplace déjà « de ce livre »)</span></p>
    <p class="ko">C'est ce que j'ai besoin.</p>
    <p class="ok">C'est ce <b>dont</b> j'ai besoin. <span class="muted">(avoir besoin de)</span></p>
    <p class="ok">Le colloque <b>auquel</b> j'ai assisté. <span class="muted">(assister à)</span></p>
  </div>
  <div class="tip"><b>Erreur fréquente :</b> ne jamais mettre « en » dans une phrase avec « dont » : ils remplacent tous les deux un complément avec « de ».</div>`,
  quiz:[
    ["Le livre ___ je parle est épuisé.", ["dont","que"], 0, "Parler de → dont."],
    ["La ville ___ je suis né est petite.", ["où","dont"], 0, "Lieu → où."],
    ["Le projet ___ je travaille est ambitieux.", ["sur lequel","dont"], 0, "Travailler sur → sur lequel."],
    ["C'est l'outil ___ j'ai besoin.", ["dont","que"], 0, "Avoir besoin de → dont."],
    ["Le jour ___ il est arrivé, il pleuvait.", ["où","que"], 0, "Moment → où."],
    ["La question ___ je pense est complexe.", ["à laquelle","dont"], 0, "Penser à → à laquelle."],
    ["Ce ___ je me souviens, c'est son sourire.", ["dont","que"], 0, "Se souvenir de → dont."],
    ["Les raisons pour ___ il a démissionné restent floues.", ["lesquelles","laquelle"], 0, "Après « pour », accord avec « les raisons » → lesquelles."],
    ["Le colloque ___ j'ai assisté était passionnant.", ["auquel","duquel"], 0, "Assister à → auquel."],
    ["L'étudiant ___ le mémoire a été primé est ici.", ["dont","que"], 0, "Le mémoire de l'étudiant → dont."],
    ["S", "Voici le dossier ___ je t'ai parlé.", "dont", "Parler de → dont."],
    ["S", "La salle ___ se déroule l'examen est au deuxième étage.", "où", "Lieu → où."],
    ["S", "C'est une méthode ___ je suis fier.", "dont", "Être fier de → dont."],
    ["S", "Le stylo avec ___ j'écris est neuf.", "lequel", "Après « avec », masculin singulier → lequel."],
    ["S", "La conférence ___ je participe a lieu demain.", "à laquelle", "Participer à → à laquelle."],
    ["S", "C'est ce ___ j'ai besoin.", "dont", "Avoir besoin de → dont."],
    ["S", "L'époque ___ nous vivons est complexe.", "où", "Moment → où."],
    ["C", "C'est le livre dont je t'en ai parlé.", "C'est le livre dont je t'ai parlé.", "« dont » remplace déjà le complément : supprimez « en »."],
    ["C", "C'est ce que j'ai besoin.", "C'est ce dont j'ai besoin.", "Avoir besoin de → dont."],
    ["C", "Le cours que je m'intéresse est en ligne.", "Le cours auquel je m'intéresse est en ligne.", "S'intéresser à → auquel."]
  ]},
r17:{
  regle:`<p>La virgule marque une pause logique. Elle sépare ou isole, mais elle ne coupe jamais un lien grammatical essentiel.</p>
  <div class="rulebox"><dl class="pair">
    <dt>oui</dt><dd>dans une énumération : <i>des cahiers<mark>,</mark> des stylos et une calculatrice</i></dd>
    <dt>oui</dt><dd>après un complément ou un connecteur en début de phrase : <i>Après le cours<mark>,</mark> … / Cependant<mark>,</mark> …</i></dd>
    <dt>oui</dt><dd>pour isoler une précision : <i>Paris<mark>,</mark> capitale de la France<mark>,</mark> accueille…</i></dd>
    <dt>oui</dt><dd>avant <i>mais, car, donc</i> qui relient deux propositions</dd>
    <dt>non</dt><dd>entre le sujet et le verbe, ni entre le verbe et son complément</dd>
  </dl></div>`,
  expl:`<p>À l'écrit universitaire, une virgule mal placée change la lecture. La faute la plus fréquente : <b>séparer un long sujet de son verbe</b>.</p>
  <div class="ex">
    <p class="ko">Les étudiants de master, doivent rendre leur mémoire.</p>
    <p class="ok">Les étudiants de master doivent rendre leur mémoire.</p>
    <p class="ok">En effet<b>,</b> les résultats sont encourageants.</p>
    <p class="ok">Il voulait venir<b>,</b> mais il était malade.</p>
    <p class="ko">J'aime lire, écrire, et débattre.</p>
  </div>
  <div class="tip"><b>Typographie :</b> pas d'espace avant la virgule, une espace après. Pas de virgule avant le « et » final d'une énumération simple.</div>`,
  quiz:[
    ["Quelle phrase est bien ponctuée ?", ["Les étudiants de master doivent rendre leur mémoire.","Les étudiants de master, doivent rendre leur mémoire."], 0, "Jamais de virgule entre le sujet et le verbe."],
    ["Quelle phrase est bien ponctuée ?", ["Cependant, cette solution coûte cher.","Cependant cette solution, coûte cher."], 0, "Virgule après le connecteur en tête de phrase, pas avant le verbe."],
    ["Quelle phrase est bien ponctuée ?", ["J'aime lire, écrire et débattre.","J'aime lire, écrire, et débattre."], 0, "Pas de virgule avant le « et » final d'une énumération."],
    ["Quelle phrase est bien ponctuée ?", ["Il voulait venir, mais il était malade.","Il voulait venir mais, il était malade."], 0, "La virgule se place avant « mais »."],
    ["Quelle phrase est bien ponctuée ?", ["Paris, capitale de la France, accueille des millions de touristes.","Paris capitale de la France, accueille des millions de touristes."], 0, "La précision est isolée par deux virgules."],
    ["Quelle phrase est bien ponctuée ?", ["Le directeur a annoncé une réforme.","Le directeur a annoncé, une réforme."], 0, "Jamais de virgule entre le verbe et son complément."],
    ["Quelle phrase est bien ponctuée ?", ["Depuis la réforme, les inscriptions ont augmenté.","Depuis la réforme les inscriptions, ont augmenté."], 0, "Virgule après le complément placé en tête."],
    ["Quelle phrase est bien ponctuée ?", ["Je pense, donc je suis.","Je pense donc, je suis."], 0, "La virgule se place avant « donc »."],
    ["Quelle phrase est bien ponctuée ?", ["Selon moi, il faut agir.","Selon moi , il faut agir."], 0, "Pas d'espace avant la virgule."],
    ["Quelle phrase est bien ponctuée ?", ["Les arguments que vous avancez sont solides.","Les arguments, que vous avancez sont solides."], 0, "La relative fait partie du sujet : pas de virgule."],
    ["C", "Les étudiants de licence, doivent s'inscrire avant lundi.", "Les étudiants de licence doivent s'inscrire avant lundi.", "Supprimez la virgule entre le sujet et le verbe.", P],
    ["C", "Pourtant cette réforme est contestée.", "Pourtant, cette réforme est contestée.", "Virgule après le connecteur en tête de phrase.", P],
    ["C", "J'ai acheté des cahiers des stylos et une calculatrice.", "J'ai acheté des cahiers, des stylos et une calculatrice.", "Virgule entre les éléments de l'énumération, sauf avant « et ».", P],
    ["C", "Il est venu mais il est reparti aussitôt.", "Il est venu, mais il est reparti aussitôt.", "Virgule avant « mais » qui relie deux propositions.", P],
    ["C", "Mon directeur de mémoire un historien reconnu m'a conseillé.", "Mon directeur de mémoire, un historien reconnu, m'a conseillé.", "La précision est isolée par deux virgules.", P],
    ["C", "Le professeur a expliqué, la consigne.", "Le professeur a expliqué la consigne.", "Pas de virgule entre le verbe et son complément.", P],
    ["C", "Après le cours nous irons à la bibliothèque.", "Après le cours, nous irons à la bibliothèque.", "Virgule après le complément placé en tête.", P],
    ["C", "Il pleuvait donc nous sommes restés.", "Il pleuvait, donc nous sommes restés.", "Virgule avant « donc » qui relie deux propositions.", P],
    ["C", "En effet les résultats sont encourageants.", "En effet, les résultats sont encourageants.", "Virgule après le connecteur en tête de phrase.", P],
    ["C", "Le rapport que j'ai lu, est très clair.", "Le rapport que j'ai lu est très clair.", "La relative fait partie du sujet : pas de virgule avant le verbe.", P]
  ]},
r18:{
  regle:`<p>La majuscule signale le début d'une phrase et les <b>noms propres</b>. Beaucoup de mots en prennent à tort.</p>
  <div class="rulebox"><dl class="pair">
    <dt>oui</dt><dd>noms de personnes, de lieux, de pays : <i>Marseille, l'Espagne</i></dd>
    <dt>oui</dt><dd>habitants : <i>les <mark>Français</mark>, une <mark>Italienne</mark></i></dd>
    <dt>non</dt><dd>adjectifs et langues : <i>le peuple <mark>français</mark>, parler <mark>anglais</mark></i></dd>
    <dt>non</dt><dd>jours, mois, religions : <i>lundi 3 mars, le christianisme</i></dd>
    <dt>institution</dt><dd>unique : premier mot seulement → <i>l'État, le Sénat, l'Assemblée nationale</i></dd>
  </dl></div>`,
  expl:`<p>Le test : <b>le mot désigne-t-il des personnes ?</b> Si oui (les Français), majuscule. S'il qualifie un nom (un étudiant français) ou désigne une langue (le français), minuscule.</p>
  <div class="ex">
    <p class="ok">Les <b>Français</b> parlent <b>français</b>.</p>
    <p class="ko">La réunion a lieu Lundi 3 Mars.</p>
    <p class="ok">Elle vit dans le <b>sud</b> de la France. <span class="muted">(direction)</span></p>
    <p class="ok">Nous étudierons la <b>Révolution française</b>. <span class="muted">(événement historique)</span></p>
  </div>
  <div class="tip"><b>Majuscules accentuées :</b> elles gardent leur accent : <i>l'État, À mon avis, Élise</i>.</div>`,
  quiz:[
    ["Quelle phrase est correcte ?", ["Les Français aiment le débat.","Les français aiment le débat."], 0, "« Français » désigne les habitants → majuscule."],
    ["Quelle phrase est correcte ?", ["Il parle couramment anglais.","Il parle couramment Anglais."], 0, "Les langues s'écrivent avec une minuscule."],
    ["Quelle phrase est correcte ?", ["La réunion a lieu lundi 3 mars.","La réunion a lieu Lundi 3 Mars."], 0, "Jours et mois → minuscule."],
    ["Quelle phrase est correcte ?", ["Le peuple italien est accueillant.","Le peuple Italien est accueillant."], 0, "Adjectif → minuscule."],
    ["Quelle phrase est correcte ?", ["Le Sénat a voté la loi.","Le sénat a voté la loi."], 0, "Institution unique → majuscule."],
    ["Quelle phrase est correcte ?", ["Elle vit dans le sud de la France.","Elle vit dans le Sud de la France."], 0, "Direction suivie d'un nom de lieu → minuscule."],
    ["Quelle phrase est correcte ?", ["Il a lu Le Rouge et le Noir.","Il a lu le rouge et le noir."], 0, "Titre d'œuvre : majuscule au premier mot (et ici aux noms mis en valeur)."],
    ["Quelle phrase est correcte ?", ["Le christianisme est né au Proche-Orient.","Le Christianisme est né au proche-orient."], 0, "Religion → minuscule ; région géographique → majuscule."],
    ["Quelle phrase est correcte ?", ["L'État doit garantir l'égalité.","L'état doit garantir l'égalité."], 0, "L'État (institution) prend une majuscule."],
    ["Quelle phrase est correcte ?", ["Nous sommes allés en Espagne.","Nous sommes allés en espagne."], 0, "Nom de pays → majuscule."],
    ["S", "Les ___ sont nombreux à étudier à l'étranger. (allemand)", "Allemands", "Les habitants → majuscule.", P],
    ["S", "Il apprend le ___ depuis deux ans. (japonais)", "japonais", "Une langue → minuscule.", P],
    ["S", "Le cours reprend en ___. (septembre)", "septembre", "Les mois → minuscule.", P],
    ["S", "J'ai rencontré un étudiant ___. (canadien)", "canadien", "Adjectif → minuscule.", P],
    ["S", "Le ___ a examiné le texte. (sénat)", "Sénat", "Institution unique → majuscule.", P],
    ["S", "Les vacances commencent ___ prochain. (vendredi)", "vendredi", "Les jours → minuscule.", P],
    ["S", "Elle est née à ___. (marseille)", "Marseille", "Nom de ville → majuscule.", P],
    ["C", "Les Étudiants Français partent souvent en Erasmus.", "Les étudiants français partent souvent en Erasmus.", "« étudiants » est un nom commun et « français » un adjectif → minuscules.", P],
    ["C", "nous parlerons de la révolution française mardi.", "Nous parlerons de la Révolution française mardi.", "Majuscule en début de phrase et à l'événement historique.", P],
    ["C", "Il habite à paris depuis Janvier.", "Il habite à Paris depuis janvier.", "Ville → majuscule ; mois → minuscule.", P]
  ]}
});
