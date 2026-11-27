// Semaine 12 : révisions et bilan
addLessons({
r34:{
  regle:`<p>Cette séance reprend les <b>homophones</b> et les <b>accords</b> des semaines 1 à 3, 5 et 8. Voici les tests à connaître par cœur.</p>
  <div class="rulebox"><dl class="pair">
    <dt>a / à</dt><dd>remplacez par <mark>avait</mark></dd>
    <dt>-é / -er</dt><dd>remplacez par <mark>vendu / vendre</mark></dd>
    <dt>ce / se</dt><dd>devant un verbe, dites <mark>je me</mark></dd>
    <dt>leur</dt><dd>devant un verbe, dites <mark>lui</mark> → jamais de s</dd>
    <dt>qu'elle</dt><dd>remplacez par <mark>qu'il</mark></dd>
    <dt>participe</dt><dd>être → accord avec le sujet ; avoir → accord avec le COD <mark>placé avant</mark></dd>
  </dl></div>`,
  expl:`<h3>Votre méthode de relecture</h3>
  <ul>
    <li><b>Première lecture :</b> le sens. Votre avis est-il clair et justifié ?</li>
    <li><b>Deuxième lecture :</b> chaque verbe. Trouvez son sujet, vérifiez la terminaison.</li>
    <li><b>Troisième lecture :</b> les petits mots (a, à, et, est, ce, se, leur) et les participes passés.</li>
  </ul>
  <div class="ex">
    <p class="ko">Les résultats qu'ils ont obtenu sont excellents.</p>
    <p class="ok">Les résultats qu'ils ont <b>obtenus</b> sont excellents. <span class="muted">(que = les résultats, placé avant)</span></p>
    <p class="ko">Il à oublier ses notes.</p>
    <p class="ok">Il <b>a</b> <b>oublié</b> ses notes. <span class="muted">(il avait vendu)</span></p>
  </div>
  <div class="tip"><b>Conseil :</b> relisez votre texte en commençant par la dernière phrase. Vous lisez alors les mots, et plus seulement le sens.</div>`,
  quiz:[
    ["Elle ___ partie ___ Lyon.", ["est … à","et … a","est … a"], 0, "« Elle était partie » → est ; « avait Lyon » est impossible → à."],
    ["Les étudiants ___ remis ___ copies.", ["ont … leurs","on … leur","ont … leur"], 0, "« avaient remis » → ont ; plusieurs copies → leurs."],
    ["Il ___ trompé de salle.", ["s'est","c'est"], 0, "« Je me suis trompé » → s'est."],
    ["Les notes qu'il a ___ sont bonnes.", ["obtenues","obtenu"], 0, "« que » (= les notes) placé avant : accord."],
    ["___ les candidates sont ___.", ["Toutes … arrivées","Tous … arrivés","Toute … arrivée"], 0, "Accord au féminin pluriel avec « les candidates »."],
    ["___ est votre avis ?", ["Quel","Qu'elle"], 0, "« Qu'il est votre avis » est impossible → quel."],
    ["Il faut ___ les sources. (citer)", ["citer","cité"], 0, "« Il faut vendre » → infinitif."],
    ["Je ___ ai donné mes conseils.", ["leur","leurs"], 0, "Devant un verbe : « lui ai donné » → leur."],
    ["Ce sont les ___ erreurs que l'an passé.", ["mêmes","même"], 0, "= erreurs identiques → mêmes."],
    ["Des analyses ___.", ["précises","précis"], 0, "Accord avec « analyses », féminin pluriel."],
    ["S", "Ils ___ fini leur travail. (avoir)", "ont", "« Ils avaient fini » → ont."],
    ["S", "Elle s'est ___ très tôt. (lever)", "levée", "Elle a levé qui ? elle-même, placé avant → accord."],
    ["S", "Je vais ___ mon mémoire. (déposer)", "déposer", "Après « aller » → infinitif."],
    ["S", "___ une question difficile.", "c'est", "« Cela est » → c'est."],
    ["S", "Le professeur a parlé aux étudiants : il ___ a donné des conseils.", "leur", "« il lui a donné » → leur, invariable."],
    ["S", "Les copies que j'ai ___ sont prêtes. (corriger)", "corrigées", "« que » (= les copies) placé avant : accord."],
    ["S", "___ la classe a participé.", "toute", "Devant « la classe », féminin singulier → toute."],
    ["C", "Les résultats qu'ils ont obtenu sont excellents.", "Les résultats qu'ils ont obtenus sont excellents.", "« que » (= les résultats) placé avant : accord."],
    ["C", "Il à oublier ses notes.", "Il a oublié ses notes.", "« il avait » → a ; « il a vendu » → oublié."],
    ["C", "Les étudiantes se sont inscrit en master.", "Les étudiantes se sont inscrites en master.", "Elles ont inscrit qui ? elles-mêmes → accord."]
  ]},
r35:{
  regle:`<p>Cette séance reprend la <b>conjugaison</b> et la <b>syntaxe</b> des semaines 3, 4, 6, 7, 9 et 10.</p>
  <div class="rulebox"><dl class="pair">
    <dt>si</dt><dd>jamais de conditionnel après <i>si</i> : <mark>si j'avais</mark>, je ferais</dd>
    <dt>subjonctif</dt><dd>après <i>bien que, pour que, il faut que</i> : <mark>qu'il soit, qu'il fasse</mark></dd>
    <dt>concordance</dt><dd>verbe principal au passé : futur → <mark>conditionnel</mark>, présent → <mark>imparfait</mark></dd>
    <dt>dont</dt><dd>remplace « de + nom » ; jamais avec « en »</dd>
    <dt>négation</dt><dd>toujours <mark>ne … pas</mark> à l'écrit, <mark>on n'a</mark> pas</dd>
    <dt>indirecte</dt><dd>je me demande <mark>si</mark>…, pas « est-ce que »</dd>
  </dl></div>`,
  expl:`<p>Ces erreurs sont des erreurs de <b>construction</b> : le correcteur automatique ne les voit pas, c'est à vous de les repérer.</p>
  <div class="ex">
    <p class="ko">Si je serais ministre, je changerais la loi.</p>
    <p class="ok">Si j'<b>étais</b> ministre, je changerais la loi.</p>
    <p class="ko">Il faut que tu viens demain.</p>
    <p class="ok">Il faut que tu <b>viennes</b> demain.</p>
    <p class="ko">C'est le sujet dont je t'en ai parlé.</p>
  </div>
  <div class="tip"><b>Conseil :</b> repérez dans votre texte chaque « si », chaque « que » et chaque « dont » : ce sont les endroits où se cachent ces erreurs.</div>`,
  quiz:[
    ["Si j'___ le temps, je viendrais.", ["avais","aurais"], 0, "Jamais de conditionnel après si."],
    ["Bien qu'il ___ tard, nous continuons.", ["soit","est"], 0, "Bien que + subjonctif."],
    ["Les résultats de l'enquête ___ clairs.", ["sont","est"], 0, "Le sujet est « les résultats »."],
    ["C'est le livre ___ j'ai besoin.", ["dont","que"], 0, "Avoir besoin de → dont."],
    ["Il a dit qu'il ___ le lendemain.", ["viendrait","viendra"], 0, "Futur vu depuis le passé → conditionnel."],
    ["Quelle phrase est correcte ?", ["On n'a pas fini.","On a pas fini."], 0, "« Il n'a pas fini » → on n'a pas."],
    ["Quelle phrase est correcte ?", ["Je me demande s'il viendra.","Je me demande est-ce qu'il viendra."], 0, "Interrogation indirecte : si."],
    ["La loi a été ___.", ["votée","voté"], 0, "Passif : accord avec « la loi »."],
    ["Il faut que tu ___ ce dossier.", ["finisses","finis"], 0, "Il faut que + subjonctif."],
    ["C'est moi qui ___ raison.", ["ai","a"], 0, "« qui » remplace « moi » → ai."],
    ["S", "Demain, j'___ mon dossier. (envoyer, futur)", "enverrai", "Futur de envoyer : j'enverrai."],
    ["S", "Je veux que vous ___ attentifs. (être)", "soyez", "Vouloir que + subjonctif : que vous soyez."],
    ["S", "La ville ___ j'habite est calme.", "où", "Lieu → où."],
    ["S", "Je savais qu'il ___ raison. (avoir)", "avait", "Verbe principal au passé → imparfait."],
    ["S", "Les mesures ont été ___ hier. (prendre)", "prises", "Passif : accord avec « les mesures »."],
    ["S", "___-t-il terminé ? (avoir)", "a", "Inversion : a-t-il terminé ?"],
    ["S", "Ma collègue et moi ___ d'accord. (être)", "sommes", "Ma collègue et moi = nous → sommes."],
    ["C", "Si je serais ministre, je changerais la loi.", "Si j'étais ministre, je changerais la loi.", "Jamais de conditionnel après si."],
    ["C", "Il faut que tu viens demain.", "Il faut que tu viennes demain.", "Il faut que + subjonctif."],
    ["C", "C'est le sujet dont je t'en ai parlé.", "C'est le sujet dont je t'ai parlé.", "« dont » remplace déjà le complément : supprimez « en »."]
  ]},
r36:{
  regle:`<p>Ce bilan final mélange <b>toutes les règles</b> du programme. Prenez votre temps et appliquez les tests appris.</p>
  <div class="rulebox"><dl class="pair">
    <dt>orthographe</dt><dd>homophones, accords, participes passés, nombres, couleurs, noms composés</dd>
    <dt>conjugaison</dt><dd>futur et conditionnel, subjonctif, concordance des temps, passif</dd>
    <dt>syntaxe</dt><dd>relatifs, négation, interrogation, discours rapporté, phrase complexe</dd>
    <dt>style</dt><dd>connecteurs, registre, ponctuation, majuscules, prépositions, paronymes</dd>
  </dl></div>`,
  expl:`<p>Après ce bilan, ouvrez l'onglet <b>Mes progrès</b> : les règles marquées « À revoir » sont celles à retravailler en priorité. Refaites leur leçon, puis une rédaction.</p>
  <div class="ex">
    <p class="ok">Votre objectif : <b>80 %</b> de bonnes réponses ou plus.</p>
    <p class="ok">Une erreur ? Lisez l'explication : elle indique quelle règle s'applique.</p>
  </div>
  <div class="tip"><b>Pour la suite :</b> continuez à écrire régulièrement. Trois ou quatre phrases bien relues valent mieux qu'une longue page écrite vite.</div>`,
  quiz:[
    ["Quelle phrase est correcte ?", ["Quant à moi, je suis d'accord.","Quand à moi, je suis d'accord."], 0, "= en ce qui me concerne → quant à."],
    ["Quelle phrase est correcte ?", ["Quoi qu'il dise, il a tort.","Quoiqu'il dise, il a tort."], 0, "= quelle que soit la chose qu'il dise → quoi qu'."],
    ["80 s'écrit :", ["quatre-vingts","quatre-vingt"], 0, "« vingt » multiplié et en fin de nombre → s."],
    ["Des chaussures ___.", ["marron","marrons"], 0, "« marron » vient d'un nom → invariable."],
    ["Un ___ professeur.", ["éminent","imminent"], 0, "= remarquable → éminent."],
    ["Quelle phrase est bien ponctuée ?", ["Cependant, la réforme est contestée.","Cependant la réforme, est contestée."], 0, "Virgule après le connecteur, jamais avant le verbe."],
    ["Quelle écriture est correcte ?", ["Les étudiants français","Les étudiants Français"], 0, "Adjectif → minuscule."],
    ["Le pluriel correct est :", ["des arcs-en-ciel","des arc-en-ciels"], 0, "Nom + en + nom : seul le premier s'accorde."],
    ["Elle s'est ___ les mains.", ["lavé","lavée"], 0, "COD « les mains » placé après → pas d'accord."],
    ["Elle part ___ Portugal.", ["au","en"], 0, "Pays masculin → au."],
    ["S", "___ à la méthode, elle est solide.", "quant", "= en ce qui concerne la méthode → quant à."],
    ["S", "200 → ___", ["deux cents","deux-cents"], "« cent » multiplié et en fin de nombre → s."],
    ["S", "Augmenter → l'___", "augmentation", "Nominalisation en -tion."],
    ["S", "Ils se sont ___ des lettres. (écrire)", "écrit", "COD « des lettres » placé après → pas d'accord."],
    ["S", "Il y a ___ d'erreurs. (plein)", "beaucoup", "« plein de » est familier → beaucoup de."],
    ["S", "Les enfants que j'ai ___ jouer riaient. (voir)", "vus", "Ce sont les enfants qui jouent → accord."],
    ["S", "Les questions ___ elle a répondu étaient difficiles.", "auxquelles", "Répondre à + féminin pluriel → auxquelles."],
    ["C", "Les étudiants on rendu leur mémoires.", "Les étudiants ont rendu leurs mémoires.", "« avaient rendu » → ont ; plusieurs mémoires → leurs."],
    ["C", "Bien qu'il est tard, ça vaut la peine de continuer.", ["Bien qu'il soit tard, cela vaut la peine de continuer.","Bien qu'il soit tard, il vaut la peine de continuer."], "Bien que + subjonctif ; « ça » → cela."],
    ["C", "Si j'aurais su, j'aurais révisé plus tôt.", "Si j'avais su, j'aurais révisé plus tôt.", "Jamais de conditionnel après si."]
  ]}
});
