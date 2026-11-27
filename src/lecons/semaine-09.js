// Semaine 9 : connecteurs logiques · phrase complexe · interrogation
const P = {strict:true};
addLessons({
r25:{
  regle:`<p>Un connecteur indique au lecteur le <b>lien logique</b> entre deux idées. Un mauvais connecteur rend l'argument incohérent.</p>
  <div class="rulebox"><dl class="pair">
    <dt>addition</dt><dd><i>de plus, en outre, par ailleurs</i></dd>
    <dt>opposition</dt><dd><i>mais, cependant, toutefois, néanmoins, en revanche ; certes… mais</i></dd>
    <dt>cause</dt><dd><i>car, parce que, puisque, en effet</i> → on justifie</dd>
    <dt>conséquence</dt><dd><i>donc, ainsi, par conséquent, c'est pourquoi</i> → on tire une conclusion</dd>
    <dt>illustration</dt><dd><i>par exemple, notamment, comme</i></dd>
    <dt>conclusion</dt><dd><i>en conclusion, en somme, en définitive</i></dd>
  </dl></div>`,
  expl:`<p>La confusion la plus fréquente : <b>cause</b> et <b>conséquence</b>. « En effet » <b>justifie</b> ce qui précède ; « donc » en <b>tire la conséquence</b>.</p>
  <div class="ex">
    <p class="ok">Je suis favorable au télétravail. <b>En effet</b>, il réduit les trajets. <span class="muted">(justification)</span></p>
    <p class="ok">Il a beaucoup travaillé ; <b>par conséquent</b>, il a réussi. <span class="muted">(conséquence)</span></p>
    <p class="ko">Il a échoué. En effet, il doit repasser l'examen.</p>
    <p class="ko">Par contre, cette solution présente des limites. <span class="muted">(familier)</span></p>
    <p class="ok"><b>En revanche</b>, cette solution présente des limites.</p>
  </div>
  <div class="tip"><b>Pour vos rédactions :</b> un connecteur par phrase suffit. « Certes… mais » est idéal pour nuancer un avis.</div>`,
  quiz:[
    ["Il a beaucoup travaillé ; ___, il a réussi.", ["par conséquent","en effet"], 0, "La réussite est la conséquence du travail."],
    ["Je suis favorable au télétravail. ___, il réduit les trajets.", ["En effet","Cependant"], 0, "On justifie l'avis → cause."],
    ["Ce projet est utile ; ___, il coûte cher.", ["toutefois","ainsi"], 0, "On oppose deux idées → opposition."],
    ["Les réseaux sociaux informent. ___, ils diffusent aussi de fausses nouvelles.", ["En revanche","Par exemple"], 0, "On oppose deux idées."],
    ["Plusieurs pays, ___ la Finlande, ont réformé l'école.", ["notamment","donc"], 0, "On donne un exemple."],
    ["___, ce choix est discutable, mais il reste cohérent.", ["Certes","Ainsi"], 0, "« Certes… mais » : on concède puis on nuance."],
    ["Il pleut, ___ le match est annulé.", ["donc","car"], 0, "L'annulation est la conséquence de la pluie."],
    ["Le match est annulé ___ il pleut.", ["car","donc"], 0, "La pluie est la cause de l'annulation."],
    ["Quel connecteur convient à l'écrit universitaire ?", ["en revanche","par contre"], 0, "« par contre » est jugé familier à l'écrit."],
    ["Le coût est élevé ; ___, les délais sont longs.", ["de plus","néanmoins"], 0, "On ajoute un second inconvénient → addition."],
    ["S", "L'uniforme me semble utile ___ il efface les différences sociales. (cause)", ["car","parce qu'","puisqu'"], "On justifie l'avis → cause."],
    ["S", "Le télétravail a des avantages. ___, il peut isoler les salariés. (opposition)", ["cependant","toutefois","néanmoins","pourtant","en revanche"], "On oppose deux idées."],
    ["S", "Il n'a pas révisé ; ___, il a échoué. (conséquence)", ["donc","par conséquent","ainsi","de ce fait","en conséquence"], "On tire une conséquence."],
    ["S", "Certains sports, ___ le rugby, demandent de l'endurance. (illustration)", ["notamment","comme","par exemple","tel que"], "On donne un exemple."],
    ["S", "Ce dispositif est efficace. ___, il est peu coûteux. (addition)", ["de plus","en outre","par ailleurs"], "On ajoute un argument."],
    ["S", "___, ces mesures semblent nécessaires. (conclusion)", ["en conclusion","pour conclure","en somme","en définitive","en résumé","finalement"], "On conclut le raisonnement."],
    ["S", "Les étudiants sont inquiets ___ les examens approchent. (cause)", ["car","parce que","puisque","étant donné que"], "On explique la cause de l'inquiétude."],
    ["C", "Il pleut, car nous restons à la maison.", ["Il pleut, donc nous restons à la maison.","Il pleut ; par conséquent, nous restons à la maison.","Il pleut, c'est pourquoi nous restons à la maison.","Il pleut, alors nous restons à la maison."], "Rester à la maison est la conséquence de la pluie."],
    ["C", "Par contre, cette solution présente des limites.", ["En revanche, cette solution présente des limites.","Cependant, cette solution présente des limites.","Toutefois, cette solution présente des limites.","Néanmoins, cette solution présente des limites."], "« par contre » est familier : préférez « en revanche »."],
    ["C", "Il a échoué. En effet, il doit repasser l'examen.", ["Il a échoué. Par conséquent, il doit repasser l'examen.","Il a échoué. Donc, il doit repasser l'examen.","Il a échoué. C'est pourquoi il doit repasser l'examen.","Il a échoué, donc il doit repasser l'examen.","Il a échoué. Il doit donc repasser l'examen."], "Repasser l'examen est une conséquence, pas une cause."]
  ]},
r26:{
  regle:`<p>Une <b>proposition</b> s'organise autour d'un verbe conjugué. Une phrase complexe en contient plusieurs, reliées de trois façons.</p>
  <div class="rulebox"><dl class="pair">
    <dt>juxtaposées</dt><dd>reliées par une ponctuation : <i>Il est malade<mark>,</mark> il reste chez lui.</i></dd>
    <dt>coordonnées</dt><dd>reliées par <i>mais, ou, et, donc, or, ni, car</i> : <i>Il est malade, <mark>donc</mark> il reste chez lui.</i></dd>
    <dt>subordonnées</dt><dd>dépendent d'une principale : relative (<i>qui, que, dont, où</i>), conjonctive (<i>que, parce que, bien que, quand…</i>)</dd>
    <dt>attention</dt><dd>une subordonnée <b>ne peut pas être seule</b> : « Parce qu'il est malade. » n'est pas une phrase</dd>
  </dl></div>`,
  expl:`<p>Deux défauts fréquents à l'écrit : la <b>phrase incomplète</b> (une subordonnée isolée par un point) et la <b>phrase trop longue</b> où le lecteur se perd.</p>
  <div class="ex">
    <p class="ko">Beaucoup d'étudiants travaillent. Parce que les frais sont élevés.</p>
    <p class="ok">Beaucoup d'étudiants travaillent <b>parce que</b> les frais sont élevés.</p>
    <p class="ko">Le stage, que j'ai fait dans une entreprise que mon oncle dirige et qui fabrique des pièces que l'on exporte, m'a plu.</p>
    <p class="ok">Le stage que j'ai fait l'an dernier m'a plu. L'entreprise, dirigée par mon oncle, exporte ses pièces.</p>
  </div>
  <div class="tip"><b>Règle d'or :</b> une idée par phrase, deux ou trois propositions au maximum. Comptez les verbes conjugués.</div>`,
  quiz:[
    ["Combien de propositions dans « Je pense que tu as raison » ?", ["2","1","3"], 0, "Deux verbes conjugués : pense, as."],
    ["« Bien qu'il soit tard » est :", ["une subordonnée seule","une phrase complète"], 0, "Il manque la proposition principale."],
    ["Quelle phrase est complète ?", ["Beaucoup renoncent aux études parce que les frais sont trop élevés.","Parce que les frais sont trop élevés."], 0, "La subordonnée doit dépendre d'une principale."],
    ["« L'étudiant qui parle est mon voisin. » La subordonnée est :", ["relative","conjonctive"], 0, "Introduite par le pronom relatif « qui »."],
    ["« Je crois qu'il viendra. » La subordonnée est :", ["conjonctive","relative"], 0, "Introduite par la conjonction « que », complément de « crois »."],
    ["« Il est malade, il reste chez lui. » Les propositions sont :", ["juxtaposées","coordonnées","subordonnées"], 0, "Reliées par une simple virgule."],
    ["« Il est malade, donc il reste chez lui. » Les propositions sont :", ["coordonnées","juxtaposées","subordonnées"], 0, "Reliées par « donc », conjonction de coordination."],
    ["« Il reste chez lui parce qu'il est malade. » Les propositions sont :", ["subordonnées","juxtaposées","coordonnées"], 0, "« parce que » introduit une subordonnée."],
    ["Quelle version est la mieux construite ?", ["Le stage que j'ai fait l'an dernier m'a plu. L'entreprise, dirigée par mon oncle, exporte ses pièces.","Le stage, que j'ai fait l'an dernier dans une entreprise que mon oncle dirige et qui exporte des pièces que l'on fabrique, m'a plu."], 0, "Deux phrases courtes valent mieux qu'une phrase où le lecteur se perd."],
    ["Combien de verbes conjugués dans « Quand il arrivera, nous commencerons la réunion qui doit durer une heure » ?", ["3","2","4"], 0, "arrivera, commencerons, doit (durer est à l'infinitif)."],
    ["S", "Je pense ___ cette réforme est nécessaire.", "que", "Conjonction qui introduit la subordonnée complément de « pense »."],
    ["S", "Il a réussi ___ il a beaucoup travaillé. (cause)", ["parce qu'","car","puisqu'"], "On introduit la cause."],
    ["S", "Le professeur ___ enseigne la sociologie est absent.", "qui", "Pronom relatif sujet de « enseigne »."],
    ["S", "Le livre ___ tu m'as prêté est passionnant.", "que", "Pronom relatif COD de « as prêté »."],
    ["S", "Nous partirons ___ le cours sera fini. (temps)", ["quand","lorsque","dès que","une fois que","aussitôt que"], "On introduit une subordonnée de temps."],
    ["S", "___ il soit fatigué, il continue. (concession)", ["bien qu'","quoiqu'"], "Bien que / quoique + subjonctif."],
    ["S", "Je me demande ___ viendra demain. (personne)", "qui", "Interrogative indirecte sur une personne."],
    ["C", "Parce que les frais sont élevés. Beaucoup d'étudiants travaillent.", ["Parce que les frais sont élevés, beaucoup d'étudiants travaillent.","Beaucoup d'étudiants travaillent parce que les frais sont élevés."], "La subordonnée ne peut pas rester seule : rattachez-la à la principale.", P],
    ["C", "Bien qu'il soit tard. Nous continuons.", ["Bien qu'il soit tard, nous continuons.","Nous continuons bien qu'il soit tard."], "La subordonnée ne peut pas rester seule.", P],
    ["C", "L'étudiant qui a gagné le concours. Il est en master.", ["L'étudiant qui a gagné le concours est en master."], "La relative complète le sujet : la phrase doit avoir son verbe principal.", P]
  ]},
r27:{
  regle:`<p>L'interrogation <b>directe</b> pose la question et finit par un point d'interrogation. L'interrogation <b>indirecte</b> rapporte la question, sans point d'interrogation.</p>
  <div class="rulebox"><dl class="pair">
    <dt>directe</dt><dd>registre soutenu : <b>inversion</b> du sujet : <i>Quand <mark>partez-vous</mark> ? Le ministre <mark>a-t-il</mark> répondu ?</i></dd>
    <dt>-t-</dt><dd>entre deux voyelles : <i>a-t-il, viendra-t-elle, parle-t-on</i></dd>
    <dt>indirecte</dt><dd>après <i>se demander, savoir, dire</i> : pas d'inversion, pas de <i>est-ce que</i>, pas de « ? » : <i>Je me demande <mark>s'il</mark> viendra.</i></dd>
    <dt>ce qui / ce que</dt><dd>remplacent <i>qu'est-ce qui / qu'est-ce que</i> : <i>Dites-moi <mark>ce que</mark> vous pensez.</i></dd>
  </dl></div>`,
  expl:`<p>À l'écrit, évitez l'interrogation par l'intonation (<i>Tu viens quand ?</i>), qui est familière. Préférez l'inversion ou, au minimum, <i>est-ce que</i>.</p>
  <div class="ex">
    <p class="ko">Pourquoi tu as choisi ce master ?</p>
    <p class="ok">Pourquoi <b>as-tu</b> choisi ce master ?</p>
    <p class="ko">Je me demande est-ce qu'il a raison.</p>
    <p class="ok">Je me demande <b>s'il</b> a raison.</p>
    <p class="ok">Il veut savoir <b>ce que</b> tu fais.</p>
  </div>
  <div class="tip"><b>Avec un sujet nom :</b> on garde le nom et on ajoute le pronom : <i>Pourquoi le gouvernement a-t-il choisi cette réforme ?</i></div>`,
  quiz:[
    ["Quelle question est en registre soutenu ?", ["Quand viens-tu ?","Tu viens quand ?"], 0, "Inversion du sujet → registre soutenu."],
    ["Quelle phrase est correcte ?", ["Je me demande s'il viendra.","Je me demande est-ce qu'il viendra."], 0, "Pas de « est-ce que » dans l'interrogation indirecte."],
    ["Quelle phrase est correcte ?", ["Il veut savoir ce que tu penses.","Il veut savoir qu'est-ce que tu penses."], 0, "Dans l'indirecte, « qu'est-ce que » devient « ce que »."],
    ["Quelle question est correcte ?", ["A-t-il terminé ?","A-il terminé ?"], 0, "« -t- » entre deux voyelles."],
    ["Quelle phrase est correcte ?", ["Je ne sais pas où il habite.","Je ne sais pas où habite-t-il ?"], 0, "Pas d'inversion ni de « ? » dans l'indirecte."],
    ["Quelle question est correcte ?", ["Pourquoi le gouvernement a-t-il choisi cette réforme ?","Pourquoi le gouvernement a choisi-t-il cette réforme ?"], 0, "Le pronom se place après l'auxiliaire."],
    ["Quelle phrase est correcte ?", ["Dites-moi ce qui vous intéresse.","Dites-moi qu'est-ce qui vous intéresse."], 0, "« qu'est-ce qui » devient « ce qui »."],
    ["Quelle phrase est correcte ?", ["Je me demande pourquoi il est parti.","Je me demande pourquoi est-il parti ?"], 0, "Indirecte : ordre normal, pas de « ? »."],
    ["Quelle question est correcte ?", ["Viendra-t-elle demain ?","Viendra-elle demain ?"], 0, "« -t- » entre deux voyelles."],
    ["Quelle phrase est correcte ?", ["Il m'a demandé si j'étais prêt.","Il m'a demandé si j'étais prêt ?"], 0, "L'interrogation indirecte finit par un point."],
    ["S", "___ pensez-vous de cette mesure ?", "que", "Interrogation directe sur une chose : que pensez-vous ?"],
    ["S", "Je me demande ___ le cours est maintenu.", "si", "Interrogation indirecte totale (réponse oui ou non) → si."],
    ["S", "Dites-moi ___ vous intéresse.", "ce qui", "« qu'est-ce qui » devient « ce qui » dans l'indirecte."],
    ["S", "Je voudrais savoir ___ vous comptez faire.", "ce que", "« qu'est-ce que » devient « ce que » dans l'indirecte."],
    ["S", "Parle-___-il anglais ?", "t", "« -t- » entre deux voyelles."],
    ["S", "___-vous déjà lu ce livre ? (avoir)", "avez", "Inversion : avez-vous lu ?"],
    ["S", "Il veut savoir ___ commence le cours. (moment)", ["quand","à quelle heure"], "Interrogation indirecte sur le moment."],
    ["C", "Je me demande est-ce qu'il a raison.", "Je me demande s'il a raison.", "Pas de « est-ce que » dans l'interrogation indirecte."],
    ["C", "Il veut savoir qu'est-ce que tu fais.", "Il veut savoir ce que tu fais.", "« qu'est-ce que » devient « ce que »."],
    ["C", "Pourquoi tu as choisi ce master ?", ["Pourquoi as-tu choisi ce master ?","Pourquoi est-ce que tu as choisi ce master ?"], "À l'écrit, utilisez l'inversion du sujet."]
  ]}
});
