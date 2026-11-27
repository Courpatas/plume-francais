// Semaine 5 : participe passé des pronominaux · participe passé + infinitif · adjectifs de couleur
addLessons({
r13:{
  regle:`<p>Les verbes pronominaux se conjuguent avec <i>être</i>, mais leur participe passé s'accorde souvent <b>comme avec avoir</b>.</p>
  <div class="rulebox"><dl class="pair">
    <dt>toujours</dt><dd>verbes qui n'existent qu'à la forme pronominale (<i>se souvenir, s'enfuir, s'absenter, se méfier</i>) → accord avec le sujet : <i>elle s'est <mark>souvenue</mark></i></dd>
    <dt>se = COD</dt><dd>accord avec le sujet : <i>elle s'est <mark>préparée</mark></i> (elle a préparé qui ? elle-même)</dd>
    <dt>se = COI</dt><dd>pas d'accord : <i>elles se sont <mark>parlé</mark></i> (parlé à qui ? à elles)</dd>
    <dt>COD après</dt><dd>pas d'accord : <i>elle s'est <mark>lavé</mark> les mains</i></dd>
  </dl></div>`,
  expl:`<h3>La méthode</h3>
  <ul>
    <li>Remplacez <b>être</b> par <b>avoir</b> : <i>elle s'est lavée → elle a lavé elle-même</i>.</li>
    <li>Posez la question « qui ? » ou « quoi ? » après le participe.</li>
    <li>Si le COD est placé <b>avant</b> (souvent <i>se</i>), accordez. S'il est après, ou s'il n'y en a pas, n'accordez pas.</li>
  </ul>
  <div class="ex">
    <p class="ok">Elles se sont <b>rencontrées</b> en Erasmus. <span class="muted">(rencontré qui ? se, placé avant)</span></p>
    <p class="ko">Elles se sont parlées pendant une heure.</p>
    <p class="ok">Ils se sont <b>posé</b> des questions. <span class="muted">(posé quoi ? des questions, placé après)</span></p>
    <p class="ok">Les questions qu'ils se sont <b>posées</b>… <span class="muted">(que = les questions, placé avant)</span></p>
  </div>
  <div class="tip"><b>Verbes avec « à » :</b> se parler, se téléphoner, se sourire, se succéder, se plaire, se nuire, se mentir → participe <b>toujours invariable</b>.</div>`,
  quiz:[
    ["Elle s'est ___ de la date.", ["souvenue","souvenu"], 0, "« se souvenir » n'existe qu'à la forme pronominale → accord avec le sujet."],
    ["Ils se sont ___ au téléphone.", ["parlé","parlés"], 0, "On parle à quelqu'un : se = COI → invariable."],
    ["Elle s'est ___ les mains.", ["lavé","lavée"], 0, "Le COD « les mains » est placé après → pas d'accord."],
    ["Elle s'est ___ avant de sortir.", ["préparée","préparé"], 0, "Elle a préparé qui ? elle-même (se), placé avant → accord."],
    ["Les deux candidates se sont ___ pendant l'oral.", ["souri","souries"], 0, "On sourit à quelqu'un → invariable."],
    ["Elles se sont ___ en Erasmus.", ["rencontrées","rencontré"], 0, "Rencontré qui ? se (elles), placé avant → accord."],
    ["Ils se sont ___ des questions.", ["posé","posés"], 0, "COD « des questions » placé après → pas d'accord."],
    ["Les questions qu'ils se sont ___ étaient pertinentes.", ["posées","posé"], 0, "« que » = les questions, placé avant → accord."],
    ["La réunion s'est ___ dans le calme.", ["déroulée","déroulé"], 0, "« se dérouler » : accord avec le sujet « la réunion »."],
    ["Ils se sont ___ des mails.", ["écrit","écrits"], 0, "COD « des mails » placé après → pas d'accord."],
    ["S", "Elles se sont ___ tard. (lever)", "levées", "Elles ont levé qui ? elles-mêmes, placé avant → accord."],
    ["S", "Nous nous sommes ___ des conseils. (donner)", "donné", "COD « des conseils » placé après → pas d'accord."],
    ["S", "Elle s'est ___ de partir. (dépêcher)", "dépêchée", "« se dépêcher » : accord avec le sujet."],
    ["S", "Ils se sont ___ la main. (serrer)", "serré", "COD « la main » placé après → pas d'accord."],
    ["S", "Les étudiantes se sont ___ à l'atelier. (inscrire)", "inscrites", "Elles ont inscrit qui ? elles-mêmes → accord."],
    ["S", "Elles se sont ___ tout l'après-midi. (téléphoner)", "téléphoné", "On téléphone à quelqu'un → invariable."],
    ["S", "Elle s'est ___ une jambe au ski. (casser)", "cassé", "COD « une jambe » placé après → pas d'accord."],
    ["C", "Elles se sont parlées pendant une heure.", "Elles se sont parlé pendant une heure.", "On parle à quelqu'un → invariable."],
    ["C", "Elle s'est souvenu de la consigne.", "Elle s'est souvenue de la consigne.", "« se souvenir » : accord avec le sujet."],
    ["C", "Elle s'est lavée les cheveux.", "Elle s'est lavé les cheveux.", "COD « les cheveux » placé après → pas d'accord."]
  ]},
r14:{
  regle:`<p>Quand un participe passé employé avec <i>avoir</i> est suivi d'un <b>infinitif</b>, il s'accorde seulement si le COD placé avant <b>fait l'action</b> de l'infinitif.</p>
  <div class="rulebox"><dl class="pair">
    <dt>accord</dt><dd>le COD fait l'action : <i>les musiciens que j'ai <mark>entendus</mark> jouer</i> (ce sont les musiciens qui jouent)</dd>
    <dt>pas d'accord</dt><dd>le COD subit l'action : <i>la chanson que j'ai <mark>entendu</mark> chanter</i> (la chanson ne chante pas)</dd>
    <dt>fait</dt><dd>suivi d'un infinitif, <b>toujours invariable</b> : <i>elle s'est <mark>fait</mark> opérer</i></dd>
    <dt>pu, dû, voulu</dt><dd>invariables quand un infinitif est sous-entendu : <i>tous les efforts que j'ai <mark>pu</mark> (faire)</i></dd>
  </dl></div>`,
  expl:`<p>Le test : remplacez par une phrase avec <b>« en train de »</b>. Si le COD est en train de faire l'action, accordez.</p>
  <div class="ex">
    <p class="ok">La comédienne que j'ai <b>vue</b> jouer. <span class="muted">(la comédienne est en train de jouer)</span></p>
    <p class="ok">La pièce que j'ai <b>vu</b> jouer. <span class="muted">(la pièce ne joue pas : on la joue)</span></p>
    <p class="ko">Elle s'est faite opérer hier.</p>
    <p class="ok">Elle s'est <b>fait</b> opérer hier.</p>
  </div>
  <div class="tip"><b>Depuis 1990,</b> <i>laissé</i> suivi d'un infinitif peut aussi rester invariable : <i>elle s'est laissé convaincre</i>.</div>`,
  quiz:[
    ["Les étudiants que j'ai ___ parler étaient convaincants.", ["entendus","entendu"], 0, "Ce sont les étudiants qui parlent → accord."],
    ["La conférence que j'ai ___ annoncer a été annulée.", ["entendu","entendue"], 0, "La conférence n'annonce pas : on l'annonce → invariable."],
    ["Elle s'est ___ aider par un tuteur.", ["fait","faite"], 0, "« fait » suivi d'un infinitif est toujours invariable."],
    ["Les dossiers que j'ai ___ envoyer sont arrivés.", ["fait","faits"], 0, "« fait » + infinitif → invariable."],
    ["J'ai fait tous les efforts que j'ai ___.", ["pu","pus"], 0, "Infinitif sous-entendu (faire) → invariable."],
    ["La comédienne que j'ai ___ jouer était remarquable.", ["vue","vu"], 0, "C'est la comédienne qui joue → accord."],
    ["La pièce que j'ai ___ jouer était remarquable.", ["vu","vue"], 0, "La pièce est jouée par d'autres → invariable."],
    ["Les enfants que nous avons ___ partir étaient tristes.", ["vus","vu"], 0, "Ce sont les enfants qui partent → accord."],
    ["Les maisons que j'ai ___ construire sont modernes.", ["fait","faites"], 0, "« fait » + infinitif → invariable."],
    ["Il a lu tous les livres qu'il a ___.", ["dû","dus"], 0, "Infinitif sous-entendu (lire) → invariable."],
    ["S", "Les élèves que j'ai ___ chanter étaient doués. (écouter)", "écoutés", "Ce sont les élèves qui chantent → accord."],
    ["S", "Elle s'est ___ conseiller par son directeur. (faire)", "fait", "« fait » + infinitif → invariable."],
    ["S", "La lettre que j'ai ___ écrire est partie. (faire)", "fait", "« fait » + infinitif → invariable."],
    ["S", "Les oiseaux que j'ai ___ voler étaient des cigognes. (voir)", "vus", "Ce sont les oiseaux qui volent → accord."],
    ["S", "J'ai pris toutes les notes que j'ai ___. (pouvoir)", "pu", "Infinitif sous-entendu (prendre) → invariable."],
    ["S", "La chanson que j'ai ___ chanter était connue. (entendre)", "entendu", "La chanson ne chante pas → invariable."],
    ["S", "Les étudiantes que j'ai ___ débattre étaient brillantes. (voir)", "vues", "Ce sont les étudiantes qui débattent → accord."],
    ["C", "Elle s'est faite opérer hier.", "Elle s'est fait opérer hier.", "« fait » + infinitif → toujours invariable."],
    ["C", "Les efforts que j'ai pus faire ont payé.", "Les efforts que j'ai pu faire ont payé.", "Le COD « que » est celui de « faire », pas de « pu » → invariable."],
    ["C", "Les chanteuses que j'ai entendu chanter étaient excellentes.", "Les chanteuses que j'ai entendues chanter étaient excellentes.", "Ce sont les chanteuses qui chantent → accord."]
  ]},
r15:{
  regle:`<p>Un adjectif de couleur <b>simple</b> s'accorde. Une couleur qui vient d'un <b>nom</b>, ou une couleur <b>composée</b>, reste invariable.</p>
  <div class="rulebox"><dl class="pair">
    <dt>simple</dt><dd>accord : <i>des robes <mark>vertes</mark>, des murs <mark>gris</mark></i></dd>
    <dt>nom</dt><dd>invariable : <i>des pulls <mark>marron</mark>, des rideaux <mark>orange</mark>, des sacs <mark>crème</mark></i></dd>
    <dt>exceptions</dt><dd><i>rose, mauve, pourpre, fauve, écarlate</i> s'accordent : <i>des fleurs <mark>roses</mark></i></dd>
    <dt>composé</dt><dd>invariable : <i>des chemises <mark>bleu clair</mark>, des voitures <mark>vert foncé</mark>, des yeux <mark>bleu-vert</mark></i></dd>
  </dl></div>`,
  expl:`<p>Demandez-vous si la couleur est aussi le nom d'un objet : <i>orange</i> (le fruit), <i>marron</i> (la châtaigne), <i>crème</i>, <i>citron</i>, <i>cerise</i>… Si oui, elle reste invariable, sauf les exceptions.</p>
  <div class="ex">
    <p class="ko">Il porte des chaussettes oranges.</p>
    <p class="ok">Il porte des chaussettes <b>orange</b>. <span class="muted">(de la couleur de l'orange)</span></p>
    <p class="ok">Des joues <b>roses</b>. <span class="muted">(exception)</span></p>
    <p class="ok">Des robes <b>bleu clair</b>. <span class="muted">(couleur composée)</span></p>
  </div>
  <div class="tip"><b>Astuce :</b> on peut sous-entendre « couleur » : des pulls (couleur) marron, des robes (d'un) bleu clair.</div>`,
  quiz:[
    ["Elle porte des chaussures ___.", ["noires","noir"], 0, "Couleur simple → accord."],
    ["Il a les yeux ___.", ["marron","marrons"], 0, "« marron » vient d'un nom → invariable."],
    ["Des chemises ___.", ["bleu clair","bleues claires"], 0, "Couleur composée → invariable."],
    ["Des fleurs ___.", ["roses","rose"], 0, "« rose » fait partie des exceptions : il s'accorde."],
    ["Des rideaux ___.", ["orange","oranges"], 0, "« orange » vient d'un nom → invariable."],
    ["Des voitures ___.", ["vert foncé","vertes foncées"], 0, "Couleur composée → invariable."],
    ["Des pages ___.", ["blanches","blanc"], 0, "Couleur simple → accord."],
    ["Des pulls ___.", ["crème","crèmes"], 0, "« crème » vient d'un nom → invariable."],
    ["Des joues ___.", ["écarlates","écarlate"], 0, "« écarlate » fait partie des exceptions : il s'accorde."],
    ["Des stylos ___.", ["bleu-vert","bleus-verts"], 0, "Deux couleurs réunies → invariable."],
    ["S", "Des feuilles ___. (jaune)", "jaunes", "Couleur simple → accord."],
    ["S", "Des sacs ___. (marron)", "marron", "« marron » vient d'un nom → invariable."],
    ["S", "Des robes ___. (rouge foncé)", "rouge foncé", "Couleur composée → invariable."],
    ["S", "Des tulipes ___. (mauve)", "mauves", "« mauve » fait partie des exceptions : il s'accorde."],
    ["S", "Des chaises ___. (orange)", "orange", "« orange » vient d'un nom → invariable."],
    ["S", "Des murs ___. (gris)", "gris", "Couleur simple ; « gris » ne change pas au masculin pluriel."],
    ["S", "Des écharpes ___. (vert pomme)", "vert pomme", "Couleur composée → invariable."],
    ["C", "Il porte des chaussettes oranges.", "Il porte des chaussettes orange.", "« orange » vient d'un nom → invariable."],
    ["C", "Elle a acheté des robes bleues claires.", "Elle a acheté des robes bleu clair.", "Couleur composée → invariable."],
    ["C", "Ses yeux marrons sont expressifs.", "Ses yeux marron sont expressifs.", "« marron » vient d'un nom → invariable."]
  ]}
});
