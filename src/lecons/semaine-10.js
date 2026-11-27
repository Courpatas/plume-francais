// Semaine 10 : discours rapporté · voix passive · nominalisation
addLessons({
r28:{
  regle:`<p>On peut rapporter des paroles <b>telles quelles</b> (discours direct) ou les <b>intégrer à sa phrase</b> (discours indirect).</p>
  <div class="rulebox"><dl class="pair">
    <dt>direct</dt><dd>deux-points et guillemets : <i>Il a dit : « Je suis prêt. »</i></dd>
    <dt>indirect</dt><dd>subordonnée après le verbe introducteur : <i>Il a dit <mark>qu'il était</mark> prêt.</i></dd>
    <dt>changements</dt><dd>pronoms (je → il), temps (concordance si le verbe est au passé), repères : <mark>demain → le lendemain, hier → la veille, ici → là</mark></dd>
    <dt>question</dt><dd><i>« Es-tu prêt ? »</i> → il m'a demandé <mark>si</mark> j'étais prêt</dd>
    <dt>ordre</dt><dd><i>« Relisez vos copies. »</i> → il nous a dit <mark>de relire</mark> nos copies</dd>
  </dl></div>`,
  expl:`<p>À l'université, on rapporte constamment la pensée des auteurs. Variez les verbes introducteurs : chacun a un sens précis.</p>
  <div class="ex">
    <p class="ok">L'auteur <b>affirme</b> que… <span class="muted">(il est sûr)</span> · <b>souligne</b> que… <span class="muted">(il insiste)</span></p>
    <p class="ok">Il <b>reconnaît</b> que… <span class="muted">(il concède)</span> · <b>conteste</b> que… <span class="muted">(il s'oppose)</span></p>
    <p class="ko">Elle m'a demandé est-ce que j'avais fini.</p>
    <p class="ok">Elle m'a demandé <b>si</b> j'avais fini.</p>
  </div>
  <div class="tip"><b>Évitez</b> de répéter « dire » : préférez <i>expliquer, préciser, rappeler, estimer, observer, suggérer</i>.</div>`,
  quiz:[
    ["Il dit : « Je suis fatigué. » → au discours indirect :", ["Il dit qu'il est fatigué.","Il dit que je suis fatigué."], 0, "Le pronom change : je → il."],
    ["Elle a dit : « Je viendrai demain. » →", ["Elle a dit qu'elle viendrait le lendemain.","Elle a dit qu'elle viendra demain."], 0, "Passé : futur → conditionnel ; demain → le lendemain."],
    ["Il m'a demandé : « Es-tu prêt ? » →", ["Il m'a demandé si j'étais prêt.","Il m'a demandé est-ce que j'étais prêt."], 0, "Question totale → si, sans « est-ce que »."],
    ["Le professeur nous a dit : « Relisez vos copies. » →", ["Le professeur nous a dit de relire nos copies.","Le professeur nous a dit que relisez vos copies."], 0, "L'impératif devient « de » + infinitif."],
    ["Elle a dit : « J'ai réussi hier. » →", ["Elle a dit qu'elle avait réussi la veille.","Elle a dit qu'elle a réussi hier."], 0, "Passé composé → plus-que-parfait ; hier → la veille."],
    ["Quel verbe introducteur exprime une concession ?", ["reconnaître","ordonner","répondre"], 0, "« reconnaître que » : on admet un point."],
    ["Il demande : « Que fais-tu ? » →", ["Il demande ce que je fais.","Il demande qu'est-ce que je fais."], 0, "« que » interrogatif devient « ce que »."],
    ["Ils ont affirmé : « Nous sommes ici depuis ce matin. » →", ["Ils ont affirmé qu'ils étaient là depuis le matin.","Ils ont affirmé qu'ils sont ici depuis ce matin."], 0, "Présent → imparfait ; ici → là ; ce matin → le matin."],
    ["Quel verbe introduit une question ?", ["demander","affirmer","souligner"], 0, "On demande si… ou ce que…"],
    ["Le ministre a déclaré : « La réforme est nécessaire. » →", ["Le ministre a déclaré que la réforme était nécessaire.","Le ministre a déclaré que la réforme sera nécessaire."], 0, "Passé : présent → imparfait."],
    ["S", "Il dit : « Je suis prêt. » → Il dit qu'___ est prêt.", "il", "Le pronom change : je → il."],
    ["S", "Elle a dit : « Je pars. » → Elle a dit qu'elle ___.", "partait", "Passé : présent → imparfait."],
    ["S", "Il m'a demandé : « Viens-tu ? » → Il m'a demandé ___ je venais.", "si", "Question totale → si."],
    ["S", "Elle nous a dit : « Taisez-vous. » → Elle nous a dit ___ nous taire.", "de", "L'impératif devient « de » + infinitif."],
    ["S", "Il a dit : « Je viendrai demain. » → Il a dit qu'il viendrait le ___.", "lendemain", "demain → le lendemain."],
    ["S", "Elle a dit : « Je l'ai vu hier. » → Elle a dit qu'elle l'avait vu la ___.", "veille", "hier → la veille."],
    ["S", "Il demande : « Qu'est-ce qui se passe ? » → Il demande ___ se passe.", "ce qui", "« qu'est-ce qui » devient « ce qui »."],
    ["C", "Elle m'a demandé est-ce que j'avais fini.", "Elle m'a demandé si j'avais fini.", "Question totale au discours indirect → si."],
    ["C", "Le directeur nous a dit que respectez les délais.", "Le directeur nous a dit de respecter les délais.", "L'impératif devient « de » + infinitif."],
    ["C", "Il a expliqué qu'il est arrivé la veille.", "Il a expliqué qu'il était arrivé la veille.", "Passé : passé composé → plus-que-parfait."]
  ]},
r29:{
  regle:`<p>À la voix passive, le <b>COD devient sujet</b> et l'action est présentée du point de vue de celui qui la subit.</p>
  <div class="rulebox"><dl class="pair">
    <dt>forme</dt><dd><mark>être</mark> + participe passé, accordé avec le sujet : <i>la loi <mark>a été votée</mark></i></dd>
    <dt>agent</dt><dd>introduit par <mark>par</mark> (ou <mark>de</mark> avec les verbes de sentiment) : <i>respectée <mark>de</mark> tous</i></dd>
    <dt>temps</dt><dd>c'est <i>être</i> qui porte le temps : <i>est publié</i> (présent), <i>a été publié</i> (passé composé), <i>sera publié</i> (futur)</dd>
    <dt>limite</dt><dd>seuls les verbes qui ont un COD : <i>dormir</i> ou <i>arriver</i> n'ont pas de passif</dd>
  </dl></div>`,
  expl:`<p>Le passif est utile pour mettre en valeur l'objet ou quand l'auteur de l'action est inconnu. Trop de passifs alourdissent un texte.</p>
  <div class="ex">
    <p class="ok">Le ministre <b>a annoncé</b> la réforme. → La réforme <b>a été annoncée</b> par le ministre.</p>
    <p class="ko">La loi a été voté par l'Assemblée.</p>
    <p class="ok">La loi a été <b>votée</b> par l'Assemblée. <span class="muted">(accord avec « la loi »)</span></p>
    <p class="ko">Les mesures sont été prises.</p>
  </div>
  <div class="tip"><b>Au passé composé passif,</b> l'auxiliaire est toujours <i>avoir été</i> : a été, ont été.</div>`,
  quiz:[
    ["« Le jury évalue les mémoires. » au passif :", ["Les mémoires sont évalués par le jury.","Les mémoires évaluent le jury."], 0, "Le COD « les mémoires » devient sujet."],
    ["« Le ministre a annoncé la réforme. » au passif :", ["La réforme a été annoncée par le ministre.","La réforme est annoncée par le ministre."], 0, "Passé composé actif → passé composé passif : a été + participe."],
    ["« On publiera les résultats lundi. » au passif :", ["Les résultats seront publiés lundi.","Les résultats sont publiés lundi."], 0, "Futur actif → futur passif : seront."],
    ["La loi a été ___ par le Parlement.", ["votée","voté"], 0, "Accord avec le sujet « la loi »."],
    ["Les candidats sont ___ par un jury.", ["interrogés","interrogé"], 0, "Accord avec le sujet « les candidats »."],
    ["Il est aimé ___ ses étudiants.", ["de","à"], 0, "Verbe de sentiment : complément d'agent avec « de »."],
    ["Quel verbe ne peut pas être mis au passif ?", ["dormir","écrire","construire"], 0, "« dormir » n'a pas de COD."],
    ["« Les étudiants rédigeaient les synthèses. » au passif :", ["Les synthèses étaient rédigées par les étudiants.","Les synthèses ont été rédigées par les étudiants."], 0, "Imparfait actif → imparfait passif : étaient."],
    ["Dans « Le rapport a été rédigé par l'équipe », le sujet est :", ["le rapport","l'équipe"], 0, "Au passif, le sujet subit l'action."],
    ["La réunion ___ reportée à demain.", ["a été","a"], 0, "Passé composé passif : a été + participe."],
    ["S", "Les copies ___ corrigées par le professeur. (être, présent)", "sont", "Présent passif : sont + participe."],
    ["S", "Ce roman a été ___ en 1857. (publier)", "publié", "Accord avec « ce roman », masculin singulier."],
    ["S", "Les décisions seront ___ demain. (prendre)", "prises", "Accord avec « les décisions », féminin pluriel."],
    ["S", "La salle est ___ par les étudiants. (occuper)", "occupée", "Accord avec « la salle »."],
    ["S", "Les résultats ont été ___ hier. (afficher)", "affichés", "Accord avec « les résultats »."],
    ["S", "Cette chercheuse est respectée ___ tous.", ["de","par"], "Verbe de sentiment : « de » est plus soutenu, « par » est admis."],
    ["S", "L'enquête a été menée ___ une équipe de sociologues.", "par", "Le complément d'agent est introduit par « par »."],
    ["C", "La loi a été voté par l'Assemblée.", "La loi a été votée par l'Assemblée.", "Accord avec le sujet « la loi »."],
    ["C", "Les étudiants ont été informé de la date.", "Les étudiants ont été informés de la date.", "Accord avec le sujet « les étudiants »."],
    ["C", "Les mesures sont été prises hier.", "Les mesures ont été prises hier.", "Passé composé passif : ont été."]
  ]},
r30:{
  regle:`<p><b>Nominaliser</b>, c'est transformer un verbe ou un adjectif en nom. La phrase devient plus courte et plus abstraite, utile en titre, en synthèse ou en introduction.</p>
  <div class="rulebox"><dl class="pair">
    <dt>-tion</dt><dd>augmenter → l'<mark>augmentation</mark> ; former → la <mark>formation</mark></dd>
    <dt>-ment</dt><dd>développer → le <mark>développement</mark> ; payer → le <mark>paiement</mark></dd>
    <dt>-ité, -té</dt><dd>difficile → la <mark>difficulté</mark> ; responsable → la <mark>responsabilité</mark></dd>
    <dt>-ence, -ance</dt><dd>fréquent → la <mark>fréquence</mark> ; tolérant → la <mark>tolérance</mark></dd>
    <dt>autres</dt><dd>choisir → le <mark>choix</mark> ; réussir → la <mark>réussite</mark> ; analyser → l'<mark>analyse</mark></dd>
  </dl></div>`,
  expl:`<p>Le sujet du verbe devient un <b>complément du nom</b>, introduit par <i>de</i> : <i>Les prix baissent → la baisse <b>des</b> prix.</i></p>
  <div class="ex">
    <p class="ok">Le chômage augmente. → <b>L'augmentation du chômage</b></p>
    <p class="ok">Les étudiants réussissent. → <b>La réussite des étudiants</b></p>
    <p class="ko">La baissation des prix</p>
    <p class="ok">Le gouvernement réforme les retraites. → <b>La réforme des retraites</b></p>
  </div>
  <div class="tip"><b>Attention :</b> n'inventez pas de mots. En cas de doute, cherchez dans un dictionnaire : « baissation » ou « analysation » n'existent pas.</div>`,
  quiz:[
    ["Augmenter → l'___", ["augmentation","augmentement"], 0, "Suffixe -tion."],
    ["Réussir →", ["la réussite","le réussissement"], 0, "Nom en -ite."],
    ["Difficile →", ["la difficulté","la difficilité"], 0, "Nom en -té."],
    ["Décider →", ["la décision","la décidation"], 0, "Nom en -sion."],
    ["Former →", ["la formation","le formement"], 0, "Suffixe -tion."],
    ["Développer →", ["le développement","la développation"], 0, "Suffixe -ment."],
    ["Précis →", ["la précision","la précisité"], 0, "Nom en -sion."],
    ["Nominalisez « Les prix ont baissé » :", ["La baisse des prix","La baissation des prix"], 0, "« baissation » n'existe pas."],
    ["Analyser →", ["l'analyse","l'analysation"], 0, "« analysation » n'existe pas."],
    ["Responsable →", ["la responsabilité","la responsablesse"], 0, "Suffixe -ité."],
    ["S", "Réduire → la ___", "réduction", "Suffixe -tion."],
    ["S", "Choisir → le ___", "choix", "Nom irrégulier : le choix."],
    ["S", "Évaluer → l'___", "évaluation", "Suffixe -tion."],
    ["S", "Fréquent → la ___", "fréquence", "Suffixe -ence."],
    ["S", "Payer → le ___", ["paiement","payement"], "Suffixe -ment."],
    ["S", "Libre → la ___", "liberté", "Suffixe -té."],
    ["S", "Investir → l'___", "investissement", "Suffixe -ment."],
    ["C", "Le chômage augmente.", ["L'augmentation du chômage","La hausse du chômage"], "Le verbe devient un nom ; le sujet devient complément du nom.", {lab:"Nominalisez la phrase"}],
    ["C", "Les étudiants réussissent.", "La réussite des étudiants", "Le verbe devient un nom ; le sujet devient complément du nom.", {lab:"Nominalisez la phrase"}],
    ["C", "Le gouvernement réforme les retraites.", ["La réforme des retraites","La réforme des retraites par le gouvernement"], "Le verbe devient un nom ; le COD devient complément du nom.", {lab:"Nominalisez la phrase"}]
  ]}
});
