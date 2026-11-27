// Semaine 3 : accord sujet-verbe · tout · même
addLessons({
r7:{
  regle:`<p>Le verbe s'accorde <b>toujours avec son sujet</b>, même quand le sujet est loin du verbe ou placé après lui.</p>
  <div class="rulebox"><dl class="pair">
    <dt>éloigné</dt><dd>cherchez le vrai sujet en posant « qui est-ce qui ? » : <i>Les <mark>résultats</mark> de l'enquête menée auprès des étudiants <mark>montrent</mark>…</i></dd>
    <dt>inversé</dt><dd>le sujet peut suivre le verbe : <i>Où <mark>sont</mark> passés les <mark>dossiers</mark> ?</i></dd>
    <dt>qui</dt><dd>le verbe s'accorde avec le mot que <i>qui</i> remplace : <i>C'est <mark>moi</mark> qui <mark>ai</mark> raison.</i></dd>
    <dt>et</dt><dd>plusieurs sujets → verbe au pluriel ; <i>toi et moi</i> → <i>nous</i> : <i>Toi et moi sommes d'accord.</i></dd>
  </dl></div>`,
  expl:`<p>À l'oral, on accorde souvent avec le mot le plus proche du verbe. À l'écrit, c'est une erreur très visible dans les phrases longues.</p>
  <div class="ex">
    <p class="ko">Les résultats de l'étude montre une baisse.</p>
    <p class="ok">Les <b>résultats</b> de l'étude <b>montrent</b> une baisse. <span class="muted">(qui est-ce qui montre ? les résultats)</span></p>
    <p class="ok">La <b>liste</b> des candidats <b>est</b> affichée. <span class="muted">(c'est la liste qui est affichée)</span></p>
    <p class="ok">Ainsi <b>se terminent</b> les <b>débats</b>.</p>
    <p class="ko">C'est moi qui a rédigé ce rapport.</p>
  </div>
  <div class="tip"><b>Astuce :</b> mettez entre parenthèses tout ce qui sépare le sujet du verbe, puis relisez : « Les résultats (de l'étude) montrent ».</div>`,
  quiz:[
    ["Les résultats de cette enquête ___ inquiétants.", ["sont","est"], 0, "Le sujet est « les résultats » → sont."],
    ["La liste des candidats admis ___ affichée.", ["est","sont"], 0, "C'est la liste qui est affichée → est."],
    ["C'est moi qui ___ rédigé ce rapport.", ["ai","a"], 0, "« qui » remplace « moi » → j'ai, donc ai."],
    ["Où ___ les documents que je cherche ?", ["sont","est"], 0, "Sujet inversé : « les documents sont »."],
    ["Le directeur et son adjoint ___ absents.", ["sont","est"], 0, "Deux sujets → pluriel."],
    ["C'est nous qui ___ raison.", ["avons","ont"], 0, "« qui » remplace « nous » → avons."],
    ["Les conseils que me ___ mes professeurs m'ont aidé.", ["donnent","donne"], 0, "Sujet inversé : « mes professeurs donnent »."],
    ["Dans ce rapport ___ plusieurs erreurs.", ["figurent","figure"], 0, "Sujet inversé : « plusieurs erreurs figurent »."],
    ["Chacun des participants ___ son avis.", ["donne","donnent"], 0, "Le sujet est « chacun », singulier."],
    ["Toi et moi ___ du même avis.", ["sommes","sont"], 0, "Toi et moi = nous → sommes."],
    ["S", "Les membres du jury ___ délibéré. (avoir, présent)", "ont", "Le sujet est « les membres » → ont."],
    ["S", "C'est vous qui ___ la parole. (prendre, présent)", "prenez", "« qui » remplace « vous » → prenez."],
    ["S", "Les difficultés que ___ les étudiants sont nombreuses. (rencontrer, présent)", "rencontrent", "Sujet inversé : « les étudiants rencontrent »."],
    ["S", "Le nombre de candidats ___ chaque année. (augmenter, présent)", "augmente", "Le sujet est « le nombre », singulier."],
    ["S", "Ma sœur et moi ___ en master. (être, présent)", "sommes", "Ma sœur et moi = nous → sommes."],
    ["S", "Ainsi ___ les débats. (se terminer, présent)", "se terminent", "Sujet inversé : « les débats se terminent »."],
    ["S", "Les étudiants qui ___ en retard doivent signer. (arriver, présent)", "arrivent", "« qui » remplace « les étudiants » → arrivent."],
    ["C", "Les résultats de l'étude montre une baisse.", "Les résultats de l'étude montrent une baisse.", "Le sujet est « les résultats », pluriel."],
    ["C", "C'est moi qui a raison.", "C'est moi qui ai raison.", "« qui » remplace « moi » → j'ai, donc ai."],
    ["C", "Que pense les étudiants de cette réforme ?", "Que pensent les étudiants de cette réforme ?", "Sujet inversé : « les étudiants pensent »."]
  ]},
r8:{
  regle:`<p><i>Tout</i> s'accorde quand il accompagne un nom ou le remplace. Il reste <b>invariable</b> quand il signifie « tout à fait, très ».</p>
  <div class="rulebox"><dl class="pair">
    <dt>déterminant</dt><dd>accord avec le nom : <i>tout le groupe, toute la classe, <mark>tous</mark> les étudiants, <mark>toutes</mark> les copies</i></dd>
    <dt>pronom</dt><dd><i>Ils sont venus, <mark>tous</mark> étaient prêts.</i></dd>
    <dt>adverbe</dt><dd>= tout à fait, très → invariable : <i>il est <mark>tout</mark> fier, elle est <mark>tout</mark> émue</i></dd>
    <dt>exception</dt><dd>devant un adjectif féminin qui commence par une consonne ou un h aspiré : <i>elle est <mark>toute</mark> contente, elles sont <mark>toutes</mark> honteuses</i></dd>
  </dl></div>`,
  expl:`<h3>La méthode</h3>
  <ul>
    <li><b>Tout est devant un nom ou un déterminant ?</b> Accordez : tous les jours, toute la page.</li>
    <li><b>Tout est devant un adjectif ?</b> Remplacez par « tout à fait ». Il reste invariable, sauf devant un adjectif féminin commençant par une consonne.</li>
  </ul>
  <div class="ex">
    <p class="ko">Tout les étudiants ont réussi.</p>
    <p class="ok"><b>Tous</b> les étudiants ont réussi.</p>
    <p class="ok">Elle est <b>tout</b> étonnée. <span class="muted">(voyelle → invariable)</span></p>
    <p class="ok">Elle est <b>toute</b> surprise. <span class="muted">(consonne → accord pour l'oreille)</span></p>
  </div>
  <div class="tip"><b>Expressions figées :</b> <i>tout le monde, à tout prix, en tout cas, tout à fait, tous les jours, toutes les semaines</i>.</div>`,
  quiz:[
    ["___ les étudiants sont présents.", ["Tous","Tout"], 0, "Devant « les étudiants », masculin pluriel → tous."],
    ["J'ai lu ___ la bibliographie.", ["toute","tout"], 0, "Devant « la bibliographie », féminin → toute."],
    ["Il est ___ fier de son mémoire.", ["tout","tous"], 0, "= tout à fait fier → adverbe invariable."],
    ["Elle est ___ contente de son stage.", ["toute","tout"], 0, "Adjectif féminin qui commence par une consonne → toute."],
    ["Elle est ___ émue.", ["tout","toute"], 0, "Adjectif qui commence par une voyelle → tout, invariable."],
    ["___ copie doit être rendue avant midi.", ["Toute","Tout"], 0, "= chaque copie → toute, accordé avec « copie »."],
    ["Les candidats sont venus, ___ étaient prêts.", ["tous","tout"], 0, "Pronom qui remplace « les candidats » → tous."],
    ["En ___ cas, il faut argumenter.", ["tout","tous"], 0, "Expression figée : en tout cas."],
    ["Il travaille ___ les jours.", ["tous","tout"], 0, "Devant « les jours » → tous."],
    ["Ces règles sont ___ simples.", ["toutes","tout"], 0, "Adjectif féminin qui commence par une consonne → toutes."],
    ["S", "___ le monde peut progresser.", "tout", "Expression figée : tout le monde."],
    ["S", "J'ai relu ___ mes notes.", "toutes", "Devant « mes notes », féminin pluriel → toutes."],
    ["S", "Elle est ___ heureuse de sa réussite.", "tout", "« heureuse » commence par un h muet : tout reste invariable."],
    ["S", "___ les semaines, il y a un exercice.", "toutes", "Devant « les semaines », féminin pluriel → toutes."],
    ["S", "Il faut réussir à ___ prix.", "tout", "Expression figée : à tout prix."],
    ["S", "___ ces livres sont à la bibliothèque.", "tous", "Devant « ces livres », masculin pluriel → tous."],
    ["S", "La classe ___ entière a participé.", "tout", "= tout à fait entière, devant une voyelle → tout."],
    ["C", "Tout les étudiants ont réussi.", "Tous les étudiants ont réussi.", "Devant « les étudiants » → tous."],
    ["C", "Elle a lu tout la page.", "Elle a lu toute la page.", "Devant « la page », féminin → toute."],
    ["C", "Elles sont tout contentes.", "Elles sont toutes contentes.", "Adjectif féminin qui commence par une consonne → toutes."]
  ]},
r9:{
  regle:`<p><i>Même</i> s'accorde quand il est <b>adjectif</b>. Il reste <b>invariable</b> quand il est <b>adverbe</b>.</p>
  <div class="rulebox"><dl class="pair">
    <dt>adjectif</dt><dd>= identique, ou après un pronom → accord : <i>les <mark>mêmes</mark> erreurs, eux-<mark>mêmes</mark>, nous-<mark>mêmes</mark></i></dd>
    <dt>adverbe</dt><dd>= aussi, y compris, jusqu'à → invariable : <i><mark>même</mark> les meilleurs se trompent</i></dd>
    <dt>vous-même</dt><dd>singulier quand on vouvoie une seule personne ; <i>vous-mêmes</i> pour plusieurs</dd>
  </dl></div>`,
  expl:`<p>Le test : <b>remplacez par « aussi » ou « y compris »</b>. Si la phrase garde son sens, <i>même</i> est adverbe et ne prend pas de s.</p>
  <div class="ex">
    <p class="ok">Ils font les <b>mêmes</b> choix. <span class="muted">(identiques)</span></p>
    <p class="ok"><b>Même</b> les experts hésitent. <span class="muted">(y compris les experts)</span></p>
    <p class="ko">Les étudiants l'ont organisé eux-même.</p>
    <p class="ok">Les étudiants l'ont organisé eux-<b>mêmes</b>.</p>
  </div>
  <div class="tip"><b>À retenir :</b> après un pronom pluriel (<i>nous, vous, eux, elles</i>), <i>mêmes</i> prend un s et un trait d'union.</div>`,
  quiz:[
    ["Ils font toujours les ___ erreurs.", ["mêmes","même"], 0, "= erreurs identiques → adjectif, accord."],
    ["___ les meilleurs étudiants se trompent.", ["Même","Mêmes"], 0, "= y compris les meilleurs → adverbe, invariable."],
    ["Ils ont rédigé le rapport eux-___.", ["mêmes","même"], 0, "Après « eux » → mêmes."],
    ["Nous avons les ___ objectifs.", ["mêmes","même"], 0, "= objectifs identiques → mêmes."],
    ["Elle l'a vérifié elle-___.", ["même","mêmes"], 0, "Après « elle », singulier → même."],
    ["Les enseignants, ___ les plus exigeants, ont apprécié.", ["même","mêmes"], 0, "= y compris les plus exigeants → invariable."],
    ["Madame, vous l'avez dit vous-___.", ["même","mêmes"], 0, "Vouvoiement d'une seule personne → même."],
    ["Ce sont les ___ questions que l'an dernier.", ["mêmes","même"], 0, "= questions identiques → mêmes."],
    ["Il travaille ___ le dimanche.", ["même","mêmes"], 0, "= aussi le dimanche → invariable."],
    ["Mes collègues et moi, nous-___, avons proposé ce projet.", ["mêmes","même"], 0, "Après « nous » → mêmes."],
    ["S", "Ils ont tous les ___ notes.", "mêmes", "= notes identiques → mêmes."],
    ["S", "___ les experts ne sont pas d'accord.", "même", "= y compris les experts → même."],
    ["S", "Elles l'ont reconnu elles-___.", "mêmes", "Après « elles » → mêmes."],
    ["S", "Il l'a écrit lui-___.", "même", "Après « lui », singulier → même."],
    ["S", "Nous utilisons les ___ méthodes.", "mêmes", "= méthodes identiques → mêmes."],
    ["S", "Il révise ___ pendant les vacances.", "même", "= aussi pendant les vacances → même."],
    ["S", "Les étudiants eux-___ ont demandé plus d'exercices.", "mêmes", "Après « eux » → mêmes."],
    ["C", "Ils ont fait les même choix.", "Ils ont fait les mêmes choix.", "= choix identiques → mêmes."],
    ["C", "Les étudiants l'ont organisé eux-même.", "Les étudiants l'ont organisé eux-mêmes.", "Après « eux » → mêmes."],
    ["C", "Mêmes les experts hésitent.", "Même les experts hésitent.", "= y compris les experts → invariable."]
  ]}
});
