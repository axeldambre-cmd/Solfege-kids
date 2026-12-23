/* Répertoire : mélodies du domaine public (Do majeur) et exercices d'altérations.
   Format : Note+octave:durée en temps (do central = C4). Les barres | sont ignorées. */
window.PIECES=[
{id:'ode',meter:4,title:'Ode à la joie',composer:'Ludwig van Beethoven',info:'Thème final de la 9e symphonie (1824)',bpm:108,lvl:1,
 seq:`E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | E4:1.5 D4:.5 D4:2 |
      E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | D4:1.5 C4:.5 C4:2 |
      D4:1 D4:1 E4:1 C4:1 | D4:1 E4:.5 F4:.5 E4:1 C4:1 | D4:1 E4:.5 F4:.5 E4:1 D4:1 | C4:1 D4:1 G3:2 |
      E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | D4:1.5 C4:.5 C4:2`},
{id:'ahvous',meter:4,title:'Ah ! vous dirai-je, maman',composer:'Mélodie populaire · Mozart',info:'Rendue célèbre par les variations de Mozart (K. 265)',bpm:104,lvl:1,
 seq:`C4:1 C4:1 G4:1 G4:1 | A4:1 A4:1 G4:2 | F4:1 F4:1 E4:1 E4:1 | D4:1 D4:1 C4:2 |
      G4:1 G4:1 F4:1 F4:1 | E4:1 E4:1 D4:2 | G4:1 G4:1 F4:1 F4:1 | E4:1 E4:1 D4:2 |
      C4:1 C4:1 G4:1 G4:1 | A4:1 A4:1 G4:2 | F4:1 F4:1 E4:1 E4:1 | D4:1 D4:1 C4:2`},
{id:'frere',meter:4,title:'Frère Jacques',composer:'Comptine traditionnelle',info:'Un canon à 2 voix : la 2e voix entre 2 mesures plus tard',bpm:112,lvl:1,
 seq:`C4:1 D4:1 E4:1 C4:1 | C4:1 D4:1 E4:1 C4:1 | E4:1 F4:1 G4:2 | E4:1 F4:1 G4:2 |
      G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 | G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 | C4:1 G3:1 C4:2 | C4:1 G3:1 C4:2`,
 inst:'horn',inst2:'flute',seq2:`C4:1 D4:1 E4:1 C4:1 | C4:1 D4:1 E4:1 C4:1 | E4:1 F4:1 G4:2 | E4:1 F4:1 G4:2 |
      G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 | G4:.5 A4:.5 G4:.5 F4:.5 E4:1 C4:1 | C4:1 G3:1 C4:2 | C4:1 G3:1 C4:2`,off2:8},
{id:'clair',meter:4,title:'Au clair de la lune',composer:'Chanson populaire française',info:'Le thème, joué deux fois',bpm:100,lvl:1,
 seq:`C4:1 C4:1 C4:1 D4:1 | E4:2 D4:2 | C4:1 E4:1 D4:1 D4:1 | C4:4 |
      C4:1 C4:1 C4:1 D4:1 | E4:2 D4:2 | C4:1 E4:1 D4:1 D4:1 | C4:4`},
{id:'jingle',meter:4,title:'Vive le vent (Jingle Bells)',composer:'James Lord Pierpont',info:'Le refrain, en Do majeur (1857)',bpm:132,lvl:2,
 seq:`E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:4 |
      F4:1 F4:1 F4:1.5 F4:.5 | F4:1 E4:1 E4:1 E4:.5 E4:.5 | E4:1 D4:1 D4:1 E4:1 | D4:2 G4:2 |
      E4:1 E4:1 E4:2 | E4:1 E4:1 E4:2 | E4:1 G4:1 C4:1.5 D4:.5 | E4:4 |
      F4:1 F4:1 F4:1.5 F4:.5 | F4:1 E4:1 E4:1 E4:.5 E4:.5 | G4:1 G4:1 F4:1 D4:1 | C4:4`},
{id:'douce',meter:3,title:'Douce nuit (extrait)',composer:'Franz Xaver Gruber',info:'Stille Nacht (1818), 3 temps, en Do majeur',bpm:84,lvl:2,
 seq:`G4:1.5 A4:.5 G4:1 | E4:3 | G4:1.5 A4:.5 G4:1 | E4:3 | D5:2 D5:1 | B4:3 | C5:2 C5:1 | G4:3 |
      A4:2 A4:1 | C5:1.5 B4:.5 A4:1 | G4:1.5 A4:.5 G4:1 | E4:3 | A4:2 A4:1 | C5:1.5 B4:.5 A4:1 | G4:1.5 A4:.5 G4:1 | E4:3 |
      D5:2 D5:1 | F5:1.5 D5:.5 B4:1 | C5:3`},
{id:'bach',meter:0,title:'Prélude en Do (extrait)',composer:'Jean-Sébastien Bach',info:'Les 4 premières mesures du Clavier bien tempéré (1722)',bpm:140,lvl:3,
 seq:`C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 |
      C4:.5 D4:.5 A4:.5 D5:.5 F5:.5 A4:.5 D5:.5 F5:.5 C4:.5 D4:.5 A4:.5 D5:.5 F5:.5 A4:.5 D5:.5 F5:.5 |
      B3:.5 D4:.5 G4:.5 D5:.5 F5:.5 G4:.5 D5:.5 F5:.5 B3:.5 D4:.5 G4:.5 D5:.5 F5:.5 G4:.5 D5:.5 F5:.5 |
      C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 |
      C4:4`},
{id:'gdo',meter:4,title:'Gamme de Do majeur',composer:'Exercice',info:'Aucune altération : toutes les touches blanches',bpm:100,lvl:1,
 seq:`C4:1 D4:1 E4:1 F4:1 | G4:1 A4:1 B4:1 C5:1 | C5:1 B4:1 A4:1 G4:1 | F4:1 E4:1 D4:1 C4:1`},
{id:'gsol',meter:4,title:'Gamme de Sol majeur',composer:'Exercice',info:'Un dièse : le Fa devient Fa♯',bpm:100,lvl:1,
 seq:`G4:1 A4:1 B4:1 C5:1 | D5:1 E5:1 F#5:1 G5:1 | G5:1 F#5:1 E5:1 D5:1 | C5:1 B4:1 A4:1 G4:1`},
{id:'gfa',meter:4,title:'Gamme de Fa majeur',composer:'Exercice',info:'Un bémol : le Si devient Si♭',bpm:100,lvl:1,
 seq:`F4:1 G4:1 A4:1 Bb4:1 | C5:1 D5:1 E5:1 F5:1 | F5:1 E5:1 D5:1 C5:1 | Bb4:1 A4:1 G4:1 F4:1`},
{id:'chroma',meter:4,title:'Gamme chromatique',composer:'Exercice',info:'Tous les demi-tons, avec des dièses',bpm:110,lvl:1,
 seq:`C4:1 C#4:1 D4:1 D#4:1 | E4:1 F4:1 F#4:1 G4:1 | G#4:1 A4:1 A#4:1 B4:1 | C5:4`},
{id:'mary',meter:4,title:'Mary Had a Little Lamb',composer:'Comptine traditionnelle américaine',info:'Marie avait un petit agneau (1830)',bpm:112,lvl:1,
 seq:`E4:1 D4:1 C4:1 D4:1 | E4:1 E4:1 E4:2 | D4:1 D4:1 D4:2 | E4:1 G4:1 G4:2 |
      E4:1 D4:1 C4:1 D4:1 | E4:1 E4:1 E4:1 E4:1 | D4:1 D4:1 E4:1 D4:1 | C4:4`},
{id:'row',meter:4,title:'Row, Row, Row Your Boat',composer:'Comptine traditionnelle américaine',info:'Rame, rame, rame ton bateau',bpm:108,lvl:1,
 seq:`C4:1 C4:1 C4:1 D4:.5 E4:.5 | E4:.5 D4:.5 E4:.5 F4:.5 G4:2 |
      C5:1 C5:1 C5:1 G4:1 | G4:1 G4:1 E4:1 E4:1 | E4:1 C4:1 C4:1 C4:1 |
      G4:.5 F4:.5 E4:.5 D4:.5 C4:2`},
{id:'london',meter:4,title:'London Bridge',composer:'Comptine traditionnelle anglaise',info:'Le pont de Londres s’écroule',bpm:116,lvl:1,
 seq:`G4:1 A4:1 G4:1 F4:1 | E4:1 F4:1 G4:2 | D4:1 E4:1 F4:2 | E4:1 F4:1 G4:2 |
      G4:1 A4:1 G4:1 F4:1 | E4:1 F4:1 G4:2 | D4:2 G4:2 | E4:1 C4:2`},
{id:'birthday',meter:3,title:'Joyeux anniversaire',composer:'Mildred et Patty Hill',info:'Good Morning to All (1893), domaine public',bpm:108,lvl:1,
 seq:`G4:.5 G4:.5 A4:1 G4:1 C5:1 B4:2 | G4:.5 G4:.5 A4:1 G4:1 D5:1 C5:2 |
      G4:.5 G4:.5 G5:1 E5:1 C5:1 B4:1 A4:2 | F5:.5 F5:.5 E5:1 C5:1 D5:1 C5:2`},
{id:'elise',meter:0,title:'Für Elise (extrait)',composer:'Ludwig van Beethoven',info:'Le célèbre début (1810)',bpm:120,lvl:2,
 seq:`E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 |
      A4:1.5 C4:.5 E4:.5 A4:.5 | B4:1.5 E4:.5 G#4:.5 B4:.5 |
      C5:1.5 E4:.5 E5:.5 D#5:.5`},
{id:'gre',meter:4,title:'Gamme de Ré majeur',composer:'Exercice',info:'Deux dièses : Fa♯ et Do♯',bpm:100,lvl:1,
 seq:`D4:1 E4:1 F#4:1 G4:1 | A4:1 B4:1 C#5:1 D5:1 | D5:1 C#5:1 B4:1 A4:1 | G4:1 F#4:1 E4:1 D4:1`},
{id:'glam',meter:4,title:'Gamme de La mineur',composer:'Exercice',info:'Mineure naturelle, aucune altération',bpm:100,lvl:1,
 seq:`A4:1 B4:1 C5:1 D5:1 | E5:1 F5:1 G5:1 A5:1 | A5:1 G5:1 F5:1 E5:1 | D5:1 C5:1 B4:1 A4:1`},
{id:'ardo',meter:4,title:'Arpège de Do majeur',composer:'Exercice',info:'Do – Mi – Sol – Do, monté puis descendu',bpm:100,lvl:1,
 seq:`C4:1 E4:1 G4:1 C5:1 | E5:1 C5:1 G4:1 E4:1 | C4:2`}
];
