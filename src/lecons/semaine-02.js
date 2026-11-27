// Semaine 2 : ce/se, ces/ses, c'est/s'est · leur/leurs · quel/qu'elle
addLessons({
r4:{
  regle:`<p>Ces mots se prononcent de la même façon. On les distingue par leur <b>nature</b> : déterminant, pronom ou verbe.</p>
  <div class="rulebox"><dl class="pair">
    <dt>ce</dt><dd>déterminant devant un nom (<i>ce livre</i>) ou pronom (<i>ce que, ce qui</i>) → on peut ajouter <mark>-là</mark> : ce livre-là</dd>
    <dt>se</dt><dd>pronom devant un verbe pronominal → on peut dire <mark>je me</mark> : il se lève / je me lève</dd>
    <dt>ces</dt><dd>démonstratif pluriel : celles-là, ceux-là → <mark>ces livres-là</mark></dd>
    <dt>ses</dt><dd>possessif pluriel : les siens, les siennes → au singulier <mark>son, sa</mark></dd>
    <dt>c'est</dt><dd>= <mark>cela est</mark> : c'est difficile</dd>
    <dt>s'est</dt><dd>verbe pronominal au passé composé → on peut dire <mark>je me suis</mark> : il s'est trompé</dd>
  </dl></div>`,
  expl:`<p>Le bon réflexe : <b>regarder le mot qui suit</b>. Devant un verbe, c'est souvent <i>se</i> ou <i>s'est</i>. Devant un nom, c'est <i>ce, ces</i> ou <i>ses</i>.</p>
  <div class="ex">
    <p class="ok">Il <b>se</b> prépare à l'oral. <span class="muted">(je me prépare)</span></p>
    <p class="ok"><b>Ce</b> que je retiens, <b>c'est</b> la méthode. <span class="muted">(cela est la méthode)</span></p>
    <p class="ko">Il c'est trompé de salle.</p>
    <p class="ok">Il <b>s'est</b> trompé de salle. <span class="muted">(je me suis trompé)</span></p>
    <p class="ok">L'auteur défend <b>ses</b> idées. <span class="muted">(les siennes)</span></p>
    <p class="ok">Regardez <b>ces</b> chiffres. <span class="muted">(ces chiffres-là)</span></p>
  </div>
  <div class="tip"><b>Astuce :</b> pour hésiter moins entre <i>ces</i> et <i>ses</i>, mettez la phrase au singulier. <i>Ses</i> devient <i>son / sa</i>, <i>ces</i> devient <i>ce / cette</i>.</div>`,
  quiz:[
    ["Il ___ trompé de salle.", ["s'est","c'est"], 0, "« Je me suis trompé » → s'est."],
    ["Le professeur a présenté ___ excuses aux étudiants.", ["ses","ces"], 0, "Ce sont les excuses du professeur : les siennes → ses."],
    ["___ difficile de rédiger une synthèse.", ["C'est","S'est"], 0, "« Cela est difficile » → c'est."],
    ["Elle ___ inscrite en master.", ["s'est","c'est"], 0, "« Je me suis inscrite » → s'est."],
    ["___ que je retiens, c'est la méthode.", ["Ce","Se"], 0, "Pronom suivi de « que » → ce."],
    ["Regardez ___ graphiques-là : ils montrent une hausse.", ["ces","ses"], 0, "« ces graphiques-là » : démonstratif."],
    ["Les étudiants ___ réunissent le jeudi.", ["se","ce"], 0, "« Je me réunis » → se, devant un verbe."],
    ["Chaque chercheur publie ___ travaux en ligne.", ["ses","ces"], 0, "Les travaux du chercheur : les siens → ses."],
    ["Le débat ___ déroulé dans le calme.", ["s'est","c'est"], 0, "« se dérouler » au passé composé → s'est."],
    ["___ livre a changé ma vision de l'histoire.", ["Ce","Se"], 0, "Devant un nom : « ce livre-là »."],
    ["S", "Il ___ souvenu de la règle juste à temps.", "s'est", "« Je me suis souvenu » → s'est."],
    ["S", "___ une erreur fréquente à l'écrit.", "c'est", "« Cela est une erreur » → c'est."],
    ["S", "Elle a rangé ___ affaires avant de partir.", "ses", "Ce sont ses affaires à elle : les siennes → ses."],
    ["S", "___ étudiants-là ont tous réussi.", "ces", "« -là » montre qu'on désigne : démonstratif → ces."],
    ["S", "Il ne sait pas ___ qu'il veut faire.", "ce", "Pronom devant « que » → ce."],
    ["S", "Le groupe ___ forme en début d'année.", "se", "« Je me forme » → se, devant un verbe."],
    ["S", "Le climat ___ réchauffé depuis un siècle.", "s'est", "« se réchauffer » au passé composé → s'est."],
    ["C", "Il c'est trompé dans son calcul.", "Il s'est trompé dans son calcul.", "« Je me suis trompé » → s'est."],
    ["C", "Se que je propose est simple.", "Ce que je propose est simple.", "Devant « que », c'est le pronom ce."],
    ["C", "L'étudiant a oublié ces clés chez lui.", "L'étudiant a oublié ses clés chez lui.", "Ce sont ses clés à lui : les siennes → ses."]
  ]},
r5:{
  regle:`<p><i>Leur</i> peut être un <b>pronom</b> ou un <b>déterminant possessif</b>. Seul le déterminant peut prendre un <i>s</i>.</p>
  <div class="rulebox"><dl class="pair">
    <dt>leur</dt><dd><b>pronom</b> devant un verbe (= à eux, à elles) → <b>toujours invariable</b>. On peut dire <mark>lui</mark> : je leur parle / je lui parle</dd>
    <dt>leur</dt><dd><b>déterminant</b> devant un nom singulier : un seul objet pour plusieurs personnes → <i>leur maison</i></dd>
    <dt>leurs</dt><dd><b>déterminant</b> devant un nom pluriel : plusieurs objets → <i>leurs enfants</i></dd>
    <dt>les leurs</dt><dd>pronom possessif pluriel : <i>nos idées et les leurs</i></dd>
  </dl></div>`,
  expl:`<h3>La méthode</h3>
  <ul>
    <li><b>Devant un verbe ?</b> Remplacez par « lui ». Si ça marche, c'est le pronom : <b>leur</b>, sans s.</li>
    <li><b>Devant un nom ?</b> Regardez si le nom est au singulier ou au pluriel, et accordez.</li>
  </ul>
  <div class="ex">
    <p class="ok">Le jury <b>leur</b> a annoncé les résultats. <span class="muted">(lui a annoncé)</span></p>
    <p class="ko">Je leurs ai envoyé un message.</p>
    <p class="ok">Les candidats ont rendu <b>leurs</b> copies. <span class="muted">(plusieurs copies)</span></p>
    <p class="ok">Les deux sœurs vivent avec <b>leur</b> mère. <span class="muted">(une seule mère)</span></p>
  </div>
  <div class="tip"><b>À retenir :</b> « leurs » ne se place <b>jamais</b> devant un verbe.</div>`,
  quiz:[
    ["Le professeur ___ a rendu les copies.", ["leur","leurs"], 0, "Devant un verbe : « lui a rendu » → leur, invariable."],
    ["Les étudiants ont présenté ___ projets.", ["leurs","leur"], 0, "Devant un nom pluriel → leurs."],
    ["Les deux sœurs vivent avec ___ mère.", ["leur","leurs"], 0, "Une seule mère pour les deux → leur."],
    ["Je ___ ai expliqué la consigne.", ["leur","leurs"], 0, "« Je lui ai expliqué » → leur."],
    ["Les chercheurs publient ___ résultats.", ["leurs","leur"], 0, "Plusieurs résultats → leurs."],
    ["Nos méthodes sont différentes des ___.", ["leurs","leur"], 0, "Pronom possessif pluriel : les leurs."],
    ["Dites-___ de venir.", ["leur","leurs"], 0, "« Dites-lui » → leur, pronom."],
    ["Les candidats ont oublié ___ convocation.", ["leur","leurs"], 0, "Le nom est au singulier (une convocation chacun) → leur."],
    ["Ils ___ ont donné ___ avis.", ["leur … leur","leurs … leurs","leurs … leur"], 0, "Pronom devant le verbe → leur ; « avis » ici singulier → leur."],
    ["Les élus défendent ___ intérêts.", ["leurs","leur"], 0, "Plusieurs intérêts → leurs."],
    ["S", "Le jury ___ a annoncé les résultats.", "leur", "Devant un verbe : « lui a annoncé » → leur."],
    ["S", "Les étudiantes ont rendu ___ mémoires.", "leurs", "Plusieurs mémoires → leurs."],
    ["S", "Je ___ téléphonerai demain.", "leur", "« Je lui téléphonerai » → leur."],
    ["S", "Les parents accompagnent ___ enfants.", "leurs", "Plusieurs enfants → leurs."],
    ["S", "Les deux frères ont vendu ___ maison.", "leur", "Une seule maison → leur."],
    ["S", "Mon avis diffère du ___.", "leur", "Pronom possessif singulier : le leur."],
    ["S", "Je ___ ai prêté mes notes.", "leur", "« Je lui ai prêté » → leur."],
    ["C", "Je leurs ai envoyé un message.", "Je leur ai envoyé un message.", "Devant un verbe, leur est toujours invariable."],
    ["C", "Les étudiants ont reçu leur diplômes.", "Les étudiants ont reçu leurs diplômes.", "« diplômes » est au pluriel → leurs."],
    ["C", "Les enseignants leurs donnent des conseils.", "Les enseignants leur donnent des conseils.", "« Ils lui donnent » → leur, invariable."]
  ]},
r6:{
  regle:`<p><i>Quel</i> et <i>qu'elle</i> se prononcent pareil, mais l'un accompagne un nom, l'autre contient un pronom.</p>
  <div class="rulebox"><dl class="pair">
    <dt>quel</dt><dd>déterminant ou pronom interrogatif ou exclamatif. Il s'accorde avec le nom : <mark>quel, quelle, quels, quelles</mark></dd>
    <dt>qu'elle</dt><dd>= que + elle. On peut dire <mark>qu'il</mark> : je pense qu'elle a raison / qu'il a raison</dd>
    <dt>quel que</dt><dd>en deux mots devant « soit » : <i>quel que soit le sujet, quelles que soient les difficultés</i></dd>
  </dl></div>`,
  expl:`<p>Le test : <b>remplacez par « qu'il »</b>. Si la phrase reste correcte, écrivez <i>qu'elle</i>. Sinon, c'est <i>quel</i>, que l'on accorde avec le nom qu'il accompagne.</p>
  <div class="ex">
    <p class="ok"><b>Quelle</b> est votre spécialité ? <span class="muted">(« qu'il est votre spécialité » est impossible)</span></p>
    <p class="ok">Je pense <b>qu'elle</b> viendra. <span class="muted">(qu'il viendra)</span></p>
    <p class="ok"><b>Quelles</b> sont les causes de la crise ? <span class="muted">(accord avec « causes »)</span></p>
    <p class="ko">Quelque soit le sujet, il faut argumenter.</p>
    <p class="ok"><b>Quel que</b> soit le sujet, il faut argumenter.</p>
  </div>
  <div class="tip"><b>Astuce :</b> dans « quel que soit », <i>quel</i> s'accorde avec le sujet de « soit » : <i>quelle que soit la question</i>, <i>quels que soient les résultats</i>.</div>`,
  quiz:[
    ["___ est votre spécialité ?", ["Quelle","Qu'elle"], 0, "« Qu'il est votre spécialité » est impossible → quelle, accordé avec « spécialité »."],
    ["Je pense ___ a raison.", ["qu'elle","quelle"], 0, "« Je pense qu'il a raison » → qu'elle."],
    ["___ sont les causes de la crise ?", ["Quelles","Quels"], 0, "Accord avec « causes », féminin pluriel."],
    ["___ résultats avez-vous obtenus ?", ["Quels","Quelles"], 0, "Accord avec « résultats », masculin pluriel."],
    ["Il faut ___ révise davantage.", ["qu'elle","quelle"], 0, "« Il faut qu'il révise » → qu'elle."],
    ["___ belle réussite !", ["Quelle","Qu'elle"], 0, "Exclamation devant un nom féminin → quelle."],
    ["Les notes ___ a obtenues sont excellentes.", ["qu'elle","quelles"], 0, "« les notes qu'il a obtenues » → qu'elle."],
    ["___ que soit la question, répondez avec précision.", ["Quelle","Quel"], 0, "Accord avec « la question » → quelle que soit."],
    ["___ que soient les difficultés, il persévère.", ["Quelles","Quels"], 0, "Accord avec « les difficultés » → quelles que soient."],
    ["Je ne sais pas ___ livre choisir.", ["quel","quelle"], 0, "Accord avec « livre », masculin singulier."],
    ["S", "___ heure est-il ?", "quelle", "Accord avec « heure », féminin singulier."],
    ["S", "Je crois ___ viendra demain.", "qu'elle", "« Je crois qu'il viendra » → qu'elle."],
    ["S", "___ sont vos objectifs ?", "quels", "Accord avec « objectifs », masculin pluriel."],
    ["S", "Les étudiantes disent ___ sont prêtes.", "qu'elles", "« qu'ils sont prêts » → qu'elles."],
    ["S", "___ que soit votre avis, argumentez-le.", "quel", "Accord avec « votre avis », masculin singulier."],
    ["S", "À ___ page se trouve la citation ?", "quelle", "Accord avec « page », féminin singulier."],
    ["S", "La thèse ___ défend est originale.", "qu'elle", "« la thèse qu'il défend » → qu'elle."],
    ["C", "Qu'elle est la date de l'examen ?", "Quelle est la date de l'examen ?", "Interrogatif accordé avec « date » → quelle."],
    ["C", "Il faut quelle parte tôt.", "Il faut qu'elle parte tôt.", "« Il faut qu'il parte » → qu'elle."],
    ["C", "Quelque soit le sujet, il faut argumenter.", "Quel que soit le sujet, il faut argumenter.", "Devant « soit » : quel que, en deux mots, accordé avec « le sujet »."]
  ]}
});
