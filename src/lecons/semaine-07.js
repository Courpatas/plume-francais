// Semaine 7 : négation · quoique / quoi que · quand / quant / qu'en
addLessons({
r19:{
  regle:`<p>À l'écrit, la négation a <b>toujours deux éléments</b> : <i>ne</i> + <i>pas, plus, jamais, rien, personne, aucun, guère</i>.</p>
  <div class="rulebox"><dl class="pair">
    <dt>ne … pas</dt><dd><i>Je <mark>ne</mark> sais <mark>pas</mark>.</i> Devant une voyelle : <i>il <mark>n'</mark>a <mark>jamais</mark> menti</i></dd>
    <dt>on n'</dt><dd>piège de la liaison : on entend « on a », mais on écrit <mark>on n'a pas</mark>. Test : remplacez <i>on</i> par <i>il</i> → <i>il n'a pas</i></dd>
    <dt>sujet</dt><dd><i>Personne <mark>n'</mark>est venu. Rien <mark>ne</mark> prouve…</i></dd>
    <dt>ne explétif</dt><dd>sans valeur négative, registre soutenu : <i>avant qu'il <mark>ne</mark> parte, plus difficile qu'on <mark>ne</mark> le pense</i></dd>
  </dl></div>`,
  expl:`<p>À l'oral, on supprime souvent le <i>ne</i>. À l'écrit universitaire, c'est une faute de registre immédiatement sanctionnée.</p>
  <div class="ex">
    <p class="ko">J'ai pas compris la consigne.</p>
    <p class="ok">Je <b>n'</b>ai <b>pas</b> compris la consigne.</p>
    <p class="ko">On a jamais vu cela.</p>
    <p class="ok">On <b>n'</b>a <b>jamais</b> vu cela. <span class="muted">(il n'a jamais vu)</span></p>
    <p class="ok">Partez avant qu'il <b>ne</b> pleuve. <span class="muted">(ne explétif : il ne s'agit pas d'une négation)</span></p>
  </div>
  <div class="tip"><b>Astuce :</b> quand vous écrivez <i>pas, plus, jamais, rien</i>, cherchez aussitôt le <i>ne</i> devant le verbe.</div>`,
  quiz:[
    ["Quelle phrase est correcte à l'écrit ?", ["On n'a pas le temps.","On a pas le temps."], 0, "« Il n'a pas le temps » → on n'a pas."],
    ["Il ___ a jamais menti.", ["n'","ne"], 0, "Devant une voyelle, ne devient n'."],
    ["Quelle phrase est correcte ?", ["Personne n'est venu.","Personne est venu."], 0, "« Personne » sujet appelle « ne »."],
    ["Quelle phrase est correcte ?", ["On n'en a plus besoin.","On en a plus besoin."], 0, "« Il n'en a plus besoin » → on n'en a plus."],
    ["Partez avant qu'il ___ pleuve.", ["ne","n'"], 0, "Ne explétif après « avant que »."],
    ["Il est plus intelligent qu'on ___ le pense.", ["ne","n'"], 0, "Ne explétif après une comparaison."],
    ["Rien ___ prouve cette hypothèse.", ["ne","n'"], 0, "« Rien » sujet appelle « ne »."],
    ["Quelle phrase est correcte ?", ["Il n'y a aucun doute.","Il y a aucun doute."], 0, "« aucun » appelle « ne »."],
    ["Je crains qu'il ___ échoue.", ["n'","ne"], 0, "Ne explétif, élidé devant une voyelle."],
    ["Quelle phrase est correcte ?", ["On n'est jamais trop prudent.","On est jamais trop prudent."], 0, "« Il n'est jamais » → on n'est jamais."],
    ["S", "On ___ rien compris. (avoir)", "n'a", "« Il n'a rien compris » → on n'a."],
    ["S", "Je ___ vu personne. (avoir)", "n'ai", "Négation complète : je n'ai vu personne."],
    ["S", "Il ___ jamais en retard. (être)", "n'est", "Négation complète : il n'est jamais."],
    ["S", "On ___ plus le temps. (avoir)", "n'a", "« Il n'a plus le temps » → on n'a."],
    ["S", "Ce projet ___ aucun intérêt. (présenter)", "ne présente", "« aucun » appelle « ne »."],
    ["S", "Nous ___ guère d'informations. (avoir)", "n'avons", "Négation complète : nous n'avons guère."],
    ["S", "On ___ jamais assez prudent. (être)", "n'est", "« Il n'est jamais » → on n'est."],
    ["C", "J'ai pas compris la consigne.", "Je n'ai pas compris la consigne.", "À l'écrit, la négation a deux éléments."],
    ["C", "On a jamais vu cela.", "On n'a jamais vu cela.", "« Il n'a jamais vu » → on n'a."],
    ["C", "Personne a répondu à la question.", "Personne n'a répondu à la question.", "« Personne » sujet appelle « ne »."]
  ]},
r20:{
  regle:`<p><i>Quoique</i> et <i>quoi que</i> se prononcent pareil et sont tous deux suivis du <b>subjonctif</b>. Leur sens est différent.</p>
  <div class="rulebox"><dl class="pair">
    <dt>quoique</dt><dd>en un mot = <mark>bien que</mark> : <i>Quoiqu'il soit tard, il travaille.</i></dd>
    <dt>quoi que</dt><dd>en deux mots = <mark>quelle que soit la chose que</mark> : <i>Quoi que tu dises, je maintiens mon avis.</i></dd>
  </dl></div>`,
  expl:`<p>Le test : <b>remplacez par « bien que »</b>. Si la phrase garde son sens, écrivez <i>quoique</i> en un mot. Sinon, écrivez <i>quoi que</i>.</p>
  <div class="ex">
    <p class="ok"><b>Quoiqu'</b>elle soit jeune, elle dirige l'équipe. <span class="muted">(bien qu'elle soit jeune)</span></p>
    <p class="ok"><b>Quoi que</b> vous fassiez, faites-le sérieusement. <span class="muted">(quelle que soit la chose que vous fassiez)</span></p>
    <p class="ko">Quoique tu dises, je ne changerai pas d'avis.</p>
  </div>
  <div class="tip"><b>Élision :</b> devant <i>il, elle, on</i>, on écrit <i>quoiqu'</i> ou <i>quoi qu'</i>.</div>`,
  quiz:[
    ["___ il soit tard, il travaille encore.", ["Quoiqu'","Quoi qu'"], 0, "= bien qu'il soit tard → quoiqu'."],
    ["___ tu fasses, fais-le bien.", ["Quoi que","Quoique"], 0, "= quelle que soit la chose que tu fasses → quoi que."],
    ["___ elle en pense, la décision est prise.", ["Quoi qu'","Quoiqu'"], 0, "= quelle que soit la chose qu'elle en pense → quoi qu'."],
    ["Il est venu, ___ malade.", ["quoique","quoi que"], 0, "= bien que malade → quoique."],
    ["___ il arrive, restez calmes.", ["Quoi qu'","Quoiqu'"], 0, "= quelle que soit la chose qui arrive → quoi qu'."],
    ["___ fatigué, il a terminé son mémoire.", ["Quoique","Quoi que"], 0, "= bien que fatigué → quoique."],
    ["___ vous disiez, je maintiens mon avis.", ["Quoi que","Quoique"], 0, "= quelle que soit la chose que vous disiez → quoi que."],
    ["___ le sujet soit difficile, il a réussi.", ["Quoique","Quoi que"], 0, "= bien que le sujet soit difficile → quoique."],
    ["Il ne répond jamais, ___ on lui demande.", ["quoi qu'","quoiqu'"], 0, "= quelle que soit la chose qu'on lui demande → quoi qu'."],
    ["___ elle ait raison, personne ne l'écoute.", ["Quoiqu'","Quoi qu'"], 0, "= bien qu'elle ait raison → quoiqu'."],
    ["S", "___ tu choisisses, je te soutiendrai.", "quoi que", "= quelle que soit la chose que tu choisisses → quoi que."],
    ["S", "___ il pleuve, nous sortirons.", "quoiqu'", "= bien qu'il pleuve → quoiqu'."],
    ["S", "Il a accepté, ___ à contrecœur.", "quoique", "= bien qu'à contrecœur → quoique."],
    ["S", "___ vous fassiez, faites-le sérieusement.", "quoi que", "= quelle que soit la chose que vous fassiez → quoi que."],
    ["S", "___ elle soit jeune, elle dirige l'équipe.", "quoiqu'", "= bien qu'elle soit jeune → quoiqu'."],
    ["S", "___ il dise, il a tort.", "quoi qu'", "= quelle que soit la chose qu'il dise → quoi qu'."],
    ["S", "Le texte est clair, ___ un peu long.", "quoique", "= bien qu'un peu long → quoique."],
    ["C", "Quoi qu'il soit malade, il travaille.", "Quoiqu'il soit malade, il travaille.", "= bien qu'il soit malade → quoiqu', en un mot."],
    ["C", "Quoique tu dises, je ne changerai pas d'avis.", "Quoi que tu dises, je ne changerai pas d'avis.", "= quelle que soit la chose que tu dises → quoi que."],
    ["C", "Quoique il fasse froid, nous partons.", "Quoiqu'il fasse froid, nous partons.", "Devant « il », on élide : quoiqu'."]
  ]},
r21:{
  regle:`<p>Trois formes qui se prononcent de la même façon, trois sens différents.</p>
  <div class="rulebox"><dl class="pair">
    <dt>quand</dt><dd>= <mark>lorsque</mark>, ou question sur le moment : <i>Quand il pleut… Quand partez-vous ?</i></dd>
    <dt>quant</dt><dd>toujours suivi de <i>à, au, aux</i> = <mark>en ce qui concerne</mark> : <i>Quant à moi…</i></dd>
    <dt>qu'en</dt><dd>= <mark>que + en</mark> : <i>Qu'en pensez-vous ? Il ne parle qu'en anglais.</i></dd>
  </dl></div>`,
  expl:`<p>Les tests : <b>lorsque</b> → quand ; <b>en ce qui concerne</b> → quant à ; on peut décomposer en <b>que … en</b> → qu'en.</p>
  <div class="ex">
    <p class="ko">Quand à moi, je préfère l'oral.</p>
    <p class="ok"><b>Quant à</b> moi, je préfère l'oral. <span class="muted">(en ce qui me concerne)</span></p>
    <p class="ok"><b>Qu'en</b> pensez-vous ? <span class="muted">(que pensez-vous de cela ?)</span></p>
    <p class="ok"><b>Quand</b> il fait beau, nous travaillons dehors. <span class="muted">(lorsqu'il fait beau)</span></p>
  </div>
  <div class="tip"><b>À retenir :</b> « quant » ne s'emploie jamais seul. Si vous ne voyez pas « à, au, aux » juste après, ce n'est pas « quant ».</div>`,
  quiz:[
    ["___ à moi, je suis d'accord.", ["Quant","Quand"], 0, "= en ce qui me concerne → quant à."],
    ["___ pensez-vous ?", ["Qu'en","Quand"], 0, "= que pensez-vous de cela → qu'en."],
    ["___ il pleut, je reste chez moi.", ["Quand","Quant"], 0, "= lorsqu'il pleut → quand."],
    ["___ aux résultats, ils seront publiés lundi.", ["Quant","Quand"], 0, "= en ce qui concerne les résultats → quant aux."],
    ["Il ne travaille ___ équipe.", ["qu'en","quand"], 0, "ne … que + en équipe → qu'en."],
    ["___ commence le semestre ?", ["Quand","Quant"], 0, "Question sur le moment → quand."],
    ["___ au budget, il reste à définir.", ["Quant","Quand"], 0, "= en ce qui concerne le budget → quant au."],
    ["Je ne lis ___ français.", ["qu'en","quand"], 0, "ne … que + en français → qu'en."],
    ["Je t'appellerai ___ j'aurai fini.", ["quand","quant"], 0, "= lorsque j'aurai fini → quand."],
    ["Il dit ___ cas de doute, il faut demander.", ["qu'en","quand"], 0, "que + en cas de doute → qu'en."],
    ["S", "___ à la méthode, elle est discutable.", "quant", "= en ce qui concerne la méthode → quant à."],
    ["S", "___ dit le rapport ?", "qu'en", "= que dit le rapport à ce sujet → qu'en."],
    ["S", "___ j'étais étudiant, je travaillais le soir.", "quand", "= lorsque j'étais étudiant → quand."],
    ["S", "Il ne voyage ___ train.", "qu'en", "ne … que + en train → qu'en."],
    ["S", "___ aux étudiants, ils sont satisfaits.", "quant", "= en ce qui concerne les étudiants → quant aux."],
    ["S", "___ aurez-vous terminé ?", "quand", "Question sur le moment → quand."],
    ["S", "Ce livre est passionnant ; ___ penses-tu ?", "qu'en", "= que penses-tu de ce livre → qu'en."],
    ["C", "Quand à moi, je préfère l'oral.", "Quant à moi, je préfère l'oral.", "= en ce qui me concerne → quant à."],
    ["C", "Quand pensez-vous ?", "Qu'en pensez-vous ?", "On demande l'avis sur quelque chose → qu'en."],
    ["C", "Quant il fait beau, nous travaillons dehors.", "Quand il fait beau, nous travaillons dehors.", "= lorsqu'il fait beau → quand."]
  ]}
});
