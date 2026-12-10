/* =================================================================
   MISSION ET TRAITEMENTS : onglet « Mission » de chaque fiche
   Textes en paires [français, anglais]. Chaque fait porte une ou plusieurs clés de source :
   celles de MISSION[id].refs, ou à défaut celles de la fiche (TELESCOPES[…].refs).
   phases : [date FR, date EN, titre FR, titre EN, texte FR, texte EN, sources]
   ops    : [libellé FR, libellé EN, valeur FR, valeur EN, sources]
   chain  : étapes de la chaîne de traitement { lv: niveau ou suffixe, n: nom, x: ce qui est fait, sw: logiciel ou lieu, r: sources }
   rel    : [date FR, date EN, nom, texte FR, texte EN, sources, prévue]
================================================================= */
var MISSION = {
  hubble: {
    arch:[
      ['Section d\'équipements','Equipment section',"Dix baies autour du miroir primaire : ordinateur de bord et gestion des données (1), batteries et horloge (2, 3), énergie (4), communications et enregistreurs (5, 8), commande des mécanismes (7), commande des instruments (10).","Ten bays around the primary mirror: flight computer and data management (1), batteries and clock (2, 3), power (4), communications and recorders (5, 8), mechanism control (7), instrument control (10).",'mg3b'],
      ['Pointage','Pointing',"Quatre roues de réaction de 59 cm (baies 6 et 9), gyroscopes, viseurs d\'étoiles et trois capteurs de guidage fin.","Four 59 cm reaction wheels (bays 6 and 9), gyroscopes, star trackers and three fine guidance sensors.",'mg3b'],
      ['Instruments radiaux','Radial instruments',"WFC3 et les trois capteurs de guidage fin, montés perpendiculairement au tube, derrière le primaire.","WFC3 and the three fine guidance sensors, mounted at right angles to the tube, behind the primary.",'primer']
    ],
    checked:'2026-11-16',
    refs:{
      sm:{ t:'Hubble Space Telescope Servicing Missions, fact sheet', p:'NASA', u:'https://smd-cms.nasa.gov/wp-content/uploads/2023/04/hst-servicing-missions-fact-sheet.pdf' },
      pdata:{ t:'HST Primer for Cycle 34, Data Processing and the HST Data Archive', p:'STScI', u:'https://hst-docs.stsci.edu/hsp/the-hubble-space-telescope-primer-for-cycle-34/hst-primer-data-processing-and-the-hst-data-archive' },
      wfc3:{ t:'WFC3 Data Handbook, 3.1 The calwf3 Data Processing Pipeline', p:'STScI', u:'https://hst-docs.stsci.edu/wfc3dhb/chapter-3-wfc3-data-calibration/3-1-the-calwf3-data-processing-pipeline' },
      acs:{ t:'ACS Data Handbook, 3.2 Pipeline Overview', p:'STScI', u:'https://hst-docs.stsci.edu/acsdhb/chapter-3-acs-calibration-pipeline/3-2-pipeline-overview' }
    },
    intro:["Hubble est le seul télescope spatial conçu pour être réparé en orbite : cinq missions de la navette l'ont entretenu et ont changé presque tous ses instruments. Le Space Telescope Science Institute (STScI), à Baltimore, choisit les observations, calibre toutes les données et les archive.",
           "Hubble is the only space telescope designed to be repaired in orbit: five Shuttle missions serviced it and replaced almost all its instruments. The Space Telescope Science Institute (STScI) in Baltimore selects the observations, calibrates all the data and archives them."],
    phases:[
      ['24 avril 1990','24 April 1990','Lancement','Launch',"La navette Discovery (STS-31) place Hubble sur une orbite basse.","Space Shuttle Discovery (STS-31) puts Hubble in low Earth orbit.",'lallo'],
      ['1990','1990','Le miroir est mal poli','The mirror is mis-figured',"Les premières images sont floues : le miroir primaire a une aberration sphérique, due à une erreur lors de son polissage.","The first images are blurred: the primary mirror has spherical aberration, caused by an error during polishing.",'lallo'],
      ['2–13 déc. 1993','2–13 Dec 1993','Mission de service 1 (STS-61)','Servicing Mission 1 (STS-61)',"COSTAR, une « lentille de contact », corrige la vue des instruments ; la caméra WFPC2 remplace la première caméra ; nouveaux panneaux solaires et gyroscopes.","COSTAR, a 'contact lens', corrects the instruments' view; the WFPC2 camera replaces the first camera; new solar arrays and gyroscopes.",'sm'],
      ['11–21 févr. 1997','11–21 Feb 1997','Mission de service 2 (STS-82)','Servicing Mission 2 (STS-82)',"STIS et NICMOS sont installés : Hubble gagne l'infrarouge proche. Un capteur de guidage fin et un enregistreur à état solide sont aussi remplacés.","STIS and NICMOS are installed: Hubble gains the near infrared. A fine guidance sensor and a solid-state recorder are also replaced.",'sm'],
      ['19–27 déc. 1999','19–27 Dec 1999','Mission de service 3A (STS-103)','Servicing Mission 3A (STS-103)',"Mission avancée après la panne d'un gyroscope le 13 novembre 1999, qui avait mis Hubble en mode survie : six gyroscopes neufs et un ordinateur plus rapide.","Brought forward after a gyroscope failure on 13 November 1999 put Hubble in safe mode: six new gyroscopes and a faster computer.",'sm'],
      ['1–12 mars 2002','1–12 March 2002','Mission de service 3B (STS-109)','Servicing Mission 3B (STS-109)',"La caméra ACS remplace FOC, dernier instrument d'origine. Panneaux solaires rigides et nouvelle unité de contrôle de puissance : Hubble est mis entièrement hors tension pour la première fois.","The ACS camera replaces FOC, the last original instrument. Rigid solar arrays and a new power control unit: Hubble is fully powered down for the first time.",'sm'],
      ['11–24 mai 2009','11–24 May 2009','Mission de service 4 (STS-125)','Servicing Mission 4 (STS-125)',"Dernière visite : WFC3 et COS installés, STIS et ACS réparés, batteries et gyroscopes neufs, et un mécanisme d'amarrage pour une future désorbitation.","Last visit: WFC3 and COS installed, STIS and ACS repaired, new batteries and gyroscopes, and a capture fixture for a future deorbit.",'sm'],
      ['juin 2024','June 2024','Un seul gyroscope','One-gyro mode',"Trois des six gyroscopes fonctionnent encore. Hubble n'en utilise plus qu'un et garde un autre en réserve ; la plupart des observations ne sont pas affectées.","Three of the six gyroscopes still work. Hubble now uses only one and keeps another in reserve; most observations are unaffected.",'gyro']
    ],
    ops:[
      ['Programme scientifique et données','Science programme and data','STScI, Baltimore','STScI, Baltimore','pdata'],
      ['Liaison','Link','bande S, par les satellites relais TDRS','S band, via the TDRS relay satellites','primer'],
      ['Accès exclusif','Exclusive access','en général 6 mois après l\'observation, puis données publiques','usually 6 months after observation, then public','pdata'],
      ['Archive','Archive','MAST (Barbara A. Mikulski Archive for Space Telescopes)','MAST (Barbara A. Mikulski Archive for Space Telescopes)','pdata']
    ],
    chain:{
      intro:["Le pipeline de production du STScI traite automatiquement chaque pose avec les meilleurs fichiers de calibration du moment, et retraite l'archive quand ils changent.",
             "STScI's production pipeline automatically processes every exposure with the best calibration files available, and reprocesses the archive when they change."],
      steps:[
        { lv:'_raw', n:['Télémétrie découpée en poses','Telemetry split into exposures'], x:['Les données reçues sont mises en forme et découpées en fichiers FITS bruts, un par pose.','Received data are edited and split into raw FITS files, one per exposure.'], sw:'STScI', r:'pdata' },
        { lv:'_flt  _flc', n:['Calibration de chaque pose','Calibration of each exposure'], x:['Biais, courant d\'obscurité, champ plat, conversion en électrons ; _flc ajoute la correction de l\'efficacité de transfert de charge des CCD.','Bias, dark current, flat field, conversion to electrons; _flc adds the correction for CCD charge transfer efficiency.'], sw:'HSTCal (calwf3, calacs, calstis), CalCOS', r:['pdata','wfc3','acs'] },
        { lv:'_drz  _drc', n:['Combinaison des poses','Combining exposures'], x:['AstroDrizzle corrige la distorsion géométrique et combine les poses décalées en une seule image.','AstroDrizzle corrects the geometric distortion and combines dithered exposures into a single image.'], sw:'AstroDrizzle (drizzlepac)', r:'wfc3' },
        { lv:'HAP', n:['Produits avancés','Advanced products'], x:['Mosaïques par visite et multi-visites, et catalogues de sources, produits pour toute l\'archive.','Single-visit and multi-visit mosaics, and source catalogues, produced across the archive.'], sw:'Hubble Advanced Products', r:'pdata' },
        { lv:'MAST', n:['Archive et retraitement','Archive and reprocessing'], x:['Recherche et téléchargement (portail et astroquery). Une donnée en attente de retraitement est en général prête en quelques heures.','Search and download (portal and astroquery). Data queued for reprocessing are usually ready within a few hours.'], sw:'MAST', r:'pdata' }
      ]
    },
    rel:null
  },

  jwst: {
    arch:[
      ['Propulsion','Propulsion',"Propulseurs de correction d\'orbite (SCAT) à deux ergols, hydrazine et peroxyde d\'azote, un réservoir pour chacun, mis sous pression par de l\'hélium ; huit petits propulseurs à hydrazine (MRE-1) pour l\'orientation et la décharge des roues de réaction. Après quatre ans, il reste des ergols pour plus de vingt ans.","Orbit-correction thrusters (SCAT) using two propellants, hydrazine and dinitrogen tetroxide, one tank for each, pressurised by helium; eight small hydrazine thrusters (MRE-1) for attitude control and unloading the reaction wheels. After four years, enough propellant remains for more than twenty more years.",'jdprop'],
      ['Données','Data',"Un enregistreur à mémoire statique (SSR) stocke les données de l\'observatoire entre deux contacts avec le sol.","A solid-state recorder (SSR) stores the observatory's data between ground contacts.",'nasabus']
    ],
    checked:'2026-11-16',
    refs:{
      jdprop:{ t:'JWST Propulsion', p:'STScI, JWST User Documentation (JDox)', u:'https://jwst-docs.stsci.edu/jwst-observatory-hardware/jwst-spacecraft-bus/jwst-propulsion' },
      nasabus:{ t:'Webb : Spacecraft Bus', p:'NASA Science', u:'https://science.nasa.gov/mission/webb/spacecraft-bus' },
      dec:{ t:'Webb Blog, December 2021 (déploiements)', p:'NASA', u:'https://science.nasa.gov/blogs/webb/2021/12/' },
      sfn:{ t:'Astronomers breathe sigh of relief with final Webb telescope deployment milestone (10 janvier 2022)', p:'Spaceflight Now', u:'https://spaceflightnow.com/2022/01/10/astronomers-breathe-sigh-of-relief-with-final-webb-telescope-deployment-milestone/' },
      l2:{ t:'Webb has arrived at L2 (24 janvier 2022)', p:'ESA', u:'https://esa.int/Science_Exploration/Space_Science/Webb/Webb_has_arrived_at_L2' },
      ar:{ t:'STScI Annual Report 2022, The Future Is Here', p:'STScI', u:'https://www.stsci.edu/contents/annual-reports/2022/the-future-is-here' },
      rights:{ t:'JWST Data Rights and Duplications (cycle 5)', p:'STScI, JDox', u:'https://jwst-docs.stsci.edu/jwst-opportunities-and-policies/jwst-call-for-proposals-for-cycle-5/jwst-data-rights-and-duplications' },
      pipe:{ t:'JWST pipeline, Pipeline Stages', p:'STScI', u:'https://jwst-pipeline.readthedocs.io/en/stable/jwst/pipeline/main.html' },
      stages:{ t:'Stages of JWST Data Processing', p:'STScI, JDox', u:'https://jwst-docs.stsci.edu/jwst-science-calibration-pipeline/stages-of-jwst-data-processing' }
    },
    intro:["Webb est exploité par le STScI, à Baltimore, qui choisit aussi les observations, calibre les données et les archive dans MAST. Les données descendent chaque jour vers le Deep Space Network de la NASA.",
           "Webb is operated by STScI in Baltimore, which also selects the observations, calibrates the data and archives them in MAST. Data come down every day to NASA's Deep Space Network."],
    phases:[
      ['25 déc. 2021','25 Dec 2021','Lancement','Launch',"Ariane 5 depuis Kourou. Le voyage vers L2 dure un mois.","Ariane 5 from Kourou. The trip to L2 takes a month.",['fs','l2']],
      ['25 déc. 2021 – 8 janv. 2022','25 Dec 2021 – 8 Jan 2022','Déploiements','Deployments',"Panneau solaire, antenne, bouclier, tour, miroir secondaire, puis les deux ailes du primaire (bouton « Déploiement » de la vue 3D).","Solar array, antenna, sunshield, tower, secondary mirror, then the two primary wings ('Deployment' button in the 3D view).",['dec','sfn']],
      ['24 janv. 2022','24 Jan 2022','Arrivée autour de L2','Arrival around L2',"Une poussée de 297 secondes place Webb sur son orbite. Commence l'alignement des 18 segments, à quelques nanomètres près.","A 297-second burn puts Webb on its orbit. Aligning the 18 segments to within nanometres begins.",'l2'],
      ['janv. – juil. 2022','Jan – Jul 2022','Mise en service','Commissioning',"Environ six mois, jour et nuit : alignement de l'optique, réglage des quatre instruments et préparation de la chaîne de traitement.","About six months, around the clock: optics alignment, instrument checkout and pipeline preparation.",'ar'],
      ['12 juil. 2022','12 Jul 2022','Premières images, début de la science','First images, science begins',"Les premières images en couleurs marquent le début officiel des opérations scientifiques ; les données sont aussitôt publiques dans MAST.","The first full-colour images mark the official start of science operations; the data are immediately public in MAST.",'ar']
    ],
    ops:[
      ['Exploitation et données','Operations and data','STScI, Baltimore','STScI, Baltimore','ar'],
      ['Liaison science','Science link','bande Ka, jusqu\'à 28 Mbit/s, Deep Space Network','Ka band, up to 28 Mbit/s, Deep Space Network','ie'],
      ['Volume','Volume','jusqu\'à 57 Go par jour','up to 57 GB per day','ie'],
      ['Accès exclusif','Exclusive access','12 mois par défaut (petits et moyens programmes) ; aucun pour les grands programmes','12 months by default (small and medium programmes); none for large programmes','rights'],
      ['Archive','Archive','MAST','MAST','ar']
    ],
    chain:{
      intro:["La chaîne de calibration de Webb est un logiciel libre en Python, organisé en trois étapes. Les fichiers de référence (champs plats, obscurité, linéarité…) viennent du système CRDS et sont mis à jour en continu.",
             "Webb's calibration pipeline is open-source Python software in three stages. Reference files (flats, darks, linearity…) come from the CRDS system and are updated continuously."],
      steps:[
        { lv:'_uncal', n:['Rampes non calibrées','Uncalibrated ramps'], x:['Les détecteurs sont lus plusieurs fois pendant une pose : chaque pixel donne une « rampe » de valeurs croissantes.','Detectors are read several times during an exposure: each pixel gives a \'ramp\' of increasing values.'], sw:'MAST', r:'stages' },
        { lv:'_rate', n:['Étape 1 : détecteur','Stage 1: detector'], x:['Saturation, biais, linéarité, obscurité, sauts dus aux rayons cosmiques, puis pente de chaque rampe : un taux de comptage par pixel.','Saturation, bias, linearity, dark, cosmic-ray jumps, then the slope of each ramp: a count rate per pixel.'], sw:'calwebb_detector1', r:['pipe','stages'] },
        { lv:'_cal  _s2d  _x1d', n:['Étape 2 : chaque pose','Stage 2: each exposure'], x:['Selon le mode : champ plat, calibration absolue du flux, coordonnées sur le ciel ; extraction des spectres en 2D et 1D.','Depending on the mode: flat field, absolute flux calibration, sky coordinates; extraction of 2D and 1D spectra.'], sw:'calwebb_image2, calwebb_spec2', r:['pipe','stages'] },
        { lv:'_i2d  _s3d  _cat', n:['Étape 3 : combinaison','Stage 3: combination'], x:['Les poses sont recalées et combinées : mosaïque, cube spectral, spectres combinés, catalogue de sources. Des variantes traitent la coronographie, l\'interférométrie (AMI) et les séries temporelles.','Exposures are aligned and combined: mosaic, spectral cube, combined spectra, source catalogue. Variants handle coronagraphy, interferometry (AMI) and time series.'], sw:'calwebb_image3, spec3, coron3, ami3, tso3', r:['pipe','stages'] }
      ]
    },
    rel:null
  },

  euclid: {
    arch:[
      ['Propulsion','Propulsion',"Réservoir d\'hydrazine de 137,5 kg au centre du module de service ; quatre réservoirs d\'azote, 70 kg en tout, pour le pointage fin.","137.5 kg hydrazine tank at the centre of the service module; four nitrogen tanks, 70 kg in all, for fine pointing.",'racca'],
      ['Pointage','Pointing',"Quatre roues de réaction, qui font pivoter le satellite d\'un champ à l\'autre.","Four reaction wheels, which slew the satellite from one field to the next.",'racca'],
      ['Électronique','Electronics',"Électroniques chaudes de VIS et de NISP, ordinateur de bord et mémoire de masse, distribution de l\'énergie et batterie, émetteurs en bandes K et X, électronique du contrôle d\'attitude, sur les panneaux du module de service.","Warm electronics of VIS and NISP, on-board computer and mass memory, power distribution and battery, K- and X-band transmitters, attitude control electronics, on the service module panels.",'racca'],
      ['Optique arrière','Rear optics',"Sous la plaque de base : miroir tertiaire et lame dichroïque, qui envoie le visible vers VIS et l\'infrarouge vers NISP (voir « Trajet de la lumière »).","Below the baseplate: tertiary mirror and dichroic plate, which sends visible light to VIS and infrared to NISP (see “Light path”).",'racca']
    ],
    checked:'2026-11-16',
    refs:{
      tl:{ t:'Euclid, Timeline', p:'ESA', u:'https://www.cosmos.esa.int/web/euclid/timeline' },
      dr1tl:{ t:'Euclid, DR1 Timeline', p:'ESA', u:'https://www.cosmos.esa.int/web/euclid/dr1-timeline' },
      memo:{ t:'Euclid DR1 content, mémo EUCL-EST-ME-8-020 (projet, version 1.1)', p:'ESA', u:'https://www.cosmos.esa.int/documents/10647/12245842/DR1-memo_250624.pdf/' },
      sgs:{ t:'The Science Ground Segment', p:'Consortium Euclid', u:'https://www.euclid-ec.org/public/data/ground-segment/' },
      q1:{ t:'Euclid data release: Q1', p:'Consortium Euclid', u:'https://www.euclid-ec.org/science/q1/' },
      dpc:{ t:'Dabin et al. 2017, The Euclid Data Processing Challenges (arXiv:1701.08158)', p:'IAU Symposium 325', u:'https://arxiv.org/abs/1701.08158' }
    },
    intro:["Euclid est piloté depuis l'ESOC, à Darmstadt. Le centre des opérations scientifiques de l'ESA, à l'ESAC près de Madrid, planifie le relevé et met les données en forme ; le consortium Euclid les traite ensuite dans 9 centres de données scientifiques qui font tourner la même chaîne.",
           "Euclid is flown from ESOC in Darmstadt. ESA's Science Operations Centre at ESAC near Madrid plans the survey and formats the data; the Euclid Consortium then processes them in 9 Science Data Centres that all run the same pipeline."],
    phases:[
      ['1er juil. 2023','1 Jul 2023','Lancement','Launch',"Falcon 9 depuis Cap Canaveral, vers L2.","Falcon 9 from Cape Canaveral, to L2.",'tl'],
      ['14 févr. 2024','14 Feb 2024','Début du relevé','Survey starts',"Début du relevé nominal : environ 14 000 deg² en six ans, plus trois champs profonds.","Start of the nominal survey: about 14,000 deg² in six years, plus three deep fields.",['tl','e1']],
      ['mai 2024','May 2024','Premières observations publiées','Early Release Observations',"Publication des données des observations de démonstration.","Release of the Early Release Observations data.",'tl'],
      ['21 mai 2025','21 May 2025','Fin des données de DR1','End of DR1 data',"DR1 rassemble les 15 premiers mois du relevé large, depuis le 14 février 2024.","DR1 gathers the first 15 months of the Wide survey, since 14 February 2024.",'memo']
    ],
    ops:[
      ['Pilotage','Flight operations','ESOC, Darmstadt (ESA)','ESOC, Darmstadt (ESA)','e1'],
      ['Opérations scientifiques','Science operations','SOC de l\'ESA, ESAC (Espagne) : planification du relevé, contrôle rapide, mise en forme','ESA SOC, ESAC (Spain): survey planning, quick-look, formatting',['e1','sgs']],
      ['Traitement','Processing','consortium Euclid, 9 centres de données scientifiques (SDC)','Euclid Consortium, 9 Science Data Centres (SDCs)',['e1','sgs']],
      ['Liaison science','Science link','bande K, 55 Mbit/s, 4 h par jour','K band, 55 Mbit/s, 4 h per day','ops'],
      ['Volume','Volume','≈ 826 Gbit compressés par jour','≈ 826 Gbit compressed per day','e1'],
      ['Archive','Archive','ESA Euclid Science Archive ; copie à l\'IRSA (NASA)','ESA Euclid Science Archive; mirror at IRSA (NASA)','dr1']
    ],
    chain:{
      intro:["Les données sont classées en trois niveaux : LE1 (brutes), LE2 (images, catalogues et spectres calibrés), LE3 (produits pour la cosmologie). Chaque fonction de traitement est conçue par une unité du consortium (OU) puis exécutée dans les SDC ; chaque jeu de données est conservé dans au moins deux SDC.",
             "Data come in three levels: LE1 (raw), LE2 (calibrated images, catalogues and spectra), LE3 (products for cosmology). Each processing function is designed by a consortium unit (OU) and run in the SDCs; every dataset is kept in at least two SDCs."],
      steps:[
        { lv:'LE1', n:['Données brutes','Raw data'], x:['Le SOC convertit la télémétrie et les fichiers bruts en FITS et les verse dans l\'archive de traitement. Un traitement « au fil de l\'eau » surveille l\'état des instruments.','The SOC converts telemetry and raw files to FITS and ingests them into the processing archive. On-the-fly processing monitors instrument health.'], sw:['SOC, ESAC','SOC, ESAC'], r:['e1','memo'] },
        { lv:'LE2', n:['VIS, NIR, SIR, EXT : calibration','VIS, NIR, SIR, EXT: calibration'], x:['Nettoyage et calibration des images visibles (VIS), des images infrarouges (NIR), des spectres sans fente (SIR) et des images des télescopes au sol (EXT, filtres g, r, i, z).','Cleaning and calibration of visible images (VIS), infrared images (NIR), slitless spectra (SIR) and ground-based images (EXT, g, r, i, z filters).'], sw:['fonctions VIS, NIR, SIR, EXT','VIS, NIR, SIR, EXT functions'], r:['dpc','sgs'] },
        { lv:'LE2', n:['MER : fusion','MER: merging'], x:['Fusion de toutes les images : détection des sources, mosaïques et catalogue de flux dans les sept filtres.','Merging all images: source detection, mosaics and a flux catalogue in the seven filters.'], sw:['fonction MER','MER function'], r:'dpc' },
        { lv:'LE2', n:['PHZ, SPE, SHE : mesures','PHZ, SPE, SHE: measurements'], x:['Distances des galaxies par leurs couleurs (PHZ) et par leurs spectres (SPE), et mesure de leur forme pour le cisaillement gravitationnel (SHE).','Galaxy distances from their colours (PHZ) and spectra (SPE), and shape measurement for weak lensing (SHE).'], sw:['fonctions PHZ, SPE, SHE','PHZ, SPE, SHE functions'], r:'dpc' },
        { lv:'LE3', n:['Produits pour la cosmologie','Cosmology products'], x:['Agrégation des galaxies, cisaillement, amas : les mesures qui contraignent l\'énergie noire et la matière noire.','Galaxy clustering, shear, clusters: the measurements that constrain dark energy and dark matter.'], sw:['fonction LE3','LE3 function'], r:['dpc','dr1tl'] }
      ],
      note:["Une dixième unité, SIM, produit des données simulées pour tester toute la chaîne avant et pendant la mission.","A tenth unit, SIM, produces simulated data to test the whole pipeline before and during the mission."], noteR:'dpc'
    },
    rel:[
      ['19 mars 2025','19 Mar 2025','Q1',"Première publication rapide : ≈ 63 deg² des champs profonds.","First quick release: ≈ 63 deg² of the deep fields.",['tl','q1'],false],
      ['24 juin 2026','24 Jun 2026','Q2',"Deuxième publication rapide.","Second quick release.",'tl',false],
      ['12 nov. 2026','12 Nov 2026',['DR1, première partie','DR1, first part'],"Données brutes, images calibrées, catalogues et spectres (LE1 et LE2) sur ≈ 1 900 deg².","Raw data, calibrated images, catalogues and spectra (LE1 and LE2) over ≈ 1,900 deg².",['tl','dr1tl'],false],
      ['mi-2027','mid-2027',['DR1 complète','Full DR1'],"Ajoute les produits LE3 pour l'agrégation des galaxies et le cisaillement gravitationnel.","Adds the LE3 products for galaxy clustering and weak lensing.",'dr1tl',true],
      ['juin 2029','June 2029','DR2',"Date provisoire.","Tentative date.",'tl',true],
      ['oct. 2031','Oct 2031','DR3',"Date provisoire.","Tentative date.",'tl',true]
    ]
  },

  roman: {
    arch:[
      ['Propulsion','Propulsion',"Module de propulsion : quatre réservoirs d\'hydrazine, vannes et conduites vers les 24 propulseurs.","Propulsion module: four hydrazine tanks, valves and lines to the 24 thrusters.",'ntrs'],
      ['Pointage','Pointing',"Six roues de réaction de 20 kg, à fort couple pour passer vite d\'un champ à l\'autre ; centrale inertielle de quatre gyroscopes en pyramide.","Six 20 kg reaction wheels, with high torque to slew quickly between fields; inertial reference unit of four gyroscopes in a pyramid.",'ntrs'],
      ['Avionique','Avionics',"Six panneaux qui portent ordinateurs, mémoire de 9 To, énergie, communications et pointage, et rayonnent leur chaleur vers l\'espace.","Six panels carrying computers, the 9 TB recorder, power, communications and pointing, and radiating their heat to space.",'ntrs']
    ],
    checked:'2026-12-10',
    refs:{
      tl:{ t:'History of the Roman Mission', p:'NASA', u:'https://science.nasa.gov/mission/roman-space-telescope/timeline' },
      ero:{ t:'NASA Releases First Images from Nancy Grace Roman Space Telescope', p:'NASA', u:'https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/' }
    },
    intro:["Roman est piloté depuis le centre Goddard de la NASA. Le STScI, à Baltimore, planifie les observations, traite les images du grand champ et les archive avec l'ESA ; le centre de support scientifique, que l'IPAC exploite avec le Laboratoire d'astrophysique de Marseille, s'occupe du coronographe.",
           "Roman is operated from NASA Goddard. STScI in Baltimore plans the observations, processes the wide-field images and archives them, with ESA; the Science Support Center, run by IPAC with the Laboratoire d'Astrophysique de Marseille, handles the coronagraph."],
    phases:[
      ['2010','2010','Priorité de la décennie','Decadal priority',"Le projet, alors appelé WFIRST, est classé première priorité des grandes missions spatiales par la revue décennale américaine.","The project, then called WFIRST, is ranked top priority for a large space mission in the US decadal survey.",'tl'],
      ['20 mai 2020','20 May 2020','Nancy Grace Roman','Nancy Grace Roman',"La mission prend le nom de la première astronome en chef de la NASA.","The mission is named after NASA's first chief astronomer.",'tl'],
      ['7 nov. 2024','7 Nov 2024','Livraison du télescope','Telescope delivered',"Dernière grande livraison : l'ensemble optique arrive au centre Goddard.","Last major delivery: the optical telescope assembly arrives at Goddard.",'tl'],
      ['12 déc. 2024 – 8 janv. 2025','12 Dec 2024 – 8 Jan 2025','Assemblage','Integration',"Télescope et instruments sont montés sur leur structure porteuse, puis l'ensemble est fixé au module de service.","Telescope and instruments are mounted on their carrier, then the payload is joined to the spacecraft.",'tl'],
      ['4 déc. 2025','4 Dec 2025','Observatoire terminé','Observatory complete',"Fin de la construction ; viennent ensuite les essais acoustiques, de vibration et de déploiement.","Construction is complete; acoustic, vibration and deployment tests follow.",'tl'],
      ['30 août 2026','30 Aug 2026','Lancement','Launch',"Falcon Heavy depuis Kennedy. Panneaux solaires et pare-soleil inférieur se déploient 83 minutes après le décollage.","Falcon Heavy from Kennedy. The solar panels and lower sunshade deploy 83 minutes after liftoff.",'launch'],
      ['7 déc. 2026','7 Dec 2026','Premières images','First images',"La NASA publie sept premières vues, plus tôt que le début 2027 annoncé : six images du grand champ (nébuleuses de la Carène et d'Orion, centre de la Galaxie, Grand Nuage de Magellan, galaxie Fornax A, amas Abell 3128) et une démonstration du coronographe sur l'étoile Beta Carinae.","NASA releases seven first views, earlier than the announced early 2027: six wide-field images (Carina and Orion nebulae, Galactic centre, Large Magellanic Cloud, the galaxy Fornax A, the cluster Abell 3128) and a coronagraph demonstration on the star Beta Carinae.",'ero']
    ],
    ops:[
      ['Pilotage','Flight operations','NASA Goddard (centre des opérations de la mission)','NASA Goddard (Mission Operations Center)','gs'],
      ['Science et archive','Science and archive','STScI et ESA (centre des opérations scientifiques)','STScI and ESA (Science Operations Center)','gs'],
      ['Coronographe','Coronagraph','IPAC et LAM (centre de support scientifique), JPL','IPAC and LAM (Science Support Center), JPL','gs'],
      ['Liaison science','Science link','bande Ka, jusqu\'à 500 Mbit/s','Ka band, up to 500 Mbit/s','gs'],
      ['Volume','Volume','≈ 1,4 To par jour, jusqu\'à 20 Po sur 5 ans',"≈ 1.4 TB per day, up to 20 PB over 5 years",['gs','esa']],
      ['Accès','Access','toutes les données publiques, sans période réservée','all data public, no proprietary period','data']
    ],
    chain:{
      intro:["Les produits sont rangés en niveaux de 1 à 4, plus un niveau 5 pour les contributions de la communauté. Ils sont distribués par MAST et peuvent être analysés directement dans le nuage, sur la plateforme Roman Research Nexus.",
             "Products are organised in levels 1 to 4, plus a level 5 for community contributions. They are distributed by MAST and can be analysed directly in the cloud on the Roman Research Nexus platform."],
      steps:[
        { lv:'L1', n:['Rampes du détecteur','Detector ramps'], x:['Les lectures successives de chaque pixel pendant la pose, non calibrées.','Successive reads of each pixel during the exposure, uncalibrated.'], sw:'STScI', r:'data' },
        { lv:'L2', n:['Pose calibrée','Calibrated exposure'], x:['Image en deux dimensions de chaque pose, calibrée.','Calibrated two-dimensional image of each exposure.'], sw:'RomanCal', r:'data' },
        { lv:'L3', n:['Visite combinée','Combined visit'], x:['Combinaison des poses d\'une même visite.','Combination of the exposures of a single visit.'], sw:'RomanCal', r:'data' },
        { lv:'L4', n:['Catalogues','Catalogues'], x:['Catalogues de sources, un par filtre.','Source catalogues, one per filter.'], sw:'MAST', r:'data' },
        { lv:'L5', n:['Produits de la communauté','Community products'], x:['Produits contribués par les équipes, dont celles des grands relevés.','Products contributed by the teams, including those of the large surveys.'], sw:'Roman Research Nexus', r:'data' }
      ]
    },
    rel:null
  },

  spitzer: {
    checked:'2026-11-19',
    refs:{
      seip:{ t:'Spitzer Enhanced Imaging Products', p:'IRSA (Caltech/IPAC)', u:'https://irsa.ipac.caltech.edu/data/SPITZER/Enhanced/SEIP/overview.html' }
    },
    intro:["Spitzer, la dernière des quatre « grands observatoires » de la NASA, était géré par le JPL. Le Spitzer Science Center, au Caltech, choisissait les observations, traitait les données et les distribuait ; l'archive est aujourd'hui à l'IRSA, au Caltech/IPAC.",
           "Spitzer, the last of NASA's four Great Observatories, was managed by JPL. The Spitzer Science Center, at Caltech, selected the observations, processed the data and distributed them; the archive is now at IRSA, at Caltech/IPAC."],
    phases:[
      ['25 août 2003','25 Aug 2003','Lancement','Launch',"Une fusée Delta II 7920H le lance depuis Cap Canaveral sur une orbite autour du Soleil, dans le sillage de la Terre.","A Delta II 7920H rocket launches it from Cape Canaveral into an orbit around the Sun, trailing the Earth.",['qf','mo']],
      ['oct. 2003','Oct 2003','Télescope froid','Telescope cold',"Le télescope, lancé à température ambiante, atteint 5,6 K en 41 jours, en rayonnant vers l'espace et grâce à la vapeur d'hélium.","The telescope, launched at room temperature, reaches 5.6 K in 41 days, by radiating to space and with the helium vapour.",'w04'],
      ['1er déc. 2003','1 Dec 2003','Début des observations','Science begins',"Après 63 jours de mise en service et 35 jours de vérification scientifique, les observations courantes commencent. En décembre, SIRTF prend le nom de Spitzer.","After 63 days of in-orbit checkout and 35 days of science verification, routine observations begin. In December, SIRTF is renamed Spitzer.",'thb'],
      ['15 mai 2009','15 May 2009','Fin de l\'hélium','Helium runs out',"L'hélium s'épuise après 5,75 ans, cinq mois de plus que prévu : fin de la mission froide.","The helium runs out after 5.75 years, five months longer than expected: end of the cold mission.",['mo','qf']],
      ['27 juil. 2009','27 Jul 2009','Mission chaude','Warm mission',"Le télescope se stabilise vers 28 K. Les voies à 3,6 et 4,5 µm d'IRAC continuent d'observer.","The telescope settles near 28 K. IRAC's 3.6 and 4.5 µm channels keep observing.",['mo','hb']],
      ['30 janv. 2020','30 Jan 2020','Fin de mission','End of mission',"Le satellite est mis en sommeil sur commande du sol, après plus de seize ans dans l'espace.","The spacecraft is put to sleep by command from the ground, after more than sixteen years in space.",['thb','mo']]
    ],
    ops:[
      ['Programme','Programme','NASA, Jet Propulsion Laboratory','NASA, Jet Propulsion Laboratory','qf'],
      ['Science et données','Science and data','Spitzer Science Center (Caltech)','Spitzer Science Center (Caltech)','w04'],
      ['Liaison','Downlink','deux contacts par jour, ≈ 1,1 Go de données par jour','two contacts a day, ≈ 1.1 GB of data a day','w04'],
      ['Grands programmes','Large programmes','32 programmes Legacy, 8 691 h, pendant la mission froide · 42 programmes d\'exploration, 38 412 h, pendant la mission chaude','32 Legacy programmes, 8,691 h, during the cold mission · 42 exploration programmes, 38,412 h, during the warm mission','thb'],
      ['Archive','Archive','Spitzer Heritage Archive, à l\'IRSA','Spitzer Heritage Archive, at IRSA','thb']
    ],
    chain:{
      intro:["Le Spitzer Science Center rangeait les produits en niveaux, chaque niveau tiré du précédent par les pipelines de la mission.",
             "The Spitzer Science Center organised the products into levels, each level derived from the previous one by the mission pipelines."],
      steps:[
        { lv:'L0', n:['Données brutes','Raw data'], x:['Les données non traitées, mises au format FITS.','The unprocessed data, packaged in FITS format.'], r:'thb' },
        { lv:'L1', n:['BCD','BCD'], x:['Données de base calibrées : une image par pose, en MJy/sr, avec son image d\'incertitude et son masque.','Basic Calibrated Data: one image per exposure, in MJy/sr, with its uncertainty image and its mask.'], r:'thb' },
        { lv:'L2', n:['Post-BCD','Post-BCD'], x:['Produits de plus haut niveau : mosaïques, poses additionnées, spectres extraits.','Higher-level products: mosaics, co-added exposures, extracted spectra.'], r:'thb' },
        { lv:'L3', n:['Produits améliorés','Enhanced products'], x:['Après la mission : mosaïques homogènes d\'IRAC et de MIPS 24 µm sur toutes les observations, et leur catalogue de sources (SEIP).','After the mission: uniform IRAC and MIPS 24 µm mosaics of all the observations, and their source catalogue (SEIP).'], r:'seip' }
      ]
    },
    rel:[
      ['nov. 2009','Nov 2009',['Spitzer Heritage Archive','Spitzer Heritage Archive'],"L'interface web de l'archive sert aussi les données propriétaires et devient l'archive de Spitzer.","The archive's web interface also serves proprietary data and becomes the Spitzer archive.",'thb',false]
    ]
  },
  fermi: {
    checked:'2026-11-19',
    refs:{
      doe:{ t:'GLAST Observatory Renamed for Fermi, Reveals Entire Gamma-Ray Sky (26 août 2008)', p:'U.S. Department of Energy, Office of Science', u:'https://science.osti.gov/Science-Features/News-Archive/Science-Headlines/2008/08-26-08' },
      ligo:{ t:'Gravitational Waves and Gamma-Rays from a Binary Neutron Star Merger: GW170817 and GRB 170817A', p:'LIGO, Virgo, Fermi-GBM et INTEGRAL', u:'https://ligo.org/wp-content/uploads/2024/07/GW170817GRB.pdf' },
      prep:{ t:'Fermi LAT, Data Preparation', p:'Fermi Science Support Center', u:'https://fermi.gsfc.nasa.gov/ssc/data/analysis/scitools/data_preparation.html' },
      dr4:{ t:'Ballet et al. 2023, Fermi Large Area Telescope Fourth Source Catalog Data Release 4 (4FGL-DR4)', p:'arXiv:2307.12546', u:'https://arxiv.org/abs/2307.12546' }
    },
    intro:["Fermi est une mission de la NASA menée avec le département de l'Énergie des États-Unis et des partenaires en France, en Allemagne, en Italie, au Japon et en Suède. Le Fermi Science Support Center, à Goddard, distribue les données, toutes publiques, et les logiciels pour les analyser.",
           "Fermi is a NASA mission run with the U.S. Department of Energy and partners in France, Germany, Italy, Japan and Sweden. The Fermi Science Support Center, at Goddard, distributes the data, all public, and the software to analyse them."],
    phases:[
      ['11 juin 2008','11 Jun 2008','Lancement','Launch',"Une Delta II Heavy le lance depuis Cap Canaveral, sous le nom de GLAST, vers une orbite basse à environ 565 km.","A Delta II Heavy launches it from Cape Canaveral, under the name GLAST, into a low orbit at about 565 km.",['fs','cic']],
      ['26 août 2008','26 Aug 2008','Il devient Fermi','It becomes Fermi',"GLAST prend le nom d'Enrico Fermi. Première carte du ciel gamma, obtenue en 95 heures d'observation ; le GBM a déjà vu 31 sursauts.","GLAST is renamed after Enrico Fermi. First map of the gamma-ray sky, made from 95 hours of observation; the GBM has already seen 31 bursts.",'doe'],
      ['août 2009','Aug 2009','Données du LAT publiques','LAT data public',"Environ 14 mois après le lancement, les photons du LAT deviennent publics, comme ceux du GBM depuis le début.","About 14 months after launch, the LAT photons become public, like those of the GBM from the start.",'cic'],
      ['17 août 2017','17 Aug 2017','GW170817','GW170817',"Le GBM détecte un sursaut gamma court 1,7 s après les ondes gravitationnelles de la fusion de deux étoiles à neutrons : première observation commune.","The GBM detects a short gamma-ray burst 1.7 s after the gravitational waves from the merger of two neutron stars: the first joint observation.",'ligo'],
      ['2018','2018','Panneau bloqué','Array stuck',"Une anomalie du mécanisme d'orientation d'un panneau solaire limite désormais fortement les pivotements rapides vers les sursauts.","An anomaly in a solar array drive now severely limits fast repointing towards bursts.",'cic'],
      ['2023','2023','Catalogue 4FGL-DR4','4FGL-DR4 catalogue',"14 ans de données du LAT : 7 194 sources gamma, dont 546 nouvelles.","14 years of LAT data: 7,194 gamma-ray sources, 546 of them new.",'dr4']
    ],
    ops:[
      ['Programme','Programme','NASA, avec le département de l\'Énergie','NASA, with the Department of Energy','fs'],
      ['Données et outils','Data and tools','Fermi Science Support Center (NASA Goddard)','Fermi Science Support Center (NASA Goddard)','cic'],
      ['Liaison','Downlink','bande Ku, 40 Mbit/s, 10 à 11 contacts par jour','Ku band, 40 Mbit/s, 10 to 11 contacts a day','cic'],
      ['Accès','Access','toutes les données sont publiques','all data are public','cic'],
      ['Logiciel','Software','Fermitools (LAT)','Fermitools (LAT)','prep']
    ],
    chain:{
      intro:["Le LAT produit des listes de photons. L'analyse part du fichier de photons et du fichier de pointage, puis applique des sélections standard avant de mesurer flux et spectres.",
             "The LAT produces photon lists. Analysis starts from the photon file and the pointing file, then applies standard selections before measuring fluxes and spectra."],
      steps:[
        { lv:'_PH', n:['Fichier de photons','Photon file'], x:['Les photons d\'une région, d\'une période et d\'un domaine d\'énergie, tirés du LAT Data Server.','The photons of a region, a period and an energy range, from the LAT Data Server.'], r:'prep' },
        { lv:'_SC', n:['Fichier de pointage','Pointing file'], x:['L\'historique de la direction du satellite et du temps de pose, indispensable pour l\'exposition.','The history of the spacecraft pointing and of the exposure time, needed for the exposure.'], r:'prep' },
        { lv:'gtselect', n:['Sélection','Selection'], x:['Classe d\'événements, énergie, région ; photons à plus de 90° du zénith écartés (lueur de la Terre).','Event class, energy, region; photons more than 90° from the zenith removed (Earth glow).'], sw:'Fermitools', r:'prep' },
        { lv:'gtmktime', n:['Bons intervalles','Good time intervals'], x:['Ne garde que les périodes où les données et la configuration du LAT sont bonnes.','Keeps only the periods when the data and the LAT configuration are good.'], sw:'Fermitools', r:'prep' },
        { lv:'4FGL', n:['Catalogue','Catalogue'], x:['Détection et caractérisation de toutes les sources sur l\'ensemble des données : 4FGL-DR4, 14 ans.','Detection and characterisation of all sources over the whole data set: 4FGL-DR4, 14 years.'], r:'dr4' }
      ]
    },
    rel:[
      ['2023','2023',['4FGL-DR4','4FGL-DR4'],"7 194 sources gamma, 14 ans de données, de 50 MeV à 1 TeV.","7,194 gamma-ray sources, 14 years of data, from 50 MeV to 1 TeV.",'dr4',false]
    ]
  },
  kepler: {
    checked:'2026-11-19',
    refs:{},
    intro:["Kepler est une mission Discovery de la NASA, dirigée par l'Ames Research Center ; le JPL a géré la construction du véhicule par Ball Aerospace. Le Science Operations Center d'Ames traitait les données, archivées à MAST ; la liste des candidats est tenue au NASA Exoplanet Archive.",
           "Kepler is a NASA Discovery mission led by the Ames Research Center; JPL managed the construction of the spacecraft by Ball Aerospace. The Science Operations Center at Ames processed the data, archived at MAST; the candidate list is kept at the NASA Exoplanet Archive."],
    phases:[
      ['7 mars 2009','7 Mar 2009','Lancement','Launch',"Une Delta II le lance depuis Cap Canaveral vers une orbite autour du Soleil, dans le sillage de la Terre.","A Delta II launches it from Cape Canaveral into an orbit around the Sun, trailing the Earth.",'nasa'],
      ['13 mai 2009','13 May 2009','Début des observations','Science begins',"Fin de la mise en service : le photomètre commence à fixer son champ entre le Cygne et la Lyre.","End of commissioning: the photometer starts staring at its field between Cygnus and Lyra.",'nasa'],
      ['janv. 2010','Jan 2010','Premières planètes','First planets',"Cinq planètes géantes chaudes, Kepler-4 b à 8 b, trouvées dans les six premières semaines.","Five hot giant planets, Kepler-4 b to 8 b, found in the first six weeks.",'nasa'],
      ['mai 2013','May 2013','Panne d\'une deuxième roue','Second wheel fails',"Après une première panne en juillet 2012, une deuxième roue de réaction lâche : Kepler ne peut plus fixer son champ.","After a first failure in July 2012, a second reaction wheel fails: Kepler can no longer hold its field.",'nasa'],
      ['30 mai 2014','30 May 2014','Mission K2','K2 mission',"Kepler observe désormais des champs successifs le long de l'écliptique, en équilibrant la pression de la lumière du Soleil.","Kepler now observes successive fields along the ecliptic, balancing the pressure of sunlight.",'nasa'],
      ['30 oct. 2018','30 Oct 2018','Fin de la mission','End of mission',"Ergols épuisés : la NASA met fin à la mission, avec plus de 2 600 planètes découvertes.","Out of propellant: NASA ends the mission, with more than 2,600 planets discovered.",'nasa']
    ],
    ops:[
      ['Programme','Programme','NASA, programme Discovery ; Ames Research Center','NASA, Discovery programme; Ames Research Center','pk'],
      ['Construction','Construction','Ball Aerospace ; gestion du projet par le JPL','Ball Aerospace; project managed by JPL','pk'],
      ['Liaison','Downlink','bande Ka, un jour par mois','Ka band, one day a month','pk'],
      ['Archives','Archives','MAST (données) · NASA Exoplanet Archive (candidats)','MAST (data) · NASA Exoplanet Archive (candidates)','kih']
    ],
    chain:{
      intro:["Au sol, le pipeline du Science Operations Center calibre les pixels, mesure l'éclat de chaque cible, corrige les effets de l'instrument, puis cherche les transits ; les signaux retenus deviennent des « Kepler Objects of Interest » (KOI).",
             "On the ground, the Science Operations Center pipeline calibrates the pixels, measures each target's brightness, corrects instrumental effects, then searches for transits; the signals kept become Kepler Objects of Interest (KOI)."],
      steps:[
        { lv:'CAL', n:['Calibration','Calibration'], x:['Pixels des cibles corrigés du biais, du courant d\'obscurité et du traînage.','Target pixels corrected for bias, dark current and smear.'], sw:'SOC', r:'kih' },
        { lv:'PA', n:['Photométrie','Photometry'], x:['Somme des pixels de chaque étoile : flux SAP.','Sum of each star\'s pixels: SAP flux.'], sw:'SOC', r:'kih' },
        { lv:'PDC', n:['Correction','Correction'], x:['Effets de l\'instrument retirés : flux PDCSAP.','Instrumental effects removed: PDCSAP flux.'], sw:'SOC', r:'kih' },
        { lv:'KOI', n:['Candidats','Candidates'], x:['Transits repérés puis vérifiés : candidats planètes.','Transits found then vetted: planet candidates.'], r:'nasa' }
      ]
    },
    rel:[
      ['2009–2018','2009–2018',['Par trimestre','By quarter'],"Les données ont été publiées trimestre par trimestre à l'archive MAST ; elles sont toutes publiques.","The data were released quarter by quarter at the MAST archive; they are all public.",'kih',false]
    ]
  },
  tess: {
    checked:'2026-11-19',
    refs:{
      start:{ t:'TESS Spacecraft Starts Science Operations', p:'TESS Science Support Center (HEASARC)', u:'https://heasarc.gsfc.nasa.gov/docs/tess/tess-spacecraft-starts-science-operations.html' },
      two:{ t:'April 18th marks the two-year anniversary of TESS in space', p:'TESS Science Support Center (HEASARC)', u:'https://heasarc.gsfc.nasa.gov/docs/tess/april-18th-marks-the-two-year-anniversary-of-tess-in-space.html' }
    },
    intro:["TESS est une mission de la NASA dirigée par le MIT. Les données sont traitées par le Science Processing Operations Center (SPOC), à l'Ames Research Center de la NASA, et par le Quick Look Pipeline du MIT ; elles sont publiques sans délai, à l'archive MAST.",
           "TESS is a NASA mission led by MIT. The data are processed by the Science Processing Operations Center (SPOC), at NASA's Ames Research Center, and by MIT's Quick Look Pipeline; they are public without delay, at the MAST archive."],
    phases:[
      ['18 avril 2018','18 Apr 2018','Lancement','Launch',"Une Falcon 9 le lance depuis Cap Canaveral ; un survol de la Lune l'aide ensuite à rejoindre son orbite de 13,7 jours.","A Falcon 9 launches it from Cape Canaveral; a lunar flyby then helps it reach its 13.7-day orbit.",['winn','eo']],
      ['25 juil. 2018','25 Jul 2018','Début des observations','Science begins',"Premier secteur observé ; ensuite, une moitié du ciel par an, découpée en 13 secteurs.","First sector observed; then one hemisphere a year, cut into 13 sectors.",['start','winn']],
      ['juil. 2020','Jul 2020','Fin de la mission principale','End of prime mission',"Deux ans, les deux hémisphères : 45 planètes confirmées et plus de 1 700 candidats en avril 2020. Prolongation jusqu'en octobre 2022.","Two years, both hemispheres: 45 confirmed planets and more than 1,700 candidates in April 2020. Extended to October 2022.",'two'],
      ['missions étendues','extended missions',"Le ciel presque entier","Almost the whole sky","Les missions suivantes portent la couverture à près de 100 % du ciel et raccourcissent la cadence des images complètes, à 10 min puis 200 s.","The following missions bring coverage to nearly 100% of the sky and shorten the full-frame cadence, to 10 min then 200 s.",'winn'],
      ['2024','2024','≈ 7 000 candidats','≈ 7,000 candidates',"Environ 7 000 candidats planètes, dont plusieurs centaines confirmés par la mesure de leur masse.","About 7,000 planet candidates, several hundred of them confirmed by measuring their mass.",'winn']
    ],
    ops:[
      ['Programme','Programme','NASA ; mission dirigée par le MIT','NASA; mission led by MIT','fs'],
      ['Traitement','Processing','SPOC (NASA Ames) · Quick Look Pipeline (MIT)','SPOC (NASA Ames) · Quick Look Pipeline (MIT)','winn'],
      ['Liaison','Downlink','bande Ka, 100 Mbit/s, au périgée','Ka band, 100 Mbit/s, at perigee','hto'],
      ['Accès','Access','public sans délai, à l\'archive MAST','public without delay, at the MAST archive','winn'],
      ['Suivi au sol','Ground follow-up','ExoFOP-TESS','ExoFOP-TESS','winn']
    ],
    chain:{
      intro:["Le SPOC transforme les poses en images calibrées, puis en courbes de lumière, et cherche les transits ; les candidats deviennent des « TESS Objects of Interest » (TOI).",
             "SPOC turns the exposures into calibrated images, then into light curves, and searches them for transits; the candidates become TESS Objects of Interest (TOI)."],
      steps:[
        { lv:'_ffic', n:['Images complètes','Full-frame images'], x:['Chaque caméra et chaque CCD, calibrés, à la cadence de la mission.','Every camera and CCD, calibrated, at the mission cadence.'], sw:'SPOC', r:'winn' },
        { lv:'_tp', n:['Images de cibles','Target pixel files'], x:['Petites images, typiquement de 11 × 11 pixels, autour des étoiles choisies, toutes les 120 s ou 20 s.','Small images, typically 11 × 11 pixels, around selected stars, every 120 s or 20 s.'], sw:'SPOC', r:'winn' },
        { lv:'_lc', n:['Courbes de lumière','Light curves'], x:['Éclat de chaque cible au cours du temps, corrigé des effets de l\'instrument (PDCSAP).','Brightness of each target over time, corrected for instrumental effects (PDCSAP).'], sw:'SPOC', r:'winn' },
        { lv:'TOI', n:['Candidats','Candidates'], x:['Transits repérés et vérifiés : candidats planètes, à confirmer depuis le sol.','Transits found and vetted: planet candidates, to be confirmed from the ground.'], r:'winn' }
      ]
    },
    rel:[
      ['depuis 2018','since 2018',['Un secteur par mois','One sector a month'],"Les données de chaque secteur sont publiées à l'archive MAST, sans période réservée.","The data of each sector are released at the MAST archive, with no proprietary period.",'winn',false]
    ]
  },
  swift: {
    checked:'2026-11-20',
    refs:{
      ta:{ t:'The Swift Technical Handbook, Mission Overview', p:'NASA Goddard, Swift', u:'https://swift.gsfc.nasa.gov/proposals/tech_appd/swiftta_v17/node7.html' },
      arch:{ t:'Swift Archive', p:'HEASARC (NASA)', u:'https://heasarc.gsfc.nasa.gov/docs/swift/archive/' },
      uk:{ t:'UK Swift Science Data Centre', p:'Université de Leicester', u:'https://www.swift.ac.uk/' }
    },
    intro:["Swift est une mission de la NASA, construite et exploitée avec l'Italie et le Royaume-Uni. Le centre des opérations, à Penn State, programmait les observations : jusqu'à 75 cibles par jour, et des demandes urgentes envoyées en quelques minutes. Toutes les données étaient publiques dès leur traitement.",
           "Swift is a NASA mission, built and operated with Italy and the United Kingdom. The operations centre, at Penn State, scheduled the observations: up to 75 targets a day, and urgent requests uplinked within minutes. All data were public as soon as they were processed."],
    phases:[
      ['20 nov. 2004','20 Nov 2004','Lancement','Launch',"Une Delta II le place en orbite basse, vers 600 km, inclinée de 20,6°. Il est prévu pour deux ans.","A Delta II puts it in low orbit, around 600 km, inclined at 20.6°. It is designed for two years.",['wiki','end']],
      ['9 mai 2005','9 May 2005','Premier sursaut court localisé','First short burst pinned down',"GRB 050509B dure 0,03 s ; le XRT en capte 11 photons X. C'est la première lueur rémanente observée d'un sursaut court.","GRB 050509B lasts 0.03 s; the XRT catches 11 X-ray photons from it. It is the first afterglow ever seen from a short burst.",'end'],
      ['23 avril 2009','23 April 2009','GRB 090423','GRB 090423',"Un sursaut dont la lumière a voyagé environ 13 milliards d'années : l'explosion d'une étoile dans l'Univers très jeune.","A burst whose light travelled about 13 billion years: the explosion of a star in the very young Universe.",'wiki'],
      ['17 août 2017','17 Aug 2017','La kilonova de GW170817','The kilonova of GW170817',"L'UVOT observe en ultraviolet la kilonova née de la fusion de deux étoiles à neutrons, repérée par ses ondes gravitationnelles.","The UVOT observes in the ultraviolet the kilonova born from the merger of two neutron stars, spotted through its gravitational waves.",'wiki'],
      ['2018','2018','Il devient Neil Gehrels Swift','It becomes Neil Gehrels Swift',"La mission prend le nom de son responsable scientifique, mort en 2017.","The mission is renamed after its principal investigator, who died in 2017.",'end'],
      ['9 oct. 2022','9 Oct 2022','GRB 221009A','GRB 221009A',"L'un des sursauts les plus proches et les plus brillants jamais vus.","One of the closest and brightest bursts ever seen.",'wiki'],
      ['mars–avril 2024','Mar–Apr 2024','Deux gyroscopes','Two gyroscopes',"Un deuxième gyroscope sur quatre tombe en panne ; un nouveau logiciel permet de pointer avec deux seulement, et les observations reprennent.","A second gyroscope out of four fails; new software allows pointing with only two, and observations resume.",'wiki'],
      ['2025–2026','2025–2026','Tentative de sauvetage','Rescue attempt',"Freinée par la haute atmosphère, gonflée par l'activité du Soleil, l'orbite baisse. La NASA confie à Katalyst un remorqueur robotique, lancé le 3 juillet 2026 ; le 19 août, il renonce au rendez-vous à cause d'un problème de contrôle d'attitude.","Dragged by the upper atmosphere, swollen by solar activity, the orbit decays. NASA hires Katalyst for a robotic tug, launched on 3 July 2026; on 19 August it gives up the rendezvous because of an attitude-control problem.",'wiki'],
      ['20 oct. 2026','20 Oct 2026','Dernière observation','Last observation',"Sous 275 km d'altitude, Swift fait sa dernière observation. Bilan : plus de 2 000 sursauts gamma, plus de 1 400 supernovae, environ 7 000 articles.","Below 275 km, Swift makes its last observation. Tally: over 2,000 gamma-ray bursts, more than 1,400 supernovae, about 7,000 papers.",'end'],
      ['4 nov. 2026','4 Nov 2026','Rentrée','Re-entry',"Swift rentre dans l'atmosphère au-dessus du nord de Sumatra, en Indonésie, presque 22 ans après son lancement.","Swift re-enters the atmosphere over northern Sumatra, Indonesia, almost 22 years after launch.",'reent']
    ],
    ops:[
      ['Programme','Programme','NASA (Goddard), avec l\'Italie et le Royaume-Uni','NASA (Goddard), with Italy and the United Kingdom','g04'],
      ['Opérations','Operations','centre des opérations de mission à Penn State','Mission Operations Center at Penn State','g04'],
      ['Programmation','Scheduling','jusqu\'à 75 cibles indépendantes par jour','up to 75 independent targets a day','end'],
      ['Alertes','Alerts','position d\'un sursaut transmise au sol en ≈ 15 s','burst position relayed to the ground in ≈ 15 s','ta'],
      ['Archive','Archive','HEASARC ; copies en Italie et au Royaume-Uni','HEASARC; copies in Italy and the United Kingdom','arch']
    ],
    chain:{
      intro:["Deux circuits : les alertes, envoyées dans les secondes qui suivent un sursaut pour que d'autres télescopes se tournent vers lui, et les données complètes, transmises au sol plusieurs fois par jour puis traitées et archivées.",
             "Two paths: the alerts, sent within seconds of a burst so that other telescopes can turn to it, and the full data, downlinked several times a day, then processed and archived."],
      steps:[
        { lv:'Alerte', n:['Alerte immédiate','Immediate alert'], x:['La position calculée à bord par BAT, puis celles du XRT et de l\'UVOT, sont relayées par satellite et diffusées par le réseau GCN.','The position computed on board by BAT, then those of the XRT and UVOT, are relayed by satellite and broadcast through the GCN network.'], r:'ta' },
        { lv:'Niveau 1', n:['Données brutes','Raw data'], x:['La télémétrie de chaque instrument, convertie en fichiers FITS.','The telemetry of each instrument, converted into FITS files.'], r:'arch' },
        { lv:'Niveau 2', n:['Données étalonnées','Calibrated data'], x:['Événements nettoyés et images étalonnées, par instrument.','Cleaned events and calibrated images, for each instrument.'], sw:'HEASoft', r:'arch' },
        { lv:'Niveau 3', n:['Produits','Products'], x:['Images, spectres et courbes de lumière standard ; au Royaume-Uni, courbes de lumière X de chaque sursaut produites automatiquement.','Standard images, spectra and light curves; in the UK, X-ray light curves of every burst produced automatically.'], sw:'HEASoft', r:['arch','uk'] }
      ]
    },
    rel:[
      ['2004–2026','2004–2026',['Au fil de l\'eau','As they come'],"Les données de chaque observation sont publiques dès leur traitement, sans période réservée.","Each observation's data are public as soon as they are processed, with no reserved period.",['g04','arch'],false]
    ]
  },
  integral: {
    checked:'2026-11-20',
    refs:{
      isdc:{ t:'INTEGRAL Science Data Centre', p:'Université de Genève', u:'https://www.isdc.unige.ch/integral/' },
      ligo:{ t:'Gravitational Waves and Gamma-Rays from a Binary Neutron Star Merger: GW170817 and GRB 170817A', p:'LIGO, Virgo, Fermi-GBM et INTEGRAL', u:'https://ligo.org/wp-content/uploads/2024/07/GW170817GRB.pdf' }
    },
    intro:["INTEGRAL est une mission de l'ESA, lancée par une fusée russe Proton, avec une participation des États-Unis. Elle était pilotée depuis l'ESOC, à Darmstadt ; le centre des opérations scientifiques, à l'ESAC, préparait les observations, choisies par appel à propositions, et l'ISDC, à Genève, traitait et archivait les données.",
           "INTEGRAL is an ESA mission, launched by a Russian Proton rocket, with participation from the United States. It was flown from ESOC, in Darmstadt; the science operations centre, at ESAC, prepared the observations, selected through calls for proposals, and the ISDC, in Geneva, processed and archived the data."],
    phases:[
      ['17 oct. 2002','17 Oct 2002','Lancement','Launch',"Une fusée Proton, depuis Baïkonour, le place sur une orbite de 72 heures, entre 9 000 et 153 000 km d'altitude.","A Proton rocket, from Baikonur, puts it into a 72-hour orbit, between 9,000 and 153,000 km altitude.",['fs','heasarc']],
      ['2015','2015','Manœuvre pour la rentrée','Manoeuvre for re-entry',"Une poussée des quatre moteurs modifie l'orbite pour que le satellite rentre dans l'atmosphère de façon contrôlée, en 2029.","A burn of the four thrusters changes the orbit so that the spacecraft will re-enter the atmosphere in a controlled way, in 2029.",'end'],
      ['17 août 2017','17 Aug 2017','GW170817','GW170817',"Avec Fermi, INTEGRAL détecte le sursaut gamma court qui accompagne les ondes gravitationnelles de la fusion de deux étoiles à neutrons.","With Fermi, INTEGRAL detects the short gamma-ray burst that accompanies the gravitational waves from the merger of two neutron stars.",'ligo'],
      ['28 févr. 2025','28 Feb 2025','Fin des observations','End of observations',"Après 22 ans et 2 886 orbites, INTEGRAL arrête d'observer. L'ESA le suit jusqu'à sa rentrée, prévue début 2029.","After 22 years and 2,886 orbits, INTEGRAL stops observing. ESA monitors it until its re-entry, expected in early 2029.",'end']
    ],
    ops:[
      ['Agence','Agency','ESA, avec la Russie et les États-Unis','ESA, with Russia and the United States','fs'],
      ['Contrôle','Control','ESOC (Darmstadt) ; station de Kiruna','ESOC (Darmstadt); Kiruna station','fs'],
      ['Opérations scientifiques','Science operations','ISOC, à l\'ESAC (Madrid)','ISOC, at ESAC (Madrid)','fs'],
      ['Données','Data','ISDC, Université de Genève','ISDC, University of Geneva','fs'],
      ['Contribution du CNES','CNES contribution','maîtrise d\'œuvre du spectromètre SPI','prime contractor for the SPI spectrometer','cnes']
    ],
    chain:{
      intro:["L'ISDC les traitait en deux temps : un traitement rapide pour repérer les événements soudains, puis le traitement complet, avec le logiciel OSA.",
             "The ISDC processed them in two stages: a quick pass to spot sudden events, then the full processing, with the OSA software."],
      steps:[
        { lv:'Télémétrie', n:['Données brutes','Raw data'], x:['Paquets de chaque instrument, reçus en continu par les stations au sol.','Packets from each instrument, received continuously by the ground stations.'], r:'fs' },
        { lv:'IBAS', n:['Alertes','Alerts'], x:['Système d\'alerte de l\'ISDC : position d\'un sursaut gamma diffusée en quelques secondes.','The ISDC alert system: a gamma-ray burst position broadcast within seconds.'], r:'isdc' },
        { lv:'OSA', n:['Analyse','Analysis'], x:['Images, spectres et courbes de lumière par pointé, à partir de la réponse de chaque masque codé.','Images, spectra and light curves per pointing, from the response of each coded mask.'], sw:'OSA', r:'isdc' },
        { lv:'Archive', n:['Archive','Archive'], x:['Données rangées par révolution et par pointé, publiques après la période réservée.','Data filed by revolution and pointing, public after the reserved period.'], r:'isdc' }
      ]
    },
    rel:[
      ['2002–2025','2002–2025',['Par observation','By observation'],"Les données sont publiées à l'ISDC et copiées au HEASARC.","The data are released at the ISDC and mirrored at HEASARC.",['isdc','heasarc'],false]
    ]
  },
  cheops: {
    checked:'2026-11-20',
    refs:{
      unige:{ t:'CHEOPS Science Operations Centre', p:'Université de Genève', u:'https://cheops.unige.ch/' }
    },
    intro:["CHEOPS est la première mission de classe S, « petite », de l'ESA, menée avec la Suisse : l'Université de Berne a dirigé le consortium qui a construit l'instrument, avec dix autres pays. 80 % du temps d'observation revient à l'équipe scientifique de la mission, 20 % à des observateurs invités choisis par l'ESA.",
           "CHEOPS is ESA's first S-class, 'small', mission, run with Switzerland: the University of Bern led the consortium that built the instrument, with ten other countries. 80% of the observing time goes to the mission's science team, 20% to guest observers selected by ESA."],
    phases:[
      ['18 déc. 2019','18 Dec 2019','Lancement','Launch',"Un Soyouz-Frégate, depuis Kourou, le place sur une orbite héliosynchrone à 700 km.","A Soyuz-Fregat, from Kourou, puts it into a Sun-synchronous orbit at 700 km.",'benz'],
      ['2020','2020','Recette en orbite','In-orbit commissioning',"La précision mesurée dépasse l'exigence : 15,5 ppm en 6 heures sur les étoiles brillantes, pour 20 ppm demandés.","The measured precision beats the requirement: 15.5 ppm in 6 hours on bright stars, against 20 ppm required.",'benz'],
      ['2023','2023','Première prolongation','First extension',"L'ESA prolonge la mission de trois ans.","ESA extends the mission by three years.",'ext'],
      ['juin 2026','June 2026','Prolongée jusqu\'en 2029','Extended to 2029',"Nouvelle prolongation jusqu'à fin 2029. Parmi les résultats : la première planète déformée détectée, WASP-103 b, en forme de ballon de rugby.","A further extension to the end of 2029. Among the results: the first deformed exoplanet detected, WASP-103 b, shaped like a rugby ball.",'ext']
    ],
    ops:[
      ['Agence','Agency','ESA, avec la Suisse','ESA, with Switzerland','nut'],
      ['Contrôle','Control','INTA, Torrejón de Ardoz (Espagne)','INTA, Torrejón de Ardoz (Spain)','benz'],
      ['Centre scientifique','Science centre','Université de Genève','University of Geneva','benz'],
      ['Temps d\'observation','Observing time','80 % équipe de la mission, 20 % observateurs invités','80% mission team, 20% guest observers','benz'],
      ['Contribution française','French contribution','méthodes de traitement des données brutes (LAM, avec le soutien du CNES)','raw-data processing methods (LAM, with CNES support)','cnes']
    ],
    chain:{
      intro:["Les données descendent chaque jour vers les stations espagnoles, au moins 1 Gbit par jour. Le centre scientifique de Genève les traite automatiquement, jusqu'aux courbes de lumière.",
             "The data come down every day to the Spanish stations, at least 1 Gbit a day. The science centre in Geneva processes them automatically, up to light curves."],
      steps:[
        { lv:'Bord', n:['Poses additionnées','Co-added exposures'], x:['Les poses de moins de 30 s environ sont additionnées à bord sur 60 s au plus.','Exposures shorter than about 30 s are co-added on board over at most 60 s.'], r:'benz' },
        { lv:'Sol', n:['Réception','Reception'], x:['Stations de Torrejón et de Villafranca.','Torrejón and Villafranca stations.'], r:'benz' },
        { lv:'DRP', n:['Réduction','Reduction'], x:['Étalonnage, correction du fond et de la lumière parasite, photométrie d\'ouverture.','Calibration, background and stray-light correction, aperture photometry.'], sw:'Université de Genève', r:['benz','unige'] },
        { lv:'Archive', n:['Archive','Archive'], x:['Courbes de lumière et images, publiques après la période réservée.','Light curves and images, public after the reserved period.'], r:'unige' }
      ]
    },
    rel:[
      ['depuis 2020','since 2020',['Par visite','By visit'],"Les données de chaque visite sont publiées à l'archive de la mission, après la période réservée.","Each visit's data are released at the mission archive, after the reserved period.",'unige',false]
    ]
  },
  herschel: {
    checked:'2026-11-20',
    refs:{
      hsa:{ t:'Herschel Science Archive', p:'ESA, ESAC', u:'https://archives.esac.esa.int/hsa/whsa/' },
      close:{ t:'Herschel closes its eyes on the Universe (29 avril 2013)', p:'ESA', u:'https://esa.int/Newsroom/Press_Releases/Herschel_closes_its_eyes_on_the_Universe' }
    },
    intro:["Herschel est une mission de l'ESA ; ses trois instruments ont été construits par des consortiums de laboratoires européens, avec une participation de la NASA. Le temps d'observation était ouvert à tous par appel à propositions, avec une part garantie aux équipes des instruments.",
           "Herschel is an ESA mission; its three instruments were built by consortia of European laboratories, with participation from NASA. Observing time was open to all through calls for proposals, with a guaranteed share for the instrument teams."],
    phases:[
      ['14 mai 2009','14 May 2009','Lancement','Launch',"Une Ariane 5 lance Herschel et Planck ensemble vers le point L2.","An Ariane 5 launches Herschel and Planck together towards L2.",'fs'],
      ['2010','2010','Premiers résultats','First results',"Un volume spécial de la revue Astronomy & Astrophysics (518) rassemble les premiers résultats, dont la présentation de la mission.","A special volume of Astronomy & Astrophysics (518) gathers the first results, including the description of the mission.",'pil'],
      ['2009–2013','2009–2013','Observations','Observations',"Environ 20 000 heures d'observations scientifiques étaient prévues ; un tiers environ revenait aux équipes des instruments.","About 20,000 hours of science observations were planned; about a third went to the instrument teams.",'pil'],
      ['29 avril 2013','29 April 2013','Fin de l\'hélium','Helium runs out',"L'hélium liquide est épuisé : les instruments se réchauffent et les observations s'arrêtent. Le satellite est ensuite placé sur une orbite autour du Soleil.","The liquid helium is exhausted: the instruments warm up and observations stop. The spacecraft is then put on an orbit around the Sun.",['fs','close']]
    ],
    ops:[
      ['Agence','Agency','ESA, avec la NASA','ESA, with NASA','fs'],
      ['Contrôle','Control','ESOC (Darmstadt) ; stations de New Norcia et Cebreros','ESOC (Darmstadt); New Norcia and Cebreros stations','fs'],
      ['Centre scientifique','Science centre','Herschel Science Centre, ESAC','Herschel Science Centre, ESAC','fs'],
      ['Instruments','Instruments','PACS : MPE (Garching) ; SPIRE : RAL (Royaume-Uni) ; HIFI : SRON (Pays-Bas)','PACS: MPE (Garching); SPIRE: RAL (UK); HIFI: SRON (Netherlands)','fs']
    ],
    chain:{
      intro:["Les données étaient traitées par le logiciel HIPE, mis au point par l'ESA et les consortiums des instruments, en niveaux successifs, jusqu'à des cartes et des cubes spectraux prêts pour la science.",
             "The data were processed by the HIPE software, developed by ESA and the instrument consortia, in successive levels, up to science-ready maps and spectral cubes."],
      steps:[
        { lv:'Niveau 0', n:['Données brutes','Raw data'], x:['Télémétrie des instruments, rangée par observation.','Instrument telemetry, filed by observation.'], r:'hsa' },
        { lv:'Niveau 1', n:['Étalonnage','Calibration'], x:['Signaux étalonnés et datés, pointage associé.','Calibrated, time-stamped signals, with the associated pointing.'], sw:'HIPE', r:'hsa' },
        { lv:'Niveau 2', n:['Produits','Products'], x:['Cartes, cubes et spectres de chaque observation.','Maps, cubes and spectra of each observation.'], sw:'HIPE', r:'hsa' },
        { lv:'Niveau 2,5 et 3', n:['Produits combinés','Combined products'], x:['Cartes assemblées de plusieurs observations et catalogues de sources.','Maps assembled from several observations and source catalogues.'], r:'hsa' }
      ]
    },
    rel:[
      ['2009–2017','2009–2017',['Par observation','By observation'],"Toutes les observations sont publiques à l'archive, retraitées à la fin de la mission.","All observations are public in the archive, reprocessed at the end of the mission.",'hsa',false]
    ]
  },
  planck: {
    checked:'2026-11-20',
    refs:{
      pla2:{ t:'Planck Legacy Archive', p:'ESA, ESAC', u:'https://pla.esac.esa.int/' },
      last:{ t:'Last command sent to ESA\'s Planck space telescope (23 octobre 2013)', p:'ESA', u:'https://www.esa.int/Newsroom/Press_Releases/Last_command_sent_to_ESA_s_Planck_space_telescope' }
    },
    intro:["Planck est une mission de l'ESA. Ses deux instruments ont été construits par des consortiums dirigés depuis la France (HFI, Institut d'astrophysique spatiale, Orsay) et l'Italie (LFI, Bologne), qui ont aussi traité les données dans leurs propres centres. Le relevé du ciel suivait un programme fixé à l'avance, sans appel à propositions.",
           "Planck is an ESA mission. Its two instruments were built by consortia led from France (HFI, Institut d'astrophysique spatiale, Orsay) and Italy (LFI, Bologna), which also processed the data in their own centres. The sky survey followed a fixed plan, with no call for proposals."],
    phases:[
      ['14 mai 2009','14 May 2009','Lancement','Launch',"Lancé avec Herschel par une Ariane 5, vers le point L2.","Launched with Herschel by an Ariane 5, towards L2.",'fs'],
      ['3 juillet 2009','3 July 2009','0,1 K','0.1 K',"Les bolomètres de HFI atteignent leur température de travail, 100 millikelvins.","The HFI bolometers reach their operating temperature, 100 millikelvin.",'pla'],
      ['14 janv. 2012','14 Jan 2012','Fin du relevé de HFI','End of the HFI survey',"HFI a couvert le ciel environ cinq fois ; LFI continue seul.","HFI has covered the sky about five times; LFI carries on alone.",'pla'],
      ['23 oct. 2013','23 Oct 2013','Dernier ordre','Last command',"LFI s'est arrêté le 3 octobre ; le dernier ordre éteint le satellite, placé sur une orbite autour du Soleil.","LFI stopped on 3 October; the last command switches the spacecraft off, placed on an orbit around the Sun.",['pla','last']],
      ['2013, 2015, 2018','2013, 2015, 2018','Publications des cartes','Map releases',"Trois publications successives des cartes et des résultats cosmologiques ; la dernière, en 2018, fait référence.","Three successive releases of the maps and cosmological results; the last one, in 2018, is the reference.",'p18']
    ],
    ops:[
      ['Agence','Agency','ESA','ESA','fs'],
      ['Contrôle','Control','ESOC (Darmstadt) ; station de New Norcia, Cebreros en secours','ESOC (Darmstadt); New Norcia station, Cebreros as backup','fs'],
      ['HFI','HFI','IAS (Orsay), J.-L. Puget','IAS (Orsay), J.-L. Puget','fs'],
      ['LFI','LFI','ITeSRE (Bologne), N. Mandolesi','ITeSRE (Bologna), N. Mandolesi','fs'],
      ['Archive','Archive','Planck Legacy Archive (ESAC)','Planck Legacy Archive (ESAC)','pla2']
    ],
    chain:{
      intro:["Chaque instrument avait son centre de traitement. Des données temporelles de chaque détecteur, ils ont tiré des cartes par fréquence, puis la carte du fond diffus en retirant les émissions de la Galaxie, et enfin les paramètres cosmologiques.",
             "Each instrument had its own processing centre. From the time-ordered data of each detector, they built maps per frequency, then the map of the cosmic microwave background by removing the Galaxy's emission, and finally the cosmological parameters."],
      steps:[
        { lv:'TOI', n:['Données temporelles','Time-ordered data'], x:['Le signal de chaque détecteur, échantillonné le long du balayage.','The signal of each detector, sampled along the scan.'], r:'fs' },
        { lv:'Cartes', n:['Cartes par fréquence','Frequency maps'], x:['Étalonnage sur le dipôle du fond diffus, projection sur le ciel.','Calibration on the CMB dipole, projection onto the sky.'], r:'p18' },
        { lv:'Séparation', n:['Séparation des composantes','Component separation'], x:['Plusieurs méthodes isolent le fond diffus des émissions de la Galaxie.','Several methods isolate the CMB from the Galaxy\'s emission.'], r:'p18' },
        { lv:'Cosmologie', n:['Paramètres','Parameters'], x:['Spectre de puissance et paramètres du modèle cosmologique.','Power spectrum and parameters of the cosmological model.'], r:'p18' }
      ]
    },
    rel:[
      ['2013','2013',['Première publication','First release'],"Cartes de la mission nominale et premiers résultats cosmologiques.","Nominal-mission maps and first cosmological results.",'pla2',false],
      ['2018','2018',['Publication finale','Final release'],"Cartes et résultats définitifs de la mission.","Final maps and results of the mission.",'p18',false]
    ]
  },
  cgro: {
    checked:'2026-11-20',
    refs:{
      cossc:{ t:'Compton Gamma-Ray Observatory', p:'HEASARC (NASA)', u:'https://heasarc.gsfc.nasa.gov/docs/cgro/cgro.html' }
    },
    intro:["Compton est le deuxième des quatre grands observatoires de la NASA, après Hubble et avant Chandra et Spitzer. Il a été déposé en orbite par une navette, à environ 450 km. Après une période de relevé réservée aux équipes, le temps d'observation a été ouvert à tous par appel à propositions.",
           "Compton is the second of NASA's four Great Observatories, after Hubble and before Chandra and Spitzer. A Shuttle released it in orbit, at about 450 km. After a survey period reserved for the teams, observing time was opened to all through calls for proposals."],
    phases:[
      ['5–7 avril 1991','5–7 April 1991','Lancement','Launch',"La navette Atlantis (STS-37) emporte Compton et le libère deux jours plus tard.","Space Shuttle Atlantis (STS-37) carries Compton and releases it two days later.",['msl','wiki']],
      ['1991–1992','1991–1992','Relevé du ciel','Sky survey',"Premier relevé du ciel ; EGRET y trouve 271 sources au-dessus de 100 MeV, dont 170 non identifiées.","First sky survey; EGRET finds 271 sources above 100 MeV in it, 170 of them unidentified.",'wiki'],
      ['1993 et 1997','1993 and 1997','Relèvements d\'orbite','Orbit reboosts',"Ses propres moteurs remontent l'orbite, de 340 à 450 km puis de 440 à 515 km.","Its own engines raise the orbit, from 340 to 450 km, then from 440 to 515 km.",'wiki'],
      ['déc. 1999','Dec 1999','Un gyroscope tombe en panne','A gyroscope fails',"La NASA choisit une rentrée contrôlée plutôt que d'attendre une rentrée au hasard.","NASA chooses a controlled re-entry rather than waiting for an uncontrolled one.",'wiki'],
      ['4 juin 2000','4 June 2000','Rentrée','Re-entry',"Compton rentre dans l'atmosphère au-dessus du Pacifique.","Compton re-enters the atmosphere over the Pacific.",['wiki','cossc']]
    ],
    ops:[
      ['Programme','Programme','NASA (Goddard)','NASA (Goddard)','cossc'],
      ['Durée prévue','Planned lifetime','2,25 ans, ergols pour 8 ans','2.25 years, propellant for 8 years','msl'],
      ['Données','Data','Compton Observatory Science Support Center, puis HEASARC','Compton Observatory Science Support Center, then HEASARC','cossc']
    ],
    chain:{
      intro:["Chaque instrument avait son équipe et son traitement. Les données des quatre instruments sont aujourd'hui archivées au HEASARC, avec leurs catalogues.",
             "Each instrument had its own team and processing. The data of the four instruments are now archived at HEASARC, with their catalogues."],
      steps:[
        { lv:'Télémétrie', n:['Données brutes','Raw data'], x:['Télémétrie de chaque instrument, reçue au sol.','Telemetry from each instrument, received on the ground.'], r:'cossc' },
        { lv:'Équipes', n:['Traitement par instrument','Per-instrument processing'], x:['Chaque équipe d\'instrument étalonne et réduit ses données.','Each instrument team calibrates and reduces its data.'], r:'cossc' },
        { lv:'Catalogues', n:['Catalogues','Catalogues'], x:['Sursauts de BATSE, sources d\'EGRET (3EG), cartes de COMPTEL.','BATSE bursts, EGRET sources (3EG), COMPTEL maps.'], r:'ins' },
        { lv:'HEASARC', n:['Archive','Archive'], x:['Toutes les données et tous les catalogues, publics.','All data and catalogues, public.'], r:'cossc' }
      ]
    },
    rel:[
      ['1991–2000','1991–2000',['Catalogues','Catalogues'],"Catalogues des sursauts de BATSE et des sources d'EGRET, publics au HEASARC.","BATSE burst and EGRET source catalogues, public at HEASARC.",'cossc',false]
    ]
  },
  wmap: {
    checked:'2026-11-20',
    refs:{},
    intro:["WMAP est une mission de la NASA, construite au Goddard Space Flight Center avec l'université de Princeton. Elle porte le nom de David Wilkinson, membre de l'équipe, mort en 2002. Son relevé suivait un programme fixé à l'avance ; ses cartes ont été rendues publiques à chaque étape.",
           "WMAP is a NASA mission, built at the Goddard Space Flight Center with Princeton University. It is named after David Wilkinson, a team member, who died in 2002. Its survey followed a fixed plan; its maps were made public at each stage."],
    phases:[
      ['30 juin 2001','30 June 2001','Lancement','Launch',"Une Delta II le lance depuis Cap Canaveral.","A Delta II launches it from Cape Canaveral.",['nasa','wiki']],
      ['1er oct. 2001','1 Oct 2001','Arrivée à L2','Arrival at L2',"Après trois mois de trajet, WMAP commence son relevé du ciel.","After a three-month cruise, WMAP starts its sky survey.",['wiki','nasa']],
      ['2003','2003','Premières cartes','First maps',"Les cartes de la première année donnent une première mesure précise de l'âge et de la composition de l'Univers.","The first-year maps give a first precise measurement of the age and composition of the Universe.",'nasa'],
      ['19 août 2010','19 Aug 2010','Fin des observations','End of observations',"Après neuf ans, WMAP cesse de recueillir des données ; il est éteint le 20 octobre, sur une orbite autour du Soleil.","After nine years, WMAP stops collecting data; it is switched off on 20 October, on an orbit around the Sun.",['nasa','wiki']],
      ['2012–2013','2012–2013','Résultats des neuf ans','Nine-year results',"Âge de l'Univers : 13,77 milliards d'années, à un demi pour cent près ; 5 % de matière ordinaire, 25 % de matière noire, 70 % d'énergie noire.","Age of the Universe: 13.77 billion years, to within half a percent; 5% ordinary matter, 25% dark matter, 70% dark energy.",'nasa']
    ],
    ops:[
      ['Programme','Programme','NASA (Goddard), avec l\'université de Princeton','NASA (Goddard), with Princeton University','nasa'],
      ['Durée prévue','Planned lifetime','27 mois, dont 24 d\'observation','27 months, 24 of them observing','nasa'],
      ['Archive','Archive','LAMBDA (NASA Goddard)','LAMBDA (NASA Goddard)','lambda']
    ],
    chain:{
      intro:["Le traitement a suivi les mêmes étapes à chaque publication, à 1, 3, 5, 7 et 9 ans : cartes par bande, retrait des avant-plans, puis spectre de puissance et paramètres cosmologiques.",
             "Processing followed the same steps at each release, at 1, 3, 5, 7 and 9 years: maps per band, foreground removal, then power spectrum and cosmological parameters."],
      steps:[
        { lv:'Différences', n:['Données différentielles','Differential data'], x:['Différence de température entre les deux directions visées, pour chaque radiomètre.','Temperature difference between the two pointing directions, for each radiometer.'], r:'wiki' },
        { lv:'Cartes', n:['Cartes par bande','Band maps'], x:['Reconstruction des cartes du ciel entier à partir des différences.','Reconstruction of whole-sky maps from the differences.'], r:'lambda' },
        { lv:'Avant-plans', n:['Avant-plans','Foregrounds'], x:['Retrait de l\'émission de la Galaxie, grâce aux cinq bandes.','Removal of the Galaxy\'s emission, using the five bands.'], r:'lambda' },
        { lv:'Cosmologie', n:['Paramètres','Parameters'], x:['Spectre de puissance et paramètres du modèle cosmologique.','Power spectrum and parameters of the cosmological model.'], r:['lambda','nasa'] }
      ]
    },
    rel:[
      ['2003–2012','2003–2012',['Cinq publications','Five releases'],"Cartes et résultats à 1, 3, 5, 7 et 9 ans d'observation, publics sur LAMBDA.","Maps and results after 1, 3, 5, 7 and 9 years of observation, public on LAMBDA.",'lambda',false]
    ]
  },
  xmm: {
    checked:'2026-11-19',
    refs:{
      xsa:{ t:'XMM-Newton Science Archive', p:'ESA, ESAC', u:'https://nxsa.esac.esa.int/' },
      apod:{ t:'XMM-Newton First Light: X-Rays from the LMC (APOD, 11 février 2000)', p:'NASA', u:'https://science.nasa.gov/image-article/apod-2000-february-11-xmm-newton-first-light-x-rays-from-the-lmc/' }
    },
    intro:["XMM-Newton est une mission de l'ESA. Elle est pilotée depuis l'ESOC, à Darmstadt ; le centre des opérations scientifiques, à l'ESAC près de Madrid, prépare les observations choisies par appel à propositions, traite les données et les archive. Les observateurs ont d'abord un accès réservé, puis les données deviennent publiques.",
           "XMM-Newton is an ESA mission. It is flown from ESOC, in Darmstadt; the science operations centre, at ESAC near Madrid, prepares the observations selected through calls for proposals, processes the data and archives them. Observers first have reserved access, after which the data become public."],
    phases:[
      ['10 déc. 1999','10 Dec 1999','Lancement','Launch',"Premier lancement commercial d'Ariane 5, depuis Kourou, vers une orbite très allongée de 48 heures.","First commercial launch of Ariane 5, from Kourou, into a very elongated 48-hour orbit.",'fs'],
      ['févr. 2000','Feb 2000','Premières images','First images',"L'ESA publie les premières images, dont une région de formation d'étoiles du Grand Nuage de Magellan, choisie pour tester les caméras X.","ESA releases the first images, including a star-forming region of the Large Magellanic Cloud, chosen to test the X-ray cameras.",'apod'],
      ['mission étendue','extended mission','Bien au-delà de 10 ans','Well beyond 10 years',"Prévue pour dix ans, la mission est prolongée ; son exploitation est approuvée jusqu'à fin 2026, et sa durée de vie pourrait aller jusque dans les années 2030.","Designed for ten years, the mission has been extended; its operations are approved until the end of 2026, and its lifetime could reach into the 2030s.",'fs']
    ],
    ops:[
      ['Agence','Agency','ESA','ESA','fs'],
      ['Contrôle','Control','ESOC (Darmstadt) ; stations de Perth, Kourou et Santiago','ESOC (Darmstadt); Perth, Kourou and Santiago stations','fs'],
      ['Construction','Construction','Dornier Satellitensysteme ; miroirs de Media Lario','Dornier Satellitensysteme; mirrors by Media Lario','fs'],
      ['Archive','Archive','XMM-Newton Science Archive (ESAC) ; miroir au HEASARC','XMM-Newton Science Archive (ESAC); mirror at HEASARC','xsa']
    ],
    chain:{
      intro:["Chaque observation est livrée en données brutes (ODF). Le pipeline du centre scientifique, bâti sur le logiciel SAS, en tire des produits standard (PPS) : listes d'événements, images, sources, spectres.",
             "Each observation is delivered as raw data (ODF). The science centre's pipeline, built on the SAS software, derives standard products (PPS) from them: event lists, images, sources, spectra."],
      steps:[
        { lv:'ODF', n:['Données brutes','Raw data'], x:['Télémétrie de chaque instrument, rangée par observation.','Telemetry from each instrument, filed by observation.'], r:'xsa' },
        { lv:'SAS', n:['Traitement','Processing'], x:['Étalonnage, listes d\'événements, filtrage.','Calibration, event lists, filtering.'], sw:'SAS', r:'xsa' },
        { lv:'PPS', n:['Produits du pipeline','Pipeline products'], x:['Images par bande, listes de sources, spectres RGS et images OM.','Band images, source lists, RGS spectra and OM images.'], sw:'SAS', r:'xsa' },
        { lv:'XSA', n:['Archive','Archive'], x:['Données brutes et produits rangés par observation, publics après la période réservée.','Raw data and products filed by observation, public after the reserved period.'], r:'xsa' }
      ]
    },
    rel:[
      ['depuis 2000','since 2000',['Par observation','By observation'],"Les données de chaque observation sont publiées à l'archive XSA, après la période réservée aux observateurs.","Each observation's data are released at the XSA archive, after the observers' reserved period.",'xsa',false]
    ]
  },
  chandra: {
    checked:'2026-11-19',
    arch:[
      ['Pointage','Pointing',"Six roues de réaction ; deux centrales inertielles.","Six reaction wheels; two inertial reference units.",'specs'],
      ['Énergie et données','Power and data',"Trois batteries nickel-hydrogène de 40 Ah ; enregistreur à mémoire statique de 1,8 Gbit, soit 16,8 h d\'observation entre deux contacts avec le sol.","Three 40 Ah nickel-hydrogen batteries; 1.8 Gbit solid-state recorder, i.e. 16.8 h of observing between two ground contacts.",['specs','w00']],
      ['Module d\'instruments','Instrument module',"Table de translation qui amène ACIS ou HRC au foyer et règle la mise au point ; HRC-I (10 × 10 cm) et HRC-S (trois segments de 3 × 10 cm).","Translation table that brings ACIS or HRC to the focus and adjusts the focus; HRC-I (10 × 10 cm) and HRC-S (three 3 × 10 cm segments).",'pog']
    ],
    refs:{
      w00:{ t:'Weisskopf et al. 2000, Chandra X-ray Observatory (CXO): overview (Proc. SPIE 4012)', p:'arXiv:astro-ph/0004127', u:'https://arxiv.org/abs/astro-ph/0004127' },
      sdp:{ t:'Standard Data Processing (niveaux de traitement)', p:'Chandra X-ray Center, CIAO', u:'https://cxc.cfa.harvard.edu/ciao3.4/data/sdp.html' },
      csc:{ t:'Chandra Source Catalog, Release 2.1', p:'Chandra X-ray Center (newsletter 35)', u:'https://cxc.harvard.edu/newsletters/news_35/article14.html' }
    },
    intro:["Chandra est un programme de la NASA géré par le centre Marshall. Le Chandra X-ray Center, au Smithsonian Astrophysical Observatory à Cambridge (Massachusetts), le pilote, choisit les observations par appel à propositions, traite les données et les archive. Les observateurs ont six mois d'accès exclusif, puis les données deviennent publiques.",
           "Chandra is a NASA programme managed by the Marshall Center. The Chandra X-ray Center, at the Smithsonian Astrophysical Observatory in Cambridge (Massachusetts), flies it, selects the observations through calls for proposals, processes the data and archives them. Observers get six months of exclusive use, after which the data become public."],
    phases:[
      ['23 juil. 1999','23 Jul 1999','Lancement','Launch',"La navette Columbia emporte Chandra et le largue le jour même ; un étage à poudre l'envoie ensuite vers son orbite allongée.","Space Shuttle Columbia carries Chandra and releases it the same day; a solid-fuel stage then sends it towards its elongated orbit.",'miles'],
      ['7 août 1999','7 Aug 1999','Dernière manœuvre','Final burn',"Une poussée de 7 min 44 s relève le point bas de l'orbite à environ 9 700 km.","A 7 min 44 s burn raises the low point of the orbit to about 9,700 km.",'miles'],
      ['12 août 1999','12 Aug 1999','Ouverture de la porte','Door opens',"La porte du pare-soleil s'ouvre : les rayons X atteignent les miroirs pour la première fois.","The sunshade door opens: X-rays reach the mirrors for the first time.",'miles'],
      ['19 août 1999','19 Aug 1999','Première lumière','First light',"Première image officielle, prise par ACIS : Cassiopée A, reste d'une étoile qui a explosé il y a environ 320 ans.","First official image, taken by ACIS: Cassiopeia A, the remnant of a star that exploded about 320 years earlier.",'miles'],
      ['2 avril 2024','2 Apr 2024','Catalogue CSC 2.1','CSC 2.1 catalogue',"Le catalogue de sources rassemble 407 806 sources X tirées de 15 533 observations publiques jusqu'à fin 2021.","The source catalogue gathers 407,806 X-ray sources from 15,533 public observations up to the end of 2021.",'csc'],
      ['24 oct. 2025','24 Oct 2025','Arrêt de HRC-S','HRC-S halted',"Un déclenchement du limiteur de haute tension interrompt les observations avec HRC-S ; HRC-I reprend en décembre 2025.","A high-voltage current-limiter trip halts observations with HRC-S; HRC-I resumes in December 2025.",'cuc'],
      ['2026','2026','Budget réduit','Reduced budget',"Le budget de l'exercice 2026 est fixé à 63 M$, environ 11 M$ de moins que le coût de la mission complète.","The fiscal year 2026 budget is set at $63M, about $11M below the cost of the full mission.",'cuc']
    ],
    ops:[
      ['Programme','Programme','NASA, centre Marshall','NASA, Marshall Center','cspecs'],
      ['Pilotage et science','Operations and science','Chandra X-ray Center (Smithsonian Astrophysical Observatory)','Chandra X-ray Center (Smithsonian Astrophysical Observatory)',['specs','cspecs']],
      ['Données à bord','On-board data','enregistreur de 1,8 Gbit, vidé toutes les 8 h environ','1.8 Gbit recorder, emptied about every 8 h','specs'],
      ['Accès','Access','six mois exclusifs pour l\'observateur, puis public','six months exclusive to the observer, then public','cfp'],
      ['Logiciel','Software','CIAO, et catalogue de sources CSC','CIAO, and the CSC source catalogue',['sdp','csc']]
    ],
    chain:{
      intro:["Le traitement standard du Chandra X-ray Center range les produits en niveaux. Chandra compte les photons un à un : le produit central est une liste d'événements, dont on tire images et spectres.",
             "The Chandra X-ray Center's standard data processing organises the products into levels. Chandra counts photons one by one: the central product is an event list, from which images and spectra are built."],
      steps:[
        { lv:'L0', n:['Télémétrie découpée','Split telemetry'], x:['La télémétrie brute du satellite, découpée en fichiers FITS par observation. Pas pour l\'analyse.','Raw spacecraft telemetry, split into FITS files per observation. Not for analysis.'], sw:'SDP (CXC)', r:'sdp' },
        { lv:'L1', n:['Événements corrigés','Corrected events'], x:['Corrections propres à chaque instrument, dont la solution d\'attitude, sans modification irréversible (evt1).','Instrument-specific corrections, including the aspect solution, with no irreversible change (evt1).'], sw:'SDP (CXC)', r:'sdp' },
        { lv:'L1.5', n:['Réseaux : ordre zéro','Gratings: zeroth order'], x:['Pour les réseaux seulement : position de l\'ordre zéro des sources et liste d\'événements enrichie.','Gratings only: zeroth-order position of the sources and augmented event list.'], sw:'SDP (CXC)', r:'sdp' },
        { lv:'L2', n:['Liste d\'événements finale','Final event list'], x:['Filtrages standard, irréversibles : liste d\'événements « finie » (evt2), sources candidates, spectre dispersé pour les réseaux.','Standard, irreversible filtering: the “finished” event list (evt2), candidate sources, dispersed spectrum for the gratings.'], sw:'SDP, CIAO', r:'sdp' },
        { lv:'L3', n:['Catalogue','Catalogue'], x:['Détection et caractérisation fines des sources, recoupées avec d\'autres catalogues : le Chandra Source Catalog.','Refined source detection and characterisation, cross-matched with other catalogues: the Chandra Source Catalog.'], sw:'CSC', r:['sdp','csc'] }
      ]
    },
    rel:[
      ['2 avril 2024','2 Apr 2024',['Chandra Source Catalog 2.1','Chandra Source Catalog 2.1'],"407 806 sources, 1 304 376 détections, 15 533 observations jusqu'à fin 2021.","407,806 sources, 1,304,376 detections, 15,533 observations up to the end of 2021.",'csc',false]
    ]
  },
  gaia: {
    arch:[
      ['Structure','Structure',"Tube central de 1,17 m qui porte la charge utile ; six panneaux radiaux le relient aux côtés du module de service.","1.17 m central tube carrying the payload; six radial panels link it to the sides of the service module.",'sf101'],
      ['Propulsion','Propulsion',"Deux réservoirs d\'ergols, environ 400 kg, pour rejoindre L2 et s\'y maintenir ; deux réservoirs d\'azote de 28,5 kg à 310 bar pour la micro-propulsion.","Two propellant tanks, about 400 kg, to reach L2 and stay there; two 28.5 kg nitrogen tanks at 310 bar for micro-propulsion.",['sf101','sm']],
      ['Électronique','Electronics',"Unités de traitement vidéo, qui repèrent les étoiles dans le flux des CCD ; mémoire de la charge utile et ordinateur central ; batterie lithium-ion de 72 Ah pour le lancement ; régulation de l\'énergie.","Video processing units, which pick out the stars in the CCD stream; payload data storage and central computer; 72 Ah lithium-ion battery for launch; power regulation.",['sm','sf101']]
    ],
    checked:'2026-11-16',
    refs:{
      sm:{ t:'Gaia : Service module', p:'ESA', u:'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Service_module' },
      sf101:{ t:'Gaia Spacecraft Overview', p:'Spaceflight101', u:'https://spaceflight101.com/gaia/?p=123' },
      cal:{ t:'Gaia Mission Calendar', p:'ESA', u:'https://www.cosmos.esa.int/web/gaia/calendars' },
      dpac:{ t:'Gaia DR3 documentation, 1.2.2 Organigramme and funding (DPAC)', p:'ESA, DPAC', u:'https://gea.esac.esa.int/archive/documentation/GDR3/Introduction/chap_cu0int/cu0int_sec_dpac/cu0int_ssec_dpac_structure.html' },
      proc:{ t:'Gaia, Data Processing', p:'ESA', u:'https://www.cosmos.esa.int/web/gaia/data-processing' },
      cyc:{ t:'Gaia DR3 documentation, Processing configuration', p:'ESA, DPAC', u:'https://gea.esac.esa.int/archive/documentation/GDR3/Introduction/chap_cu0int/cu0int_sec_release_framework/cu0int_ssec_processing_configuration.html' },
      dr4:{ t:'Gaia DR4 content', p:'ESA', u:'https://cosmos.esa.int/web/gaia/dr4' }
    },
    intro:["Le traitement des données de Gaia est confié au consortium DPAC, qui réunit des membres de plus de 20 pays : neuf unités de coordination conçoivent les traitements, six centres de traitement les exécutent, dont celui du CNES à Toulouse.",
           "Gaia's data processing is entrusted to the DPAC consortium, with members from more than 20 countries: nine coordination units design the processing and six data processing centres run it, including CNES in Toulouse."],
    phases:[
      ['19 déc. 2013','19 Dec 2013','Lancement','Launch',"Soyouz-Fregat depuis Kourou, vers L2.","Soyuz-Fregat from Kourou, to L2.",'cal'],
      ['25 juil. 2014','25 Jul 2014','Début des opérations','Routine operations begin',"Début de la mission nominale : Gaia balaie le ciel en continu.","Nominal mission begins: Gaia scans the sky continuously.",'cal'],
      ['16 juil. 2019','16 Jul 2019','Fin de la mission nominale','End of nominal mission',"Une manœuvre évite une éclipse par la Terre et marque la fin de la mission nominale ; Gaia continue d'observer en mission prolongée.","A manoeuvre avoids an eclipse by the Earth and marks the end of the nominal mission; Gaia keeps observing in its extended mission.",'cal'],
      ['15 janv. 2025','15 Jan 2025','Fin des observations','End of observations',"Après plus de dix ans, Gaia cesse d'observer.","After more than ten years, Gaia stops observing.",'cal'],
      ['27 mars 2025','27 Mar 2025','Passivation','Passivation',"Le satellite est éteint définitivement sur une orbite autour du Soleil.","The spacecraft is switched off for good on an orbit around the Sun.",['cal','end']],
      ['1er juil. 2025','1 Jul 2025','Post-opérations','Post-operations',"Le traitement continue pour les deux dernières publications.","Processing continues for the last two releases.",'cal']
    ],
    ops:[
      ['Consortium','Consortium','DPAC, membres de plus de 20 pays','DPAC, members from more than 20 countries','proc'],
      ['Organisation','Organisation','9 unités de coordination (CU), 6 centres de traitement (DPC)','9 coordination units (CUs), 6 data processing centres (DPCs)',['proc','dpac']],
      ['Centres de traitement','Processing centres','ESAC (Madrid), Barcelone, CNES (Toulouse), Cambridge, Genève, Turin','ESAC (Madrid), Barcelona, CNES (Toulouse), Cambridge, Geneva, Turin','dpac'],
      ['Archive','Archive','Gaia Archive de l\'ESA (ADQL)','ESA Gaia Archive (ADQL)','dr3']
    ],
    chain:{
      intro:["Gaia ne vise pas d'objets : il balaie le ciel et chaque étoile passe des dizaines de fois devant ses CCD. Le traitement est itératif et se calibre lui-même : à chaque cycle, les chaînes reprennent toutes les données depuis le début de la mission, avec de meilleurs algorithmes.",
             "Gaia points at nothing: it scans the sky and each star crosses its CCDs dozens of times. Processing is iterative and self-calibrating: at each cycle the chains reprocess all data since the start of the mission, with better algorithms."],
      steps:[
        { lv:'CU3', n:['Traitement initial','Initial data treatment'], x:['Chaque jour : décodage de la télémétrie, premières positions et flux, contrôles de qualité (« first look »).','Every day: telemetry decoding, first positions and fluxes, quality checks (\'first look\').'], sw:['DPCE, ESAC','DPCE, ESAC'], r:'dpac' },
        { lv:'CU3', n:['Solution astrométrique globale','Global astrometric solution'], x:['Positions, parallaxes et mouvements propres de toutes les étoiles, résolus en même temps que l\'orientation du satellite et sa calibration.','Positions, parallaxes and proper motions of all stars, solved together with the spacecraft attitude and calibration.'], sw:'AGIS', r:['dpac','cyc'] },
        { lv:'CU5  CU6', n:['Photométrie et spectroscopie','Photometry and spectroscopy'], x:['Magnitudes G, BP et RP, spectres basse résolution BP/RP (CU5) ; spectres RVS et vitesses radiales (CU6).','G, BP and RP magnitudes, low-resolution BP/RP spectra (CU5); RVS spectra and radial velocities (CU6).'], sw:'PhotPipe…', r:['dpac','cyc'] },
        { lv:'CU4  CU7  CU8', n:['Analyse des objets','Object analysis'], x:['Étoiles doubles et multiples, petits corps du Système solaire, galaxies (CU4) ; étoiles variables (CU7) ; température, gravité, distance et extinction de chaque source (CU8).','Double and multiple stars, Solar System bodies, galaxies (CU4); variable stars (CU7); temperature, gravity, distance and extinction of each source (CU8).'], sw:'Apsis (CU8)', r:'dpac' },
        { lv:'CU9', n:['Validation et publication','Validation and release'], x:['Validation du catalogue, préparation de la publication avec l\'ESA, archive publique.','Catalogue validation, release preparation with ESA, public archive.'], sw:['Gaia Archive','Gaia Archive'], r:'dpac' }
      ],
      note:["L'architecture d'ensemble, les outils communs et la base de données principale relèvent de CU1 ; les simulations, de CU2.","The overall architecture, shared tools and main database belong to CU1; simulations to CU2."], noteR:'dpac'
    },
    rel:[
      ['14 sept. 2016','14 Sep 2016','DR1',"Première publication.","First release.",'cal',false],
      ['25 avril 2018','25 Apr 2018','DR2',"Premières parallaxes pour plus d'un milliard d'étoiles.","First parallaxes for more than a billion stars.",'cal',false],
      ['3 déc. 2020','3 Dec 2020','EDR3',"Astrométrie et photométrie améliorées.","Improved astrometry and photometry.",'cal',false],
      ['13 juin 2022','13 Jun 2022','DR3',"Spectres, vitesses radiales, paramètres astrophysiques, étoiles variables et doubles.","Spectra, radial velocities, astrophysical parameters, variable and double stars.",['cal','dr3'],false],
      ['10 oct. 2023','10 Oct 2023','FPR',"Publication ciblée (produits particuliers).","Focused Product Release (special products).",'cal',false],
      ['déc. 2026','Dec 2026','DR4',"66 mois de données (25 juillet 2014 – 20 janvier 2020), ≈ 2,8 milliards de sources traitées et, pour la première fois, les observations individuelles : ≈ 400 To contre 10 To pour DR3.","66 months of data (25 July 2014 – 20 January 2020), ≈ 2.8 billion processed sources and, for the first time, the individual observations: ≈ 400 TB against 10 TB for DR3.",['cal','dr4'],true],
      ['fin 2030 au plus tôt','end of 2030 at the earliest','DR5',"Toute la mission, plus de dix ans de données.","The whole mission, more than ten years of data.",'cal',true]
    ]
  }
};
