'use strict';
// ---------- les 14 villes : le rail de l'appli ; on touche une ville, son premier lieu s'ouvre en très grand
// L'écran se conduit comme « Les 10 spots de Paris » de l'appli v623 (R34Story) : 5 s par lieu ; toucher à droite ou à gauche = lieu suivant ou précédent ; glisser de côté = la ville d'à côté, en cube, sur son premier lieu ;
// doigt posé = tout s'arrête et repart où c'en était ; vers le bas = la story suit le doigt et retourne dans son rond ; après le dernier lieu, la ville suivante ; après la dernière ville, on revient à la page.
// La photo prend tout l'écran visible, bord à bord (demande du 29/12) : la ville et la croix en haut, le nom, la phrase et les boutons en bas, posés dessus, sans voile. Aucune minuterie : c'est la barre du haut, en finissant, qui fait avancer.
// Adresses relues dans le catalogue le 28/12/2026 (70 lieux sur 70), réduites à la rue : elles servent au lien « Y aller ».
const ADRESSES_TEL={paris:['25 quai du Louvre','Gare de Lyon','19 avenue Kléber','26 av. des Champs-Élysées','3 place du Général Kœnig'],
berlin:['Alexanderstraße 7','Kurfürstendamm 25','Behrenstraße 37','Mühlenstraße 19','Karl-Marx-Straße 66'],
londres:['284-302 Waterloo Rd','22-25 Finsbury Square','11-15 Minories','40 Blackfriars Rd','6 Langley St'],
barcelone:['Carrer de Cristóbal de Moura 49','Via Laietana 30','Via Laietana 49','Gran Via de les Corts Catalanes 619','Carrer del Duc 15'],
madrid:['Calle de Atocha 49','Calle de la Montera 10','Ronda de Atocha 17','Calle del Marqués de Casa Riera 2','Calle del Marqués de Valdeiglesias 1'],
bordeaux:['Place des Millésimes','63 rue Lucien Faure','Esplanade de Pontac','23 rue Neuve','6-8 rue de Mérignac'],
lyon:['25 montée Saint-Barthélemy','129 rue Servient','20 quai Gailleton','13 rue Domer','44 bd Vivier-Merle'],
amsterdam:['Eduard van Beinumstraat 40','Ferdinand Bolstraat 333','Hekelveld 10','Oosterdoksstraat 4','Bert Haanstrakade 1074'],
lisbonne:['Rua 1º de Dezembro 120','Avenida da Liberdade 185','Rua do Vale de Pereiro 19','Miradouro de Santa Catarina','Avenida Duque de Loulé 83'],
stockholm:['Brunkebergstorg 2','Mosebacke Torg','Mäster Samuelsgatan 59','Regeringsgatan 47','Regeringsgatan 66'],
marseille:['2 rue Bonneterie','17 rue Haxo','1 avenue de l’Argilité','36 bd Charles Livon','28 rue Désiré Pelaprat'],
nice:['6 avenue de Suède','8 quai des États-Unis','62 bd Franck Pilatte','3 rue Saint-François de Paule','5 quai des Deux Emmanuel'],
toulouse:['1 rue de Sébastopol','8 place de la Charte des Libertés Communales','Rue Saint-Jérôme','3 rue Émile Heybrard','Port Viguerie'],
lille:['3 rue Pierre Mauroy','612 rue de la Chaude Rivière','93 avenue Le Corbusier','5 rue Jean Roisin','97 place François Mitterrand']};
// Les lieux 6 à 10 de chaque ville : ceux de la rangée « Les 10 spots de… » de l'appli v623 (R34_FIXE), dans son ordre. Une ligne = nom|type|quartier|adresse|phrase fr|en|es.
// La couleur d'attente et le cadrage sont dans CADRE_TEL. Bordeaux en a 9 : l'appli écarte elle-même son dixième, une chaîne de karaoké.
const PLUS_TEL={paris:`Mama Shelter Paris East|Rooftop|20e|109 rue de Bagnolet|Cocktails et ping-pong sur le toit.|Cocktails and ping-pong on the roof.|Cócteles y ping-pong en la azotea.
La Felicità|Resto|13e|5 parvis Alan Turing|Le food court italien géant de Station F.|Station F’s giant Italian food court.|El food court italiano gigante de Station F.
Le Caveau de la Huchette|Club|5e|5 rue de la Huchette|Du jazz en sous-sol, comme dans les années 50.|Basement jazz, just like the 1950s.|Jazz en un sótano, como en los años 50.
Dernier Bar avant la Fin du Monde|Bar|1er|19 avenue Victoria|Science-fiction, jeux et cocktails.|Sci-fi, board games and cocktails.|Ciencia ficción, juegos y cócteles.
Pink Mamma|Resto|9e|20bis rue de Douai|Cinq étages de trattoria, cave comprise.|A five-floor trattoria, wine cellar included.|Cinco plantas de trattoria, con bodega.`,
berlin:`Coccodrillo|Resto|Mitte|Veteranenstraße 9|L’italien de Mitte, pizzas comprises.|Mitte’s Italian, pizzas included.|El italiano de Mitte, pizzas incluidas.
Amrit|Resto|Mitte|Oranienburger Straße 45|L’indien de Mitte, tard le vendredi.|Mitte’s Indian, open late on Fridays.|El indio de Mitte, hasta tarde los viernes.
Lobby Lounge & Bar Hotel Adlon|Bar|Mitte|Unter den Linden 77|Le bar feutré d’un grand hôtel.|The hushed bar of a grand hotel.|El bar íntimo de un gran hotel.
Clärchens Ballhaus|Club|Mitte|Auguststraße 24|Une salle de bal de 1913, et on y danse.|A 1913 ballroom, still dancing.|Un salón de baile de 1913, y se baila.
minimal Bar|Bar|Friedrichshain|Rigaer Straße 31|Le bar de Friedrichshain qui finit à 5 h.|The Friedrichshain bar that ends at 5am.|El bar de Friedrichshain que cierra a las 5.`,
londres:`Sky Garden|Rooftop|City|1 Sky Garden Walk|Un jardin tropical tout en haut, gratuit.|A tropical garden at the top, for free.|Un jardín tropical en lo alto, gratis.
SUSHISAMBA London|Resto|City|Heron Tower, EC2N 4AY|Une table asiatique dans la Heron Tower.|Asian food inside the Heron Tower.|Cocina asiática en la Heron Tower.
Ave Mario|Resto|Covent Garden|15 Henrietta Street|L’italien tout rouge de Covent Garden.|Covent Garden’s all-red Italian.|El italiano todo rojo de Covent Garden.
Nightjar|Bar|Old Street|129 City Road|Des cocktails jusqu’à 3 h le week-end.|Cocktails until 3am at the weekend.|Cócteles hasta las 3 el fin de semana.
The Emory Rooftop Bar|Rooftop|Belgravia|Old Barrack Yard, SW1X 7NP|Le dernier étage de l’Emory, à deux.|The top floor of The Emory, for two.|La última planta del Emory, para dos.`,
barcelone:`Mariposa Negra Cocktail Bar|Bar|Born|Plaça de les Olles 4|Le bar à cocktails du Born.|The cocktail bar in El Born.|La coctelería del Born.
Ocaña|Resto|Gòtic|Plaça Reial 13-15|Sous les arcades de la Plaça Reial.|Under the arches of Plaça Reial.|Bajo los arcos de la Plaça Reial.
Restaurante Vivo Tapas|Bar|Eixample|Carrer del Rosselló 255|Des tapas au comptoir, dans l’Eixample.|Tapas at the counter, in the Eixample.|Tapas en la barra, en el Eixample.
Noxe Barcelona|Club|Barceloneta|Plaça de la Rosa dels Vents 1|Au 26e étage, face à la mer.|On the 26th floor, facing the sea.|En la planta 26, frente al mar.
La Selva Barcelona|Resto|Eixample|Carrer de Còrsega 235|La table chic de l’Eixample.|The Eixample’s smart table.|La mesa elegante del Eixample.`,
madrid:`Coctelería Salmon Guru|Bar|Las Letras|Calle de Echegaray 21|Le comptoir à cocktails du quartier des Lettres.|The cocktail counter in Las Letras.|La coctelería del Barrio de las Letras.
Manero Madrid|Bar|Salamanca|Calle de Claudio Coello 3|Le bar rouge et or de Salamanca.|Salamanca’s red and gold bar.|El bar rojo y oro de Salamanca.
Torcuato|Resto|Salamanca|Calle de Serrano 61|Une terrasse perchée à Salamanca.|A terrace up high in Salamanca.|Una terraza en lo alto de Salamanca.
Restaurante Carbón|Resto|Salamanca|Calle de Juan Bravo 37|Une table gastro ouverte jusqu’à 2 h.|A gourmet table open until 2am.|Una mesa gastro abierta hasta las 2.
FABRIK|Club|Humanes|Avenida de la Industria 82|Le samedi, de 18 h à 6 h du matin.|Saturdays, from 6pm to 6am.|Los sábados, de 18 h a 6 h.`,
bordeaux:`Le Chapon Fin|Resto|Grand-Théâtre|5 rue Montesquieu|Dîner dans une grotte de rocaille classée.|Dinner in a listed rockwork grotto.|Cenar en una gruta de rocalla protegida.
Petrouchka|Club|Victoire|14 cours de la Somme|Le bunker-club des nuits étudiantes.|The bunker club of student nights.|El club búnker de las noches estudiantiles.
Le Quatrième Mur|Resto|Grand-Théâtre|2 place de la Comédie|Philippe Etchebest, au Grand Théâtre.|Philippe Etchebest, in the Grand Théâtre.|Philippe Etchebest, en el Grand Théâtre.
Osteria da Luigi|Resto|Sainte-Catherine|23 rue du Pas-Saint-Georges|Une carte qui change toutes les deux semaines.|A menu that changes every two weeks.|Una carta que cambia cada dos semanas.`,
lyon:`Têtedoie|Resto|5e|4 rue du Professeur Pierre Marion|Une étoile, et tout Lyon à la fenêtre.|One star, and all of Lyon at the window.|Una estrella, y todo Lyon en la ventana.
Le Grand Réfectoire|Resto|2e|Place Amédée Bonnet|La brasserie sous les voûtes de l’Hôtel-Dieu.|The brasserie under the Hôtel-Dieu vaults.|La brasserie bajo las bóvedas del Hôtel-Dieu.
MIMO|Bar|7e|14 rue de la Thibaudière|Le bar où la soirée démarre.|The bar where the night starts.|El bar donde empieza la noche.
Péniche Loupika|Club|2e|47 quai Rambaud|House et techno sur une péniche.|House and techno on a barge.|House y techno en una barcaza.
Le Monkey Club|Bar|2e|4 rue Gentil|Des cocktails feutrés, rue Gentil.|Low-lit cocktails on rue Gentil.|Cócteles íntimos en la rue Gentil.`,
amsterdam:`Flying Dutchmen Cocktails|Bar|Centrum|Singel 460|Des cocktails au bord du canal, jusqu’à 4 h.|Canalside cocktails until 4am.|Cócteles junto al canal, hasta las 4.
Duke of Tokyo Amsterdam|Bar|Centrum|Reguliersdwarsstraat 37|Une ruelle de Tokyo, lanternes comprises.|A Tokyo alley, lanterns included.|Un callejón de Tokio, con farolillos.
Door 74|Bar|Centrum|Reguliersdwarsstraat 74|Des cocktails chics, dans la pénombre.|Smart cocktails in the half-light.|Cócteles elegantes, en penumbra.
Canvas|Rooftop|Oost|Wibautstraat 150|Bar, resto et club en haut du Volkshotel.|Bar, food and club atop the Volkshotel.|Bar, restaurante y club sobre el Volkshotel.
De Heeren Van Aemstel|Bar|Centrum|Thorbeckeplein 5|Le bar du centre qui tient jusqu’à 5 h.|The central bar that lasts until 5am.|El bar del centro que aguanta hasta las 5.`,
lisbonne:`Sky Bar Oriente|Rooftop|Parque das Nações|Avenida Dom João II 27|Un toit côté Parque das Nações.|A rooftop over in Parque das Nações.|Una azotea en Parque das Nações.
Lumi Rooftop Bar & Restaurant|Rooftop|Bairro Alto|Rua de São Pedro de Alcântara 35|Un toit et une table, dès midi.|A rooftop and a table, from noon.|Una azotea y una mesa, desde mediodía.
Taberna do Bairro alto|Resto|Bairro Alto|Travessa da Boa Hora 27|Une taverne en plein Bairro Alto.|A tavern right in Bairro Alto.|Una taberna en pleno Bairro Alto.
A Casa do Bacalhau|Resto|Marvila|Rua do Grilo 54|Ici, la morue est reine.|Here, cod is king.|Aquí, el bacalao es el rey.
Teja House|Club|Cais do Sodré|Cais do Sodré 5|Le coucher de soleil sur le Tage, puis la house.|Sunset over the Tagus, then house music.|Atardecer sobre el Tajo, y luego house.`,
stockholm:`L’Avventura|Resto|Vasastan|Sveavägen 77|Un italien, du vin et des cocktails.|Italian food, wine and cocktails.|Un italiano, vino y cócteles.
Freyja + Söder|Rooftop|Södermalm|Hornsgatan 18|La table scandinave perchée de Södermalm.|Södermalm’s Scandinavian table up high.|La mesa escandinava en lo alto de Södermalm.
Den Gyldene Freden|Resto|Gamla stan|Österlånggatan 51|Une table suédoise depuis 1722.|A Swedish table since 1722.|Una mesa sueca desde 1722.
Aifur|Resto|Gamla stan|Västerlånggatan 68b|Dîner nordique et musique live.|Nordic dinner and live music.|Cena nórdica y música en directo.
Hantverket|Resto|Östermalm|Sturegatan 15a|La cuisine nordique, midi et soir.|Nordic cooking, lunch and dinner.|Cocina nórdica, a mediodía y de noche.`,
marseille:`Tigermilk|Resto|1er|23 rue Saint-Saëns|Des assiettes voyageuses près du Vieux-Port.|Well-travelled plates by the Vieux-Port.|Platos viajeros cerca del Vieux-Port.
La Place des Canailles|Club|2e|10 place de la Joliette|Un food court qui finit en piste de danse.|A food court that ends as a dance floor.|Un food court que acaba en pista de baile.
Carry Nation|Bar|6e|6 rue Jules Moulet|Un speakeasy façon Prohibition, sur réservation.|A Prohibition-style speakeasy, booking only.|Un speakeasy estilo Ley Seca, con reserva.
Brasserie Barbotin|Resto|1er|21 cours Honoré d’Estienne d’Orves|La brasserie d’avant, version 2025.|The classic brasserie, 2025 edition.|La brasserie de siempre, versión 2025.
La Marine des Goudes|Resto|8e|16 rue Désiré Pelaprat|Du poisson frais, face au port des Goudes.|Fresh fish, facing the Goudes harbour.|Pescado fresco, frente al puerto de Les Goudes.`,
nice:`SEEN by Olivier|Rooftop|Masséna|12 avenue de Verdun|La Baie des Anges depuis le 6e étage.|The Baie des Anges from the 6th floor.|La Baie des Anges desde la 6.ª planta.
La Rotonde – Le Negresco|Resto|Promenade des Anglais|37 promenade des Anglais|La brasserie dorée du Negresco.|The gilded brasserie of the Negresco.|La brasserie dorada del Negresco.
N Les Bars - Le Negresco|Bar|Promenade des Anglais|37 promenade des Anglais|Un verre chic dans un hôtel mythique.|A smart drink in a legendary hotel.|Una copa elegante en un hotel mítico.
Le Bateleur|Bar|Vieux-Nice|12 cours Saleya|18 bières artisanales à la pression.|18 craft beers on tap.|18 cervezas artesanas de grifo.
Colita|Resto|Garibaldi|20 rue Catherine Ségurane|Une cuisine latine, cuite à la flamme.|Latin cooking, straight from the flame.|Cocina latina, hecha a la llama.`,
toulouse:`Les Terrasses de l’Atelier|Bar|Empalot|1 chemin des Étroits|Plusieurs terrasses, et des tapas.|Several terraces, and tapas.|Varias terrazas, y tapas.
Gaïa|Resto|Esquirol|24 rue Croix-Baragnon|La table d’Antoine Dupont, dans un patio.|Antoine Dupont’s table, in a courtyard.|La mesa de Antoine Dupont, en un patio.
Bar danse PUERTO HABANA|Bar|Port Saint-Étienne|12 port Saint-Étienne|Tapas, cocktails et salsa jusqu’à 4 h.|Tapas, cocktails and salsa until 4am.|Tapas, cócteles y salsa hasta las 4.
TotoBello|Resto|Patte d’Oie|23 boulevard Jean Brunhes|La pizza romaine, fine, fermentée trois jours.|Thin Roman pizza, three-day dough.|Pizza romana fina, tres días de fermentación.
Une Table à Deux|Resto|Carmes|10 rue de la Pleau|La bonne table maligne des Carmes.|The clever good table of Les Carmes.|La buena mesa, y lista, de Carmes.`,
lille:`Brique House|Rooftop|Villeneuve-d’Ascq|132 allée des Mannequins|Une guinguette géante sur le toit.|A giant open-air bar on the roof.|Un merendero gigante en la azotea.
La Luck|Resto|Vieux-Lille|1 rue Princesse|700 jeux, une poutine et un brunch.|700 games, poutine and brunch.|700 juegos, poutine y brunch.
Volfoni|Resto|Lezennes|21 avenue de l’Avenir|Des pizzas, des pâtes, une grande tablée.|Pizza, pasta, one big table.|Pizzas, pasta y una gran mesa.
Bloempot|Resto|Vieux-Lille|Rue des Bouchers|Tout vient de la région, rien du sud de Lille.|All local, nothing from south of Lille.|Todo de la región, nada del sur de Lille.
Nox Club|Club|Centre-ville|Rue des Arts|150 places, et de la disco-house.|Room for 150, and disco house.|150 plazas, y disco house.`};
// Une photo debout par lieu (1704 px de haut quand elle existe en grand), déjà taillée autour de son sujet : « où la garder au milieu, en % » puis ses deux couleurs, haut et bas, montrées le temps qu'elle arrive. Fabriqué par outils/villes-v6/img.py
const CADRE_TEL={paris:'50 484d4a 322a1f,50 d2a064 7e5d44,50 686e85 352f2c,50 99b0cb 614534,50 a4afb2 261f1f,50 5f7991 ad5715,50 cac5b5 846957,50 596167 7a624e,50 7d5131 c77b2e,50 b0b6af 6b5345',
berlin:'50 06070a 5e2e25,50 3c5739 4d4a43,50 848c92 2b2725,50 abbccd 737067,50 3b59c6 41293f,50 c5916c ba7472,53 67624e 9e8667,50 eacd96 94866e,53 89715c 291515,50 562c29 3d242a',
londres:'50 46495a 4a4736,91 14416c 674a34,50 6f3d22 5d5245,50 7e857b 787471,50 c4bcb7 a68364,50 e5bb89 6e6765,50 c3b697 896633,50 d7a498 492f30,50 a2794d 412719,50 1e1c29 65584b',
barcelone:'50 6f86a4 834414,53 87b0ce 886559,50 616466 774d37,53 cad1de bd7c76,50 dec9ae 625251,50 433f36 51382e,50 ce6a28 50210e,50 a47d35 46453d,50 574856 684747,50 6c4628 81573e',
madrid:'50 193f94 5f7e96,50 968174 b4926f,50 b93318 b68575,50 737f88 a9806b,50 88805e c5bdb1,50 665547 3a4739,50 ab6452 e24c0d,50 b6a395 a46e5d,50 5b5144 826f53,50 c7957f 46424b',
bordeaux:'50 90a0aa 7f5b4f,50 92725a 8a6f5b,50 8d9493 7a7f83,50 c57b33 924508,50 640719 534f83,50 715718 8e6227,53 4a050a 590103,50 a68b68 896c53,50 413a31 a09d9a',
lyon:'50 f3e6d9 765536,50 a9a6ad b29d9c,50 1a6fb1 272e49,50 716b5a 8a7962,50 435950 95604c,50 8fc2e2 17212a,50 aca8a6 5a4437,50 b08560 613714,50 1595da 2e393c,50 6b501e 743e1f',
amsterdam:'50 bd8d7e 293734,50 978a7a 706b66,50 90926d 887b66,50 865331 89867b,50 2c2214 2f423d,50 a8752e 75594c,50 473714 3d0502,50 7f5132 53321b,50 4c4724 858444,50 633815 38170c',
lisbonne:'50 476bb1 83655d,50 c1daf2 5e4d3e,50 aab9c9 6e5b47,50 9a9493 282d2e,50 7f98a9 b4907e,50 472910 4a5153,50 685b48 716353,50 6c481a 52321e,50 d8ca92 6e5541,50 afaeaa 72605c',
stockholm:'50 a9a8b7 22242d,50 7b98b8 80563d,50 886a44 e1d4bf,50 d5d6d9 aba7a8,50 8b6046 776155,50 50280d 936843,50 8c6c52 494e54,50 48372f 211814,50 692c1f 542a1f,50 675730 6e4523',
marseille:'50 88726a 5b4e4f,50 d5d2cd 9e7c60,50 262417 59524e,50 526c89 8f7456,50 4893b0 3e2925,50 a49167 b1885f,50 655252 673f39,50 2f1f10 6c3417,50 c38270 82453a,50 c3d2e1 311e14',
nice:'50 b3b1b9 a1887b,50 2b415c 6a5041,50 9c8182 9d8e8e,50 b58b4d 9e8878,50 512c16 0f0805,50 b8c6cd bea889,50 382e24 817972,50 683b21 89848c,50 2c1b0a b64837,50 75564d 2b1c19',
toulouse:'50 acc3da 316155,50 c2cdd1 bda291,50 6f8381 6a635c,50 a1aebf 977059,50 bbbdb8 725945,50 3a3f34 535048,50 6b5744 5a4a3f,50 492818 a0693c,50 b8a791 b8a691,50 4f505e a07b4f',
lille:'50 6e5d4b 6c3013,50 37442f 383833,50 a2aab7 6f7880,53 b6d2dc 3e3a35,50 493d34 8c7353,50 504f3d cf7660,50 ab835a 534e2e,50 63603f 4f464e,50 c8bdaa 91643f,50 7d735a 460937'};
// ---------- tes spots gardés : la photo te suit en bas de l'écran, puis se pose au-dessus du champ e-mail. Rien n'est enregistré : c'est le temps de la visite
// la vignette attend en bas de l'écran ; quand la ligne du formulaire arrive à sa hauteur, elle s'y pose et repart avec elle. Le défilement compare deux nombres, il ne relit pas la mise en page
const Gardes=(()=>{const L=[],LG={en:1,es:2}[window.S105L]||0,G=(...a)=>a[LG];let P,pi,vo,mt,ligne,DEF,VI,sY=0,fY=0,haut=0,la=-1,raf=0,calme;
 const page=()=>window.Page,vignettes=()=>L.slice(-3).map(l=>`<img src="${l.vu||l.g}" alt="">`).join('');
 const textes=()=>{const n=L.length,V1=new Set(L.map(l=>l.g.replace(/-\d+\.\w+$/,''))).size>1;pi.firstElementChild.textContent=n>1?G(`${n} spots gardés`,`${n} spots saved`,`${n} sitios guardados`):G('1 spot gardé','1 spot saved','1 sitio guardado');const q=n===1&&L[0].n.length<25?L[0].n:'';
  ligne.innerHTML='';if(q){const b=document.createElement('b');b.setAttribute('translate','no');b.textContent=q;ligne.append(b)}ligne.append((q?'':n>1?G(`Tes ${n} spots`,`Your ${n} spots`,`Tus ${n} sitios`):G('Ton spot','Your spot','Tu sitio'))+(V1?G(', et le reste des 14 villes, le jour de la sortie.',', and the rest of the 14 cities, on launch day.',', y el resto de las 14 ciudades, el día del estreno.'):G(', et le reste de la ville, le jour de la sortie.',', and the rest of the city, on launch day.',', y el resto de la ciudad, el día del estreno.')))};
 // les repères se mesurent une fois, quand la liste ou la fenêtre change
 const mesure=()=>{if(!L.length)return;const e=page().e,d=DEF.getBoundingClientRect(),m=mt.lastElementChild.getBoundingClientRect(),f=P.getBoundingClientRect();sY=(m.top-d.top)/e+DEF.scrollTop;fY=(f.top-d.top)/e;haut=page().vh;VI.d=VI.offsetTop-haut*.45;suit()};
 const suit=()=>{raf=0;if(!P)return;const y=DEF.scrollTop,on=L.length>0&&document.getElementById('story')?.hidden!==false,s=sY-y,v=!on?0:s<=(page().TEL?fY:haut-58)?2:y>VI.d?1:0;/* la ligne pointe en bas : le petit texte s'efface, il dirait deux fois la même chose */P.classList.toggle('va',v===1&&s<haut-6);if(v===la)return;
  const de=la===1?vo:la===2?mt.lastElementChild:null,a=de&&v&&!calme&&de.getBoundingClientRect();la=v;P.classList.toggle('la',v===1);mt.classList.toggle('pose',v===2);
  if(a){const z=v===2?mt.lastElementChild:vo,b=z.getBoundingClientRect(),e=page().e;z.animate([{transform:`translate3d(${(a.left-b.left)/e}px,${(a.top-b.top)/e}px,0)`},{transform:'none'}],{duration:Math.abs(a.left-b.left)>60?460:220,easing:'cubic-bezier(.4,.05,.2,1)'})}
  if(v===1&&!calme)pi.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'})};
 const demande=()=>{L.length&&!raf&&(raf=requestAnimationFrame(suit))};
 const init=(def,c)=>{if(P)return;DEF=def;calme=c;VI=document.getElementById('vi');const fo=document.querySelector('#fi .fo');P=document.createElement('div');P.id='gard';P.innerHTML='<button type="button"><span></span></button><div class="g-v" aria-hidden="true"></div>';document.body.append(P);[pi,vo]=P.children;
  mt=document.createElement('div');mt.className='mt';mt.hidden=true;mt.innerHTML='<p></p><div class="g-v"></div>';ligne=mt.firstChild;fo.prepend(mt);
  pi.addEventListener('click',()=>document.getElementById('pil').click());DEF.addEventListener('scroll',demande,{passive:true});addEventListener('page105',()=>setTimeout(mesure,60));
  // après une inscription ou une adresse refusée, c'est la réponse du formulaire qu'on lit : la ligne lui laisse la place
  const ok=fo.querySelector('.ok'),aide=ok.textContent;new MutationObserver(()=>{fo.classList.toggle('dit',ok.textContent!==aide);mesure()}).observe(ok,{childList:true,characterData:true,subtree:true})};
 return{init,a:l=>L.some(x=>x.g===l.g),revoit:()=>{L.length&&mesure()},
  // l : le lieu · de : la photo d'où part la vignette, quand elle est à l'écran
  bascule(l,de){const i=L.findIndex(x=>x.g===l.g),fo=mt.parentNode,bas=fo.nextElementSibling;if(i<0){L.push(l);l.vu=de?de.currentSrc||de.src:''}else L.splice(i,1);
   const y0=bas.getBoundingClientRect().top,dessous=fo.getBoundingClientRect().top<0;mt.hidden=!L.length;fo.classList.toggle('garde',!!L.length);const d=(bas.getBoundingClientRect().top-y0)/page().e;/* la ligne pousse le bas de page : si on est dessous, on reste où on était */if(d&&dessous&&page().TEL)DEF.scrollTop+=d;
   if(L.length){textes();vo.innerHTML=mt.lastElementChild.innerHTML=vignettes()}la=-1;mesure();if(!L.length)suit();
   if(i<0&&!calme&&la){const z=(la===1?vo:mt.lastElementChild).lastElementChild,e=page().e;if(de){const a=de.getBoundingClientRect(),b=z.getBoundingClientRect(),c=z.cloneNode();c.className='g-vol';z.parentNode.append(c);const k=Math.min(a.width,a.height)/b.width;z.style.opacity=0;
     c.animate([{transform:`translate3d(${(a.left+a.width/2-b.left-b.width/2)/e}px,${(a.top+a.height/2-b.top-b.height/2)/e}px,0) scale(${k.toFixed(3)})`,opacity:0},{opacity:1,offset:.12},{transform:'none',opacity:1}],{duration:560,easing:'cubic-bezier(.45,.05,.2,1)'}).onfinish=()=>{c.remove();z.style.opacity=''}}
    pi.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260,delay:de?420:0,fill:'backwards',easing:'ease-out'})}return i<0},
  arrive(){if(!P||!L.length)return;la=-1;mesure();if(la===1&&!calme)P.animate([{transform:'translate3d(0,90px,0)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,1.2,.4,1)'})}}})();
const COEUR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 2.500 12 2.500 8.600A4.900 4.900 0 0 1 12 6.300a4.900 4.900 0 0 1 9.500 2.300c0 3.400-2.500 6.900-9.500 11.900z"/></svg>';
// ---------- ordinateur : on arrive dans les villes depuis la porte du bas. La photo quitte la porte et devient la grande carte, à sa vraie place ; la page remonte avec elle, les quatre autres spots se posent autour.
// C'est la vraie carte qui voyage : rien à remplacer à l'arrivée, et si on reprend la main en route elle finit simplement de se poser.
function ArriveeVilles(calme,DEF){const VI=document.getElementById('vi'),G=document.getElementById('vi-g'),W=window.__vi;let en=[];
 const fini=()=>{const a=en;en=[];a.forEach(x=>x.cancel());VI.classList.remove('vol')};
 // la ville est choisie avant de partir, et sa grande photo est prête (ms au plus : on n'attend jamais davantage)
 W.prete=(i,ms)=>{W.ville(i);const m=G.querySelector('.un img');return Promise.race([m&&m.decode?m.decode().catch(()=>{}):0,new Promise(r=>setTimeout(r,ms))])};
 // de : d'où part la photo, à l'écran · porte : vrai si c'est la photo de la porte, faux si c'est un nom de la liste
 W.arrive=(i,de,porte)=>{fini();W.ville(i);const y=VI.offsetTop,B=document.querySelectorAll('#vi-r button')[i],pose=()=>B&&B.focus({preventScroll:true}),d=Math.abs(y-DEF.scrollTop);
  if(calme){DEF.scrollTop=y;return pose()}
  if(d<2)return pose();if(d>DEF.clientHeight*1.7){file(y);return pose()}
  const D=[...G.children],un=D[0].firstElementChild,ph=un.firstElementChild;D.forEach(e=>e.firstElementChild.style.animation='none');
  const b=ph.getBoundingClientRect(),e=window.Page.e,k=Math.max(.06,porte?de.width/b.width:.12),x=(de.left+de.width/2-b.left-b.width/2)/e,z=(de.top+de.height/2-b.top-b.height/2)/e;VI.classList.add('vol');
  const A=(el,f,o)=>{const a=el.animate(f,{fill:'backwards',...o});en.push(a);return a},T=680;
  A(ph,[{transform:`translate3d(${x.toFixed(1)}px,${z.toFixed(1)}px,0) scale(${k.toFixed(4)})`,opacity:0},{opacity:1,offset:.035},{transform:'none',opacity:1}],{duration:T,easing:'cubic-bezier(.45,.02,.16,1)'}).onfinish=()=>VI.classList.remove('vol');
  [...un.children].slice(1).concat(D[0].lastElementChild).forEach(el=>A(el,[{opacity:0},{opacity:1}],{duration:240,delay:T-190,easing:'ease-out'}));
  D.slice(1).forEach((el,j)=>A(el,[{opacity:0,transform:'translate3d(0,34px,0)'},{opacity:1,transform:'none'}],{duration:380,delay:350+j*60,easing:'cubic-bezier(.16,.84,.3,1)'}));
  vers(y,600);pose()}}
function VillesTel(VILLES,FICHES,U,tr,calme){
 const q=i=>document.getElementById(i),r=q('vi-r'),G=q('vi-g'),DEF=q('def'),X=s=>TelOutils.echappe(s).replace(/"/g,'&quot;'),borne=(v,a,b)=>Math.max(a,Math.min(b,v));
 const MOTS={en:{'Y aller':'Take me there','Précédent':'Previous','Fermer':'Close','Voir les lieux :':'See the spots:','Suivant':'Next','Ajouter à mes spots':'Add to my spots','Ajouté':'Added','Centre-ville':'City centre'},es:{'Y aller':'Cómo llegar','Précédent':'Anterior','Fermer':'Cerrar','Voir les lieux :':'Ver los sitios:','Suivant':'Siguiente','Ajouter à mes spots':'Añadir a mis spots','Ajouté':'Añadido','Centre-ville':'Centro'}}[window.S105L]||{},t=s=>MOTS[s]||tr(s);
 const TEINTE={Rooftop:'#2563EB',Resto:'#16A34A',Bar:'#FF2E2E',Club:'#FF00AE'},LG={en:1,es:2}[window.S105L]||0,ARR=q=>{const n=parseInt(q);return !/^\d+er?$/.test(q)||!LG?t(q):LG===2?'Distrito '+n:n+(['th','st','nd','rd'][n>3?0:n])+' arr.'};
 const K=(k,i)=>{const[x,h,b]=CADRE_TEL[k].split(',')[i].split(' ');return{x:x+'%',h:'#'+h,f:`linear-gradient(#${h},#${b})`}};// essai.py cherche encore le texte « `mini-${ » dans ce fichier : les vignettes d'attente ont disparu, rien à remplacer
 const V=VILLES.map(([k,n,l])=>({k,n:tr(n),l:l.map(([a,m],i)=>({n:a.replace(/ x The Social Hub| – Maison.*/,''),c:TEINTE[m.split(' · ')[0]],m:(([c,q])=>`${c} · ${tr(n)}${/^\d/.test(q)?' ':', '}${q}`)(tr(m).split(' · ')),a:tr(FICHES[k][i][0]),
  go:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(`${a}, ${ADRESSES_TEL[k][i]}, ${n}`),g:U(`../m/spot-${k}-${i+1}`),k:K(k,i)})).concat(PLUS_TEL[k].split('\n').map((x,i)=>{const[a,c,q,ad,...p]=x.split('|'),z=ARR(q);return{n:a,c:TEINTE[c],m:`${tr(c)} · ${tr(n)}${/^\d/.test(z)?' ':', '}${z}`,a:p[LG],go:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(`${a}, ${ad}, ${n}`),g:U(`../m/spot-${k}-${i+6}`),k:K(k,i+5)}}))}));
 Gardes.init(DEF,calme);if(!window.Page.TEL){VillesOrdi({V,VILLES,t,tr,U,X,calme,DEF,LG});return ArriveeVilles(calme,DEF)}// ordinateur : les cinq cartes et la story en grand écran (ordi.js), avec les mêmes lieux
 const DUREE=5000;let c=0,L=0;

 // le rail : un rond par ville, son tour se dessine la première fois qu'on arrive ici
 r.innerHTML=V.map((v,i)=>`<button type="button" aria-haspopup="dialog" aria-label="${X(t('Voir les lieux :')+' '+v.n)}" style="--n:${Math.min(i,6)}"><i><img src="${U('rond-'+v.k)}" alt="" draggable="false"><svg viewBox="0 0 70 70" aria-hidden="true"><circle cx="35" cy="35" r="33.75" pathLength="100"/></svg></i><b class="t">${v.n}</b></button>`).join('');
 const B=[...r.children],vues=new Set();
 new IntersectionObserver((E,o)=>{if(E.some(e=>e.isIntersecting)){o.disconnect();r.classList.add('trace');setTimeout(()=>[0,1,2,3].forEach(i=>charge(i,0)),500)}},{root:DEF,threshold:.6}).observe(r);

 G.remove();q('vi-v').remove();
 const ville=i=>{c=i},cadre=()=>r.scrollTo({left:B[c].offsetLeft-(393-B[c].offsetWidth)/2,behavior:calme?'auto':'smooth'});

 // le lecteur : deux faces identiques ; la face A est celle qu'on regarde, la face B celle qui arrive par le côté du cube
 const S=document.createElement('div');S.id='story';S.hidden=true;S.setAttribute('role','dialog');S.setAttribute('aria-modal','true');
 const face=`<div class="s-i"></div><button type="button" class="s-g" aria-label="${t('Précédent')}"></button><button type="button" class="s-d" aria-label="${t('Suivant')}"></button><div class="s-e"><div class="s-b" aria-hidden="true"></div><div class="s-h"><img alt="" draggable="false"><p><b></b><small></small></p><button type="button" class="s-x" aria-label="${t('Fermer')}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div><div class="s-t" aria-live="polite"><h2 class="t" translate="no"></h2><p><i></i><span></span></p><b></b></div><div class="s-a"><button type="button" class="s-n s-p" aria-pressed="false"></button><a class="s-n" target="_blank" rel="noopener">${t('Y aller')}</a></div><s></s>`;
 S.innerHTML=`<div class="s-c"><div class="s-f">${face}</div><div class="s-f" hidden>${face}</div></div>`;document.body.append(S);
 const TC=document.querySelector('meta[name=theme-color]'),TC0=TC&&TC.content,C=S.firstElementChild;let [A,Z]=C.children;const s=(n,f=A)=>f.querySelector(n);

 let barre=null,cube=null,tire=0,doigt=null,occupe=false,manuel=false,muet=0,net=true;
 const tourne=()=>{if(!barre)return;!S.hidden&&!doigt&&!cube&&!occupe&&!tire&&net&&!document.hidden?barre.play():barre.pause()};
 document.addEventListener('visibilitychange',tourne);
 // une photo se demande une seule fois, un ou deux lieux d'avance, et arrive déjà décodée : la même image sert ensuite à l'écran
 const garde={},charge=(v,i)=>{const l=V[v]&&V[v].l[i];if(!l)return;let m=garde[l.g];if(!m){m=garde[l.g]=new Image;m.draggable=false;m.alt=l.n;m.style.objectPosition=l.k.x+' 50%';m.src=l.g;m.decode&&m.decode().catch(()=>{})}return m};
 const remplit=(f,v,i)=>{const w=V[v],l=w.l[i];const N=w.l.length,b=s('.s-b',f);if(b.children.length!==N)b.innerHTML='<i><u></u></i>'.repeat(N);[...b.children].forEach((e,j)=>{e.className=j<i?'f':'';e.firstChild.getAnimations().forEach(a=>a.cancel())});s('.s-h small',f).textContent=`${i+1} / ${N}`;
  const h=s('.s-h img',f),u=U('rond-'+w.k);if(h.src!==u)h.src=u;s('.s-h b',f).textContent=w.n;
  const p=s('.s-i',f),im=charge(v,i);p.style.backgroundImage=l.k.f;if(f===A&&TC)TC.content=l.k.h;p.replaceChildren(im);if(!im.complete&&!calme){im.style.opacity=0;const o=()=>{im.style.opacity='';im.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'})};im.addEventListener('load',o,{once:true});im.addEventListener('error',()=>{im.style.opacity=''},{once:true})}
  s('.s-t i',f).style.background=l.c;s('.s-t span',f).textContent=l.m;titre(s('.s-t h2',f),l.n);s('.s-t b',f).textContent=l.a;s('a.s-n',f).href=l.go;plus(f,l);return im};
 // « Ajouter à mes spots » : un vrai aller-retour, comme dans l'appli ; toucher le bouton relance les cinq secondes du lieu
 const plus=(f,l)=>{const b=s('.s-p',f),o=Gardes.a(l);b.setAttribute('aria-pressed',o);b.innerHTML=o?`${t('Ajouté')}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`:t('Ajouter à mes spots')};
 const ajoute=()=>{const l=V[c].l[L];Gardes.bascule(l);plus(A,l);if(!calme)s('.s-p').animate([{transform:'scale(.94)'},{transform:'scale(1.03)'},{transform:'none'}],{duration:260,easing:'ease-out'});lance()};
 // le nom tient sur une ligne, jusqu'à 46 px ; trop long pour rester grand, il passe sur deux
 const titre=(e,x)=>{e.textContent=x;e.classList.remove('deux');e.style.fontSize='46px';const l=e.scrollWidth,m=e.parentNode.clientWidth||353,z=l>m?46*m/l:46;e.classList.toggle('deux',z<33);e.style.fontSize=(z<33?38:z).toFixed(1)+'px'};
 // la face qu'on regarde démarre : sa barre se remplit en cinq secondes, une fois la photo arrivée
 const lance=()=>{barre&&(barre.onfinish=null,barre.cancel());barre=null;S.setAttribute('aria-label',`${V[c].n} : ${V[c].l[L].n}`);
  [[c,L+1],[c,L+2],[c,L-1],[c+1,0],[c-1,0]].forEach(a=>charge(...a));
  const e=s('.s-b').children[L];if(calme||manuel){e.className='f';return}
  const im=s('.s-i img'),b=barre=e.firstChild.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:DUREE,fill:'both'});b.pause();b.onfinish=()=>pas(1);
  net=im.complete;if(!net)im.onload=im.onerror=()=>{if(barre===b){net=true;tourne()}};tourne()};
 // toucher (ou fin des cinq secondes) : le lieu d'à côté, d'un coup ; au bout de la ville, le cube tourne vers le premier lieu de la voisine
 const voisine=d=>V[c+d]?{v:c+d,i:0}:null;
 const pas=d=>{if(S.hidden||cube||occupe||tire)return;const n=L+d;if(n>=0&&n<V[c].l.length){L=n;remplit(A,c,L);return lance()}const v=voisine(d);if(!v)return d>0?ferme():void 0;if(calme)return arrive(d);prepare(d);finit(1,()=>arrive(d))};

 // p va de 0 (on regarde A) à 1 (on regarde B) : le cube de l'appli, d'une ville à l'autre ; la face qui s'éloigne s'assombrit
 const pose=p=>{const W=393,d=cube.d;cube.p=p;
  const m=(d*W/2).toFixed(2),f=(x,a,k)=>`perspective(1100px) translate3d(${x.toFixed(2)}px,0,0) translateX(${k*m}px) rotateY(${a.toFixed(3)}deg) translateX(${-k*m}px)`;A.style.transform=f(-d*p*W,-90*d*p,1);A.lastElementChild.style.opacity=(.36*p).toFixed(3);if(cube.n){Z.style.transform=f(d*(1-p)*W,90*d*(1-p),-1);Z.lastElementChild.style.opacity=(.36*(1-p)).toFixed(3)}C.style.transform=`scale(${(1-.1*Math.sin(Math.PI*p)).toFixed(4)})`};
 const prepare=d=>{cube&&cancelAnimationFrame(cube.raf);const v=voisine(d);range();cube={d,p:0,raf:0,n:v};Z.hidden=!v;Z.inert=true;if(v)remplit(Z,v.v,v.i);S.classList.add('cube');tourne();pose(0)};
 const range=()=>{cube&&cancelAnimationFrame(cube.raf);cube=null;Z.hidden=true;for(const f of[A,Z])f.style.transform=f.lastElementChild.style.opacity='';C.style.transform='';S.classList.remove('cube');tourne()};
 const glisse=(a,b,ms,f,fin)=>{const o=performance.now();const pas=x=>{const l=borne((x-o)/ms,0,1);f(a+(b-a)*(1-(1-l)**3));if(l<1){const h=requestAnimationFrame(pas);cube&&(cube.raf=h)}else fin()};const h=requestAnimationFrame(pas);cube&&(cube.raf=h)};
 const finit=(v,fin)=>glisse(cube.p,v,Math.max(160,300*Math.abs(v-cube.p)),pose,fin);
 const arrive=d=>{const f=S.contains(document.activeElement);const v=cube?cube.n:voisine(d);if(cube){[A,Z]=[Z,A];A.inert=false}else remplit(A,v.v,v.i);L=v.i;if(TC)TC.content=V[v.v].l[v.i].k.h;ville(v.v);vu();range();lance();f&&s('.s-x').focus({preventScroll:true})};
 const vu=()=>{vues.add(c);B[c].classList.add('vu')};

 // ouvrir et fermer : la story grandit depuis le rond (ou la carte), et y retourne
 let dep=null;/* ouverte depuis la porte de la fin : elle en sort, et elle y retourne */const depuis=()=>{const a=(dep||B[c].firstElementChild).getBoundingClientRect(),z=S.getBoundingClientRect(),k=z.width/S.offsetWidth,H=C.offsetHeight,g=a.width/k/393;
  return{transform:`translate3d(${((a.left+a.width/2-z.left)/k-C.offsetLeft-196.5).toFixed(1)}px,${((a.top+a.height/2-z.top)/k-H/2).toFixed(1)}px,0) scale(${g.toFixed(4)})`}};
 const VOILE=a=>`rgba(5,7,15,${a})`,EASE='cubic-bezier(.2,.85,.25,1)';
 const ouvre=(i=0,v=c,m=false,de=null)=>{if(!S.hidden)return;dep=de;ville(v);L=i;manuel=m;muet=0;S.hidden=false;DEF.classList.add('fige');remplit(A,c,L);A.inert=false;Z.hidden=true;occupe=!calme;prend();lance();vu();s('.s-x').focus({preventScroll:true});if(calme)return;S.classList.add('part');
  C.animate([{...depuis(),opacity:0},{opacity:1,offset:.22},{transform:'none',opacity:1}],{duration:420,easing:EASE}).onfinish=()=>{S.classList.remove('part');occupe=false;tourne()};S.animate([{background:VOILE(0)},{background:VOILE(1)}],{duration:260})};
 /* le bouton retour ferme la story au lieu de quitter le site ; fermée autrement, elle rend le pas qu'elle avait pris dans l'historique */
 let pris=false;const prend=()=>{try{history.pushState({s105:'story'},'');pris=true}catch{}},rend=()=>{if(pris){pris=false;history.back()}};
 addEventListener('popstate',()=>{if(!pris)return;pris=false;const f=()=>{if(!S.hidden)occupe?setTimeout(f,60):ferme()};f()});
 const ferme=()=>{if(S.hidden||occupe)return;rend();if(cube)range();occupe=true;tourne();
  const f=()=>{barre&&(barre.onfinish=null,barre.cancel());barre=null;S.hidden=true;if(TC)TC.content=TC0;S.classList.remove('part');DEF.classList.remove('fige');baisse(0);occupe=false;doigt=null;(dep||B[c]).focus({preventScroll:true});dispatchEvent(new CustomEvent('story105',{detail:c}));Gardes.arrive()};
  dep||cadre();if(calme)return f();const de={transform:C.style.transform||'none',opacity:1},fond=getComputedStyle(S).backgroundColor;S.classList.add('part');
  S.animate([{background:fond},{background:VOILE(0)}],{duration:280,fill:'forwards'});C.animate([de,{opacity:1,offset:.6},{...depuis(),opacity:0}],{duration:340,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards'}).onfinish=()=>{f();S.getAnimations().concat(C.getAnimations()).forEach(a=>a.cancel())}};
 // tirée vers le bas, elle suit le doigt en rapetissant
 const baisse=y=>{tire=Math.max(0,y);if(!tire){C.style.cssText='';S.style.background='';return}const H=C.offsetHeight;C.style.transform=`translate3d(0,${tire.toFixed(1)}px,0) scale(${(1-.22*borne(tire/H,0,1)).toFixed(4)})`;C.style.borderRadius=Math.min(30,.3*tire).toFixed(1)+'px';C.style.overflow='hidden';S.style.background=VOILE((.96*(1-Math.min(1,tire/(.55*H)))).toFixed(3))};

 // les gestes, aux seuils de l'appli
 const debut=(id,x,y)=>{if(doigt||cube||occupe||tire||S.hidden)return;doigt={id,x,y,t:Date.now(),lx:x,ly:y,lt:performance.now(),vx:0,vy:0,sens:''};tourne()};
 const bouge=(x,y)=>{const g=doigt,dx=x-g.x,dy=y-g.y,ax=Math.abs(dx),ay=Math.abs(dy);
  if(!g.sens){if(ay>=10&&ay>1.2*ax)g.sens=dy>0?'bas':'nul';else if(ax>=10&&ax>=1.2*ay)g.sens='cube';else return}
  const n=performance.now();if(n-g.lt>12){g.vx=(x-g.lx)/(n-g.lt);g.vy=(y-g.ly)/(n-g.lt);g.lx=x;g.ly=y;g.lt=n}
  if(calme)return;if(g.sens==='bas')return baisse(Math.max(.01,dy));if(g.sens!=='cube')return;
  const d=dx<0?1:-1;if(!cube||cube.d!==d)prepare(d);const p=Math.min(1,ax/393);pose(cube.n?p:Math.min(.14,.3*p))};
 const fin=(x,y,annule)=>{const g=doigt;if(!g)return;doigt=null;const dx=x-g.x,dy=y-g.y,ms=Date.now()-g.t,d=dx<0?1:-1;
  if(g.sens||ms>350)muet=Date.now()+300;
  if(g.sens==='bas'){const ok=!annule&&(dy>=110||(g.vy>.5||dy/Math.max(16,ms)>.5)&&dy>=40);if(calme){ok&&ferme();return}if(ok){tire=0;return ferme()}occupe=true;return glisse(tire,0,200,baisse,()=>{baisse(0);occupe=false;tourne()})}
  if(g.sens==='cube'){const ok=!annule&&(Math.abs(dx)>=60||Math.abs(g.vx)>.5&&Math.abs(dx)>=24);if(calme){if(ok){if(voisine(d))arrive(d);else if(d>0)ferme()}return}
   if(!cube)return tourne();if(ok&&d===cube.d&&cube.n)return finit(1,()=>arrive(d));if(ok&&d>0&&!cube.n)return ferme();return finit(0,range)}
  tourne()};
 const ici=e=>[...e.changedTouches].find(z=>doigt&&z.identifier===doigt.id),k=()=>S.getBoundingClientRect().width/S.offsetWidth;
 S.addEventListener('touchstart',e=>{if(e.touches.length>1)return;const z=e.changedTouches[0],m=k();doigt=null;debut(z.identifier,z.clientX/m,z.clientY/m)},{passive:true});
 S.addEventListener('touchmove',e=>{const z=ici(e),m=k();if(z){bouge(z.clientX/m,z.clientY/m)}if(e.cancelable)e.preventDefault()},{passive:false});
 for(const n of['touchend','touchcancel'])S.addEventListener(n,e=>{const z=ici(e),m=k();z&&fin(z.clientX/m,z.clientY/m,n==='touchcancel')});
 const souris=(n,f)=>S.addEventListener(n,e=>{if(e.pointerType==='mouse')f(e,k())});
 souris('pointerdown',(e,m)=>{e.button||debut('souris',e.clientX/m,e.clientY/m)});souris('pointermove',(e,m)=>{doigt&&bouge(e.clientX/m,e.clientY/m)});souris('pointerup',(e,m)=>fin(e.clientX/m,e.clientY/m,false));souris('pointerleave',(e,m)=>fin(e.clientX/m,e.clientY/m,true));
 S.addEventListener('dragstart',e=>e.preventDefault());S.addEventListener('contextmenu',e=>e.preventDefault());
 S.addEventListener('click',e=>{if(Date.now()<muet){muet=0;e.preventDefault();e.stopPropagation();return}const b=e.target.closest('.s-x,.s-g,.s-d,.s-p');if(b)b.matches('.s-x')?ferme():b.matches('.s-p')?ajoute():pas(b.matches('.s-d')?1:-1)},true);
 addEventListener('keydown',e=>{if(S.hidden)return;if(e.key==='Escape'){e.preventDefault();ferme()}else if(e.key==='ArrowRight')pas(1);else if(e.key==='ArrowLeft')pas(-1);
  else if(e.key==='Tab'){const L=[...A.querySelectorAll('button,a')],i=L.indexOf(document.activeElement);e.preventDefault();L[(i+(e.shiftKey?-1:1)+L.length)%L.length].focus({preventScroll:true})}});

 // au clavier (clic sans pointeur), rien n'avance tout seul : on lit à son rythme
 B.forEach((b,i)=>b.addEventListener('pointerdown',()=>{charge(i,0);charge(i,1)},{passive:true}));
 B.forEach((b,i)=>b.addEventListener('click',e=>ouvre(0,i,e.detail===0)));
 ville(0);window.__vi={lieux:V,story:(v,de,m)=>ouvre(0,v,m,de),ville,ouvre,pas,ferme,etat:()=>({ouverte:!S.hidden,ville:V[c].k,lieu:L,sur:V[c].l.length,nom:s('.s-t h2').textContent,t:barre?Math.round(barre.currentTime):null,marche:barre?barre.playState:null,cube:cube?+cube.p.toFixed(2):null,tire:Math.round(tire)})}}
