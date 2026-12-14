import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// OrthoMaître — données : phonèmes et phonologie / système orthographique
// ============================================================================
// DidactiMaître — données : rappels triangles / quadrilatères et angles
// ============================================================================
// DidactiMaître — données : problèmes et représentations / programmes et cycles
// ============================================================================
// DidactiMaître — données : problèmes et représentations / programmes et cycles
// ============================================================================
// DidactiMaître — données : problèmes et représentations / programmes et cycles
// ============================================================================
// DidactiMaître — données : problèmes et représentations / programmes et cycles
// ============================================================================

const NATURES_SHEETS = [
  {
    "id": "definition_brun",
    "name": "Un problème selon Jean Brun",
    "shortName": "Définition Brun",
    "category": "variable",
    "summary": "Trois éléments : une situation initiale avec un but, une suite d'actions à réaliser, et une solution qui ne saute pas aux yeux mais reste possible à construire.",
    "pitfalls": "Si la solution est connue tout de suite, ce n'est plus un problème pour cet élève.",
        "cours": "La définition. Selon Jean Brun, un problème comporte trois éléments. Le premier est une situation initiale avec un but à atteindre : l'élève sait où il doit arriver, par exemple trouver combien de billes il reste après un échange, ou la forme du fond d'une boîte construite par pliage. Sans but clair, pas de problème.\n\nLa recherche. Le deuxième élément est une suite d'actions ou d'opérations à réaliser pour arriver à ce but, matérielles, manipuler, plier, essayer, schématiser, ou mentales, calculer et raisonner. C'est l'élève qui doit les enchaîner : si l'enseignant donne la marche à suivre pas à pas, l'activité devient une simple exécution.\n\nLe rapport au sujet. Le troisième élément concerne le rapport entre le sujet et la situation : la solution ne saute pas aux yeux, elle n'est pas connue tout de suite, mais elle reste possible à construire par la réflexion ou l'action. Un problème n'est donc ni évident ni impossible, et il se définit par rapport à un élève donné : vrai problème en CE1, la même tâche peut ne plus l'être en CM2 si la procédure est connue.\n\nÀ retenir. Situation initiale avec un but, suite d'actions ou d'opérations, solution qui ne saute pas aux yeux mais reste possible à construire. Connue immédiatement, ce n'est plus un problème pour cet élève.",
"items": [
      {
        "title": "Situation initiale",
        "desc": "Un but à atteindre",
        "words": "but",
        "example": "Trouver combien il reste de billes."
      },
      {
        "title": "Suite d'actions",
        "desc": "Actions ou opérations à réaliser pour arriver au but",
        "words": "actions",
        "example": "Essayer, manipuler, calculer."
      },
      {
        "title": "Rapport sujet-situation",
        "desc": "La solution ne saute pas aux yeux, pas connue tout de suite",
        "words": "pas évidente",
        "example": "Il faut réfléchir ou agir."
      },
      {
        "title": "Solution possible",
        "desc": "Elle reste possible à construire par la réflexion ou l'action",
        "words": "constructible",
        "example": "Ni évidente, ni impossible."
      }
    ]
  },
  {
    "id": "fausses_representations",
    "name": "Fausses représentations selon Charnay",
    "shortName": "Charnay",
    "category": "variable",
    "summary": "Quatre idées fausses : problème forcément numérique ; toujours une solution connue de l'enseignant ; utiliser tous les nombres ; une seule démarche possible.",
    "pitfalls": "Ces représentations peuvent être intégrées par les élèves et bloquer leur recherche.",
        "cours": "Des idées reçues. Roland Charnay a décrit quatre fausses représentations de la résolution de problèmes, que les élèves peuvent intégrer et qui bloquent leur recherche. La première : un problème serait forcément numérique. Or il peut être géométrique, logique ou spatial : construire une boîte par pliage en est un authentique, sans nombre au départ.\n\nSolution et données. La deuxième idée fausse est qu'un problème a toujours une solution, connue de l'enseignant. En réalité, il peut ne pas en avoir, et l'enseignant n'en détient pas forcément une à l'avance. La troisième concerne les données : il faudrait faire des opérations à partir de tous les nombres de l'énoncé. Or un nombre peut être inutile, ou une donnée manquer, et additionner tous les nombres présents ne constitue pas une démarche.\n\nUne seule démarche. La quatrième fausse représentation est de croire qu'il n'y a qu'une démarche possible. Un même problème peut pourtant être résolu par un schéma, des essais, la manipulation ou un calcul. Ne valider qu'une méthode renforce cette croyance et décourage ceux qui cherchent autrement.\n\nÀ retenir. Forcément numérique, solution toujours existante et connue de l'enseignant, obligation d'utiliser tous les nombres, une seule démarche possible : quatre idées fausses de Charnay, que les élèves peuvent intégrer.",
"items": [
      {
        "title": "Forcément numérique",
        "desc": "Faux : un problème peut être géométrique, logique...",
        "words": "numérique",
        "example": "Construire une boîte : problème sans nombres au départ."
      },
      {
        "title": "Toujours une solution",
        "desc": "Faux : et l'enseignant ne la connaît pas forcément",
        "words": "solution",
        "example": "Un problème peut ne pas avoir de solution."
      },
      {
        "title": "Tous les nombres",
        "desc": "Faux : des données peuvent être inutiles ou manquantes",
        "words": "tous les nombres",
        "example": "Un énoncé peut contenir un nombre inutile."
      },
      {
        "title": "Une seule démarche",
        "desc": "Faux : plusieurs démarches peuvent aboutir",
        "words": "une démarche",
        "example": "Schéma, essai, calcul : plusieurs chemins."
      }
    ]
  },
  {
    "id": "resolution",
    "name": "Résoudre un problème",
    "shortName": "Résolution",
    "category": "variable",
    "summary": "Se construire une représentation de la situation avant de calculer. Les aides méthodologiques ne remplacent pas cette représentation.",
    "pitfalls": "Appliquer une opération au hasard, sans représentation, n'est pas résoudre.",
        "cours": "Représenter avant de calculer. Résoudre un problème, ce n'est pas appliquer une opération au hasard sur les nombres de l'énoncé. Il faut d'abord se construire une représentation de la situation : comprendre ce qui se passe, ce que l'on cherche et comment les éléments sont liés. Elle passe par la manipulation, le dessin, le schéma ou la reformulation. C'est seulement ensuite que le choix d'une procédure prend du sens.\n\nLes aides méthodologiques. Souligner les nombres, entourer la question, repérer les mots-clés : le point de vigilance est clair, ces aides n'aident pas en réalité à la résolution, car ces tâches ne peuvent pas être résolues sans s'être construit au préalable une représentation de la situation. Souligner tous les nombres ne dit ni ce qu'ils représentent ni quelle relation les unit, et peut renforcer l'idée fausse qu'il faut tous les utiliser.\n\nProcédures et validation. Plusieurs démarches peuvent aboutir, essai, schéma ou opération, et la résolution ne s'achève pas au résultat : il faut valider, vérifier que la réponse répond bien au but de départ, en relisant la question et en contrôlant sa vraisemblance.\n\nÀ retenir. Sans représentation préalable, les aides méthodologiques sont inopérantes et le calcul devient un pari. Résoudre, c'est représenter, choisir une procédure parmi plusieurs possibles, puis valider.",
"items": [
      {
        "title": "Représentation",
        "desc": "Se représenter la situation avant de calculer",
        "words": "représentation",
        "example": "Dessiner, schématiser, manipuler."
      },
      {
        "title": "Aides méthodologiques",
        "desc": "Elles n'aident pas sans représentation préalable",
        "words": "aides",
        "example": "Souligner les nombres ne suffit pas."
      },
      {
        "title": "Procédures variées",
        "desc": "Plusieurs démarches possibles pour un même problème",
        "words": "procédures",
        "example": "Essais, schéma, opération."
      },
      {
        "title": "Validation",
        "desc": "Vérifier que la réponse répond bien au but",
        "words": "valider",
        "example": "Relire la question posée."
      }
    ]
  },
  {
    "id": "phases_seance",
    "name": "Les phases d'une séance",
    "shortName": "Phases",
    "category": "invariable",
    "summary": "Mise en route et appropriation, recherche, mise en commun et synthèse, structuration, entraînement, évaluation, transfert.",
    "pitfalls": "La mise en commun confronte les procédures, elle ne donne pas seulement la réponse.",
        "cours": "Entrer dans la situation. Une séance de mathématiques se déroule en phases successives. Elle commence par la mise en route, rappel de la leçon précédente et explicitation de l'enjeu, puis l'appropriation : les élèves comprennent le but à atteindre et les contraintes de matériel, de temps et de modalités de travail.\n\nRechercher puis confronter. La recherche et la manipulation sont le moment où il s'agit de franchir un obstacle, de résoudre un problème, en manipulant et en essayant. Suit la mise en commun et la synthèse, où les travaux sont observés et confrontés, pour une prise de recul facilitant la compréhension. On y analyse résultats et procédures : elle ne consiste donc pas seulement à donner la bonne réponse.\n\nStructurer et entraîner. Pendant la structuration, les constats sont mis par écrit pour garder une trace réutilisable, et l'enseignant effectue son apport didactique ou mathématique, en s'appuyant sur les productions des élèves. L'entraînement automatise ensuite les savoirs institutionnalisés : exercices, jeux, rituels. L'évaluation permet de réguler le travail selon les réussites, et le transfert vérifie, plus tard et dans une autre activité, si la notion est réellement acquise, quel que soit le contexte.\n\nÀ retenir. Mise en route et appropriation, recherche, mise en commun et synthèse, structuration, entraînement, évaluation, transfert. La mise en commun confronte les procédures, la structuration laisse une trace.",
"items": [
      {
        "title": "Appropriation",
        "desc": "Entrer dans la situation, comprendre le but",
        "words": "appropriation",
        "example": "Comprendre ce qu'on attend."
      },
      {
        "title": "Recherche",
        "desc": "Franchir un obstacle, résoudre un problème",
        "words": "recherche",
        "example": "Manipuler, essayer."
      },
      {
        "title": "Mise en commun",
        "desc": "Observer et confronter les travaux et procédures",
        "words": "mise en commun",
        "example": "Comparer les démarches."
      },
      {
        "title": "Structuration",
        "desc": "Trace écrite, apport de l'enseignant",
        "words": "structuration",
        "example": "Ce qu'on retient, par écrit."
      },
      {
        "title": "Entraînement",
        "desc": "Automatiser les savoirs institutionnalisés",
        "words": "entraînement",
        "example": "Exercices, jeux, rituels."
      },
      {
        "title": "Transfert",
        "desc": "Réutiliser dans un autre contexte, plus tard",
        "words": "transfert",
        "example": "La notion est-elle vraiment acquise ?"
      }
    ]
  },
  {
    "id": "roles",
    "name": "Rôles de l'enseignant et des élèves",
    "shortName": "Rôles",
    "category": "invariable",
    "summary": "Enseignant : dévolution et institutionnalisation. Élèves : action, formulation, validation.",
    "pitfalls": "Institutionnaliser, c'est relier les connaissances construites aux savoirs reconnus.",
        "cours": "Le cadre de Brousseau. Dans la théorie des situations didactiques de Brousseau, enseignant et élèves ont des rôles distincts. Chez l'enseignant, deux gestes sont centraux. La dévolution désigne les conditions qui permettent à l'élève de s'approprier la situation, enjeux intellectuels et contexte favorable : il accepte le problème comme le sien.\n\nInstitutionnaliser. Le second geste, l'institutionnalisation, est l'ensemble des processus qui relient les connaissances construites en classe, individuellement et collectivement, aux savoirs institutionnellement reconnus visés par l'enseignement. Après la mise en commun, il nomme le savoir, le formule de manière générale et le détache de la situation où il est né.\n\nLes élèves et les variables. Du côté des élèves, trois rôles se succèdent : l'action, agir sur la situation et manipuler ; la formulation, mettre en mots procédures et résultats ; la validation, prouver ce qu'ils avancent, et non seulement l'affirmer. L'enseignant joue pour cela sur les variables didactiques : un élément de la situation qu'il peut modifier et qui affecte la hiérarchie des stratégies de solution, par leur coût, leur validité ou leur complexité. Changer les nombres peut ainsi pousser du comptage un à un vers le calcul.\n\nÀ retenir. Enseignant : dévolution puis institutionnalisation. Élèves : action, formulation, validation. La variable didactique est le levier qui fait évoluer les stratégies.",
"items": [
      {
        "title": "Dévolution",
        "desc": "L'élève s'approprie la situation",
        "words": "dévolution",
        "example": "L'enjeu devient le sien."
      },
      {
        "title": "Institutionnalisation",
        "desc": "Relier aux savoirs institutionnellement reconnus",
        "words": "institutionnalisation",
        "example": "L'enseignant nomme le savoir."
      },
      {
        "title": "Action, formulation, validation",
        "desc": "Les trois rôles des élèves",
        "words": "élèves",
        "example": "Faire, dire, prouver."
      },
      {
        "title": "Variable didactique",
        "desc": "Élément modifiable qui change les stratégies",
        "words": "variable",
        "example": "Changer les nombres change les procédures."
      }
    ]
  },
  {
    "id": "vocabulaire",
    "name": "Vocabulaire de la didactique",
    "shortName": "Vocabulaire",
    "category": "invariable",
    "summary": "Didactique, apprentissage, obstacle, erreur, contrat didactique : les mots du cours à connaître.",
    "pitfalls": "Erreur et échec ne sont pas synonymes : l'échec est un résultat, l'erreur une démarche.",
        "cours": "La didactique et l'apprentissage. La didactique des mathématiques est l'étude du processus de transmission et l'acquisition des mathématiques, en situation scolaire ; à terme, elle vise à améliorer méthodes et contenus, en assurant un savoir vivant, susceptible d'évolution, et fonctionnel, pour résoudre des problèmes. L'apprentissage est une modification durable de compétence, à la suite d'acquisitions, de son fait ou sous l'action d'un agent extérieur. Durable est essentiel : réussir une fois ne suffit pas.\n\nObstacle, erreur, échec. Un obstacle se manifeste par des erreurs reproductibles et persistantes, signe d'une connaissance qui a réussi dans un domaine mais échoue dans d'autres, par exemple appliquer aux décimaux une règle vraie pour les entiers. Distinguez erreur et échec : l'échec qualifie un résultat non atteint, l'erreur désigne une démarche de prise de décision, remise en question au regard de ses conséquences.\n\nLe contrat didactique. Il désigne l'ensemble des attentes mutuelles de l'enseignant et des élèves par rapport au savoir mathématique, résultat de la négociation des rapports, explicites et implicites, entre un élève ou un groupe d'élèves, un certain milieu et un système éducatif, pour faire approprier un savoir constitué ou en voie de constitution. Une partie n'est jamais dite : elle explique par exemple qu'un élève cherche à utiliser tous les nombres d'un énoncé.\n\nÀ retenir. Didactique : transmission et acquisition. Apprentissage : modification durable. Obstacle : erreurs persistantes. Erreur : démarche, échec : résultat. Contrat didactique : attentes mutuelles, explicites et implicites.",
"items": [
      {
        "title": "Didactique des maths",
        "desc": "Étude de la transmission et de l'acquisition des maths",
        "words": "didactique",
        "example": "Améliorer enseignement et contenus."
      },
      {
        "title": "Apprentissage",
        "desc": "Modification durable de compétence",
        "words": "apprentissage",
        "example": "Durable, pas juste sur le moment."
      },
      {
        "title": "Obstacle",
        "desc": "Erreurs reproductibles et persistantes",
        "words": "obstacle",
        "example": "Une connaissance qui a réussi ailleurs."
      },
      {
        "title": "Erreur / échec",
        "desc": "Erreur : démarche ; échec : résultat non atteint",
        "words": "erreur",
        "example": "Deux notions différentes."
      },
      {
        "title": "Contrat didactique",
        "desc": "Attentes mutuelles enseignant-élèves sur le savoir",
        "words": "contrat didactique",
        "example": "Explicites et implicites."
      }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    "word": "problème / exercice d'application",
    "caseA": "Problème : solution pas évidente, à construire",
    "caseB": "Exercice : procédure déjà connue, on l'applique"
  },
  {
    "word": "forcément numérique",
    "caseA": "Fausse représentation selon Charnay",
    "caseB": "Un problème peut être géométrique ou logique"
  },
  {
    "word": "tous les nombres",
    "caseA": "Fausse représentation : utiliser tous les nombres",
    "caseB": "Une donnée peut être inutile"
  },
  {
    "word": "une seule démarche",
    "caseA": "Fausse représentation selon Charnay",
    "caseB": "Plusieurs démarches peuvent aboutir"
  },
  {
    "word": "erreur / échec",
    "caseA": "Erreur : une démarche à remettre en question",
    "caseB": "Échec : le résultat attendu n'est pas atteint"
  },
  {
    "word": "dévolution / institutionnalisation",
    "caseA": "Dévolution : l'élève s'approprie la situation",
    "caseB": "Institutionnalisation : l'enseignant relie au savoir reconnu"
  },
  {
    "word": "mise en commun",
    "caseA": "Confronter les procédures des élèves",
    "caseB": "Pas seulement corriger avec la bonne réponse"
  },
  {
    "word": "aides méthodologiques",
    "caseA": "Inutiles sans représentation de la situation",
    "caseB": "D'abord se représenter, ensuite calculer"
  }
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Un problème, c'est quoi ?",
    "subtitle": "La définition de Jean Brun, en trois éléments",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "La définition de Jean Brun",
        "body": "• L'essentiel : un problème n'est pas un exercice dont on connaît déjà la méthode.\n• Selon Jean Brun, un problème réunit TROIS éléments.\n• 1. Une SITUATION INITIALE, avec un BUT à atteindre.\n• Ex. : trouver combien de billes il reste.\n• 2. Une SUITE D'ACTIONS ou d'opérations à réaliser pour atteindre ce but.\n• Ex. : manipuler, essayer, schématiser, calculer.\n• 3. Un RAPPORT entre le sujet et la situation : la solution ne saute pas aux yeux.\n• Elle n'est pas connue tout de suite...\n• ...mais elle reste possible à construire, par la réflexion ou l'action.\n• À retenir : but + actions + solution pas évidente, mais possible à construire.",
        "tip": "But, actions, solution pas évidente mais possible."
      },
      {
        "type": "qcm",
        "natureId": "definition_brun",
        "prompt": "Selon Jean Brun, combien d'éléments composent un problème ?",
        "options": [
          "Deux",
          "Trois",
          "Quatre"
        ],
        "answer": 1,
        "hint": "Situation, actions, rapport.",
        "explanationRight": "Exact ! Trois éléments : situation initiale avec un but, suite d'actions, rapport sujet-situation.",
        "explanationWrong": "Brun en distingue trois : situation initiale, suite d'actions, rapport sujet-situation.",
        "testTip": "Brun : trois éléments."
      },
      {
        "type": "qcm",
        "natureId": "definition_brun",
        "prompt": "Premier élément d'un problème selon Brun :",
        "options": [
          "Une situation initiale avec un but à atteindre",
          "Une opération déjà connue",
          "Une réponse à recopier"
        ],
        "answer": 0,
        "hint": "Tout part d'un but.",
        "explanationRight": "Exact ! Une situation initiale comportant un but à atteindre.",
        "explanationWrong": "Le premier élément est la situation initiale avec un but à atteindre.",
        "testTip": "D'abord le but."
      },
      {
        "type": "clickword",
        "natureId": "definition_brun",
        "prompt": "Clique sur le mot qui complète : « la solution ne saute pas aux... »",
        "tokens": [
          "yeux",
          "mains",
          "oreilles",
          "pieds"
        ],
        "correctIndex": 0,
        "hint": "Expression du cours.",
        "explanationRight": "Bien vu ! La solution ne saute pas aux yeux.",
        "explanationWrong": "La formule de Brun : la solution ne saute pas aux yeux.",
        "testTip": "Ne saute pas aux yeux."
      },
      {
        "type": "duel",
        "natureId": "definition_brun",
        "word": "problème",
        "sentenceA": "Léa doit trouver combien de bonbons il lui reste après en avoir donné, elle ne sait pas encore comment s'y prendre.",
        "sentenceB": "Léa applique la soustraction posée apprise hier, exactement comme dans l'exemple.",
        "prompt": "Dans quelle phrase Léa est-elle face à un problème, au sens de Brun ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Solution pas connue tout de suite.",
        "explanationRight": "Exact ! But à atteindre, solution pas évidente mais possible à construire. La phrase B est une application.",
        "explanationWrong": "Phrase B : procédure déjà connue, c'est une application. Le problème est en phrase A.",
        "testTip": "Pas évidente mais possible."
      },
      {
        "type": "qcm",
        "natureId": "definition_brun",
        "prompt": "Si la solution est connue tout de suite par l'élève, alors pour lui ce n'est plus...",
        "options": [
          "Un problème",
          "Un exercice",
          "Une situation"
        ],
        "answer": 0,
        "hint": "Troisième élément de Brun.",
        "explanationRight": "Exact ! Sans obstacle, ce n'est plus un problème pour cet élève.",
        "explanationWrong": "La solution doit ne pas être connue tout de suite : sinon, ce n'est plus un problème.",
        "testTip": "Connu tout de suite : pas un problème."
      },
      {
        "type": "axes",
        "natureId": "definition_brun",
        "sentence": "Trois situations de classe.",
        "prompt": "Est-ce un problème, au sens de Brun ?",
        "axes": [
          {
            "label": "Construire une boîte sans connaître les dimensions du fond",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "Recopier la correction au tableau",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Trouver un partage sans savoir quelle opération faire",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "But, et solution à construire.",
        "explanationRight": "Parfait ! Boîte et partage : but et solution à construire. Recopier n'est pas un problème.",
        "explanationWrong": "Un problème suppose un but et une solution pas évidente mais possible.",
        "testTip": "But + solution à construire."
      },
      {
        "type": "ardoise",
        "natureId": "definition_brun",
        "title": "Exercice sur ardoise — Définition de Brun",
        "prompt": "De mémoire, écris la définition de Jean Brun, en trois points numérotés :\n1. Le point de départ, et ce qu'il comporte.\n2. Ce que le sujet doit réaliser pour arriver au but.\n3. Le rapport entre le sujet et la solution.",
        "checklist": [
          "1. Situation initiale comportant un but à atteindre",
          "2. Suite d'actions ou d'opérations à réaliser pour arriver au but",
          "3. Solution qui ne saute pas aux yeux, pas connue tout de suite, mais possible à construire par la réflexion ou l'action"
        ],
        "tip": "Page blanche : écris les trois points d'abord, vérifie ensuite. But, actions, solution pas évidente."
      }
    ]
  },
  {
    "id": 2,
    "title": "Fausses représentations, début",
    "subtitle": "Charnay : forcément numérique ? toujours une solution ?",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Charnay : idées fausses n°1 et n°2",
        "body": "• L'essentiel : certaines idées reçues sur les problèmes sont fausses, et elles peuvent bloquer les élèves.\n• Roland Charnay les appelle des FAUSSES REPRÉSENTATIONS.\n• Les élèves peuvent les intégrer.\n• Idée fausse n°1 : « Un problème est forcément numérique. »\n• FAUX : il peut être géométrique, logique ou de construction.\n• Ex. : construire une boîte par pliage, sans nombre au départ.\n• Idée fausse n°2 : « Un problème a toujours une solution, et l'enseignant la connaît. »\n• FAUX : un problème peut ne pas avoir de solution.\n• Et l'enseignant ne la connaît pas forcément à l'avance.\n• À retenir : ni forcément numérique, ni toujours une solution connue.",
        "tip": "Ni forcément numérique, ni toujours une solution."
      },
      {
        "type": "qcm",
        "natureId": "fausses_representations",
        "prompt": "« Un problème est forcément numérique. » Pour Charnay, c'est...",
        "options": [
          "Vrai",
          "Une fausse représentation"
        ],
        "answer": 1,
        "hint": "Pense à la boîte du pâtissier.",
        "explanationRight": "Exact ! C'est une fausse représentation : un problème peut être géométrique ou de construction.",
        "explanationWrong": "Charnay la classe parmi les fausses représentations.",
        "testTip": "Pas forcément numérique."
      },
      {
        "type": "duel",
        "natureId": "fausses_representations",
        "word": "numérique",
        "sentenceA": "Construire une boîte à fond carré avec une feuille, sans dimensions données.",
        "sentenceB": "Calculer 24 + 18 en posant l'opération.",
        "prompt": "Dans quelle phrase y a-t-il un problème non numérique ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Construction, pas de nombres au départ.",
        "explanationRight": "Exact ! Construire la boîte est un problème sans nombres au départ.",
        "explanationWrong": "Phrase B : calcul d'application. Le problème non numérique est la construction, phrase A.",
        "testTip": "Construire aussi, c'est un problème."
      },
      {
        "type": "qcm",
        "natureId": "fausses_representations",
        "prompt": "Un problème a-t-il toujours une solution ?",
        "options": [
          "Oui, toujours",
          "Non, pas forcément"
        ],
        "answer": 1,
        "hint": "Deuxième idée fausse de Charnay.",
        "explanationRight": "Exact ! Un problème peut ne pas avoir de solution.",
        "explanationWrong": "« Toujours une solution » est une fausse représentation selon Charnay.",
        "testTip": "Pas toujours de solution."
      },
      {
        "type": "clickword",
        "natureId": "fausses_representations",
        "prompt": "Clique sur l'auteur des fausses représentations :",
        "tokens": [
          "Jean Brun",
          "Roland Charnay",
          "Guy Brousseau",
          "Jérôme Bruner"
        ],
        "correctIndex": 1,
        "hint": "Brun, c'est la définition.",
        "explanationRight": "Bien vu ! Les fausses représentations, c'est Roland Charnay.",
        "explanationWrong": "Brun donne la définition du problème ; Charnay, les fausses représentations.",
        "testTip": "Charnay : fausses représentations."
      },
      {
        "type": "qcm",
        "natureId": "fausses_representations",
        "prompt": "Qui a défini le problème en trois éléments ?",
        "options": [
          "Roland Charnay",
          "Jean Brun"
        ],
        "answer": 1,
        "hint": "Situation, actions, rapport.",
        "explanationRight": "Exact ! La définition en trois éléments est celle de Jean Brun.",
        "explanationWrong": "Charnay liste les fausses représentations ; Brun définit le problème.",
        "testTip": "Brun définit, Charnay dénonce."
      },
      {
        "type": "axes",
        "natureId": "fausses_representations",
        "sentence": "Quatre affirmations d'élèves.",
        "prompt": "Fausse représentation selon Charnay ?",
        "axes": [
          {
            "label": "« Il n'y a pas de nombres, donc ce n'est pas un problème. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "« Je peux essayer avec un schéma. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "« La maîtresse connaît forcément la réponse. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "Numérique obligatoire, solution toujours connue.",
        "explanationRight": "Parfait ! Sans nombres et réponse forcément connue : deux fausses représentations. Essayer un schéma est une vraie démarche.",
        "explanationWrong": "Charnay : forcément numérique, et toujours une solution connue, sont des idées fausses.",
        "testTip": "Deux idées fausses à repérer."
      },
      {
        "type": "ardoise",
        "natureId": "fausses_representations",
        "title": "Exercice sur ardoise — Charnay, début",
        "prompt": "De mémoire, écris les deux premières fausses représentations de Charnay, numérotées :\n1. L'idée fausse sur la nature d'un problème, puis pourquoi elle est fausse, avec un exemple.\n2. L'idée fausse sur la solution, puis pourquoi elle est fausse.",
        "checklist": [
          "1. « Un problème est forcément numérique » : faux, il peut être géométrique, logique ou de construction (ex. construire une boîte par pliage)",
          "2. « Un problème a toujours une solution et l'enseignant la connaît » : faux, il peut ne pas avoir de solution, et l'enseignant ne la connaît pas forcément"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Pour chaque idée : l'idée reçue, puis « faux, car... »."
      }
    ]
  },
  {
    "id": 3,
    "title": "Fausses représentations, suite",
    "subtitle": "Charnay : tous les nombres ? une seule démarche ?",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Charnay : idées fausses n°3 et n°4",
        "body": "• L'essentiel : deux autres idées reçues peuvent bloquer la recherche des élèves.\n• Idée fausse n°3 : « Il faut faire des opérations à partir de TOUS les nombres de l'énoncé. »\n• FAUX : un nombre peut être inutile.\n• Ex. : additionner tous les nombres présents n'est pas une démarche.\n• Idée fausse n°4 : « Il n'y a qu'UNE démarche possible. »\n• FAUX : plusieurs démarches peuvent aboutir.\n• Ex. : un schéma, des essais, la manipulation ou un calcul.\n• Ces idées peuvent être intégrées par les élèves...\n• ...et bloquer leur recherche.\n• À retenir : pas tous les nombres, pas une seule démarche.",
        "tip": "Pas tous les nombres, pas une seule démarche."
      },
      {
        "type": "qcm",
        "natureId": "fausses_representations",
        "prompt": "Dans un énoncé, faut-il toujours utiliser tous les nombres ?",
        "options": [
          "Oui, sinon on se trompe",
          "Non, un nombre peut être inutile"
        ],
        "answer": 1,
        "hint": "Troisième idée fausse.",
        "explanationRight": "Exact ! Une donnée peut être inutile, c'est un vrai piège des énoncés.",
        "explanationWrong": "Utiliser tous les nombres est une fausse représentation selon Charnay.",
        "testTip": "Un nombre peut être inutile."
      },
      {
        "type": "duel",
        "natureId": "fausses_representations",
        "word": "démarche",
        "sentenceA": "« J'ai fait un schéma, toi un calcul, on trouve pareil. »",
        "sentenceB": "« Il n'y a qu'une seule façon de trouver, celle de la maîtresse. »",
        "prompt": "Dans quelle phrase l'élève a-t-il une fausse représentation ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Une seule démarche possible.",
        "explanationRight": "Exact ! Croire à une seule démarche possible est la quatrième fausse représentation.",
        "explanationWrong": "Phrase A : deux démarches, c'est juste. La fausse représentation est en phrase B.",
        "testTip": "Plusieurs démarches possibles."
      },
      {
        "type": "qcm",
        "natureId": "fausses_representations",
        "prompt": "Combien de fausses représentations Charnay liste-t-il dans le cours ?",
        "options": [
          "Deux",
          "Trois",
          "Quatre"
        ],
        "answer": 2,
        "hint": "Numérique, solution, nombres, démarche.",
        "explanationRight": "Exact ! Quatre : forcément numérique ; toujours une solution connue ; tous les nombres ; une seule démarche.",
        "explanationWrong": "Il y en a quatre dans le cours.",
        "testTip": "Charnay : quatre idées fausses."
      },
      {
        "type": "clickword",
        "natureId": "fausses_representations",
        "prompt": "Clique sur la fausse représentation :",
        "tokens": [
          "Plusieurs démarches possibles",
          "Une seule démarche possible",
          "Un schéma peut aider",
          "Une donnée peut être inutile"
        ],
        "correctIndex": 1,
        "hint": "Celle qui bloque la recherche.",
        "explanationRight": "Bien vu ! Une seule démarche possible : fausse représentation.",
        "explanationWrong": "Les trois autres affirmations sont justes.",
        "testTip": "Une seule démarche : faux."
      },
      {
        "type": "axes",
        "natureId": "resolution",
        "sentence": "Trois réactions d'élèves face à un énoncé.",
        "prompt": "Fausse représentation ?",
        "axes": [
          {
            "label": "« J'additionne tous les nombres de l'énoncé. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "« Ce nombre ne sert à rien ici. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "« Sans nombres, ce n'est pas un vrai problème. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "Tous les nombres, forcément numérique.",
        "explanationRight": "Parfait ! Additionner tous les nombres et exiger des nombres : fausses représentations.",
        "explanationWrong": "Charnay dénonce ces deux réflexes.",
        "testTip": "Réflexes à déconstruire."
      },
      {
        "type": "qcm",
        "natureId": "resolution",
        "prompt": "Avant de calculer, que faut-il d'abord construire ?",
        "options": [
          "Une représentation de la situation",
          "Une opération au hasard"
        ],
        "answer": 0,
        "hint": "Point de vigilance du cours.",
        "explanationRight": "Exact ! Sans représentation de la situation, les aides méthodologiques ne servent à rien.",
        "explanationWrong": "Le cours insiste : d'abord se représenter la situation.",
        "testTip": "Représenter avant de calculer."
      },
      {
        "type": "ardoise",
        "natureId": "fausses_representations",
        "title": "Exercice sur ardoise — Charnay complet",
        "prompt": "De mémoire, écris les quatre fausses représentations de Charnay, dans l'ordre, en quatre lignes numérotées. Écris seulement les idées reçues, sans les expliquer :\n1. Celle sur la nature d'un problème.\n2. Celle sur la solution.\n3. Celle sur les nombres de l'énoncé.\n4. Celle sur la démarche.",
        "checklist": [
          "1. Un problème est forcément numérique",
          "2. Un problème a toujours une solution et l'enseignant la connaît",
          "3. Il faut faire des opérations à partir de tous les nombres de l'énoncé",
          "4. Il n'y a qu'une démarche possible"
        ],
        "tip": "Page blanche : quatre lignes, dans l'ordre. Numérique, solution, tous les nombres, une démarche."
      }
    ]
  },
  {
    "id": 4,
    "title": "Le déroulement d'une séance",
    "subtitle": "Phases, rôles, dévolution et institutionnalisation",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Une séance : les phases, puis les rôles",
        "body": "• L'essentiel : une séance suit un ordre de phases, et chacun y a son rôle.\n• D'abord, les PHASES, dans l'ordre :\n• 1. Mise en route et appropriation : entrer dans la situation, comprendre le but.\n• 2. Recherche et manipulation : essayer, franchir un obstacle.\n• 3. Mise en commun et synthèse : confronter les procédures, pas seulement donner la réponse.\n• 4. Structuration : trace écrite, apport de l'enseignant.\n• 5. Entraînement : automatiser les savoirs.\n• 6. Évaluation : réguler le travail selon les réussites.\n• 7. Transfert : réutiliser la notion plus tard, dans un autre contexte.\n• Ensuite, les RÔLES :\n• Enseignant — DÉVOLUTION : l'élève s'approprie la situation.\n• Enseignant — INSTITUTIONNALISATION : relier les connaissances construites aux savoirs reconnus.\n• Élèves — ACTION, FORMULATION, VALIDATION : faire, mettre en mots, prouver.\n• À retenir : appropriation → recherche → mise en commun → structuration → entraînement → évaluation → transfert.",
        "tip": "Approprier, chercher, confronter, structurer, s'entraîner."
      },
      {
        "type": "qcm",
        "natureId": "phases_seance",
        "prompt": "Dans quelle phase les élèves confrontent-ils leurs procédures ?",
        "options": [
          "La mise en commun",
          "L'entraînement",
          "La mise en route"
        ],
        "answer": 0,
        "hint": "Observer, comparer les travaux.",
        "explanationRight": "Exact ! La mise en commun observe et confronte les travaux et procédures.",
        "explanationWrong": "C'est la mise en commun et synthèse qui confronte les procédures.",
        "testTip": "Mise en commun : confronter."
      },
      {
        "type": "qcm",
        "natureId": "roles",
        "prompt": "L'institutionnalisation, c'est le moment où l'enseignant...",
        "options": [
          "Relie les connaissances construites aux savoirs reconnus",
          "Distribue le matériel",
          "Corrige les copies"
        ],
        "answer": 0,
        "hint": "Nommer le savoir visé.",
        "explanationRight": "Exact ! Il relie ce que la classe a construit aux savoirs institutionnellement reconnus.",
        "explanationWrong": "Institutionnaliser : relier aux savoirs reconnus visés par l'enseignement.",
        "testTip": "Relier au savoir reconnu."
      },
      {
        "type": "duel",
        "natureId": "roles",
        "word": "dévolution",
        "sentenceA": "L'élève comprend l'enjeu et fait le problème sien, il cherche pour lui-même.",
        "sentenceB": "L'enseignant écrit au tableau la règle à retenir pour tous.",
        "prompt": "Dans quelle phrase y a-t-il dévolution ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "S'approprier la situation.",
        "explanationRight": "Exact ! L'élève s'approprie la situation : c'est la dévolution. La phrase B est l'institutionnalisation.",
        "explanationWrong": "Phrase B : institutionnalisation. La dévolution est en phrase A.",
        "testTip": "Dévolution : s'approprier."
      },
      {
        "type": "clickword",
        "natureId": "phases_seance",
        "prompt": "Clique sur la phase qui vient juste après la recherche :",
        "tokens": [
          "Appropriation",
          "Mise en commun",
          "Entraînement",
          "Transfert"
        ],
        "correctIndex": 1,
        "hint": "On confronte ce qu'on a trouvé.",
        "explanationRight": "Bien vu ! Après la recherche, la mise en commun et synthèse.",
        "explanationWrong": "Ordre : appropriation, recherche, mise en commun, structuration, entraînement.",
        "testTip": "Recherche puis mise en commun."
      },
      {
        "type": "axes",
        "natureId": "phases_seance",
        "sentence": "Trois moments de séance.",
        "prompt": "À quelle phase ?",
        "axes": [
          {
            "label": "Les élèves manipulent et essaient",
            "options": [
              "Recherche",
              "Structuration"
            ],
            "answer": 0
          },
          {
            "label": "Trace écrite de ce qu'on retient",
            "options": [
              "Recherche",
              "Structuration"
            ],
            "answer": 1
          },
          {
            "label": "Jeux et rituels pour automatiser",
            "options": [
              "Entraînement",
              "Appropriation"
            ],
            "answer": 0
          }
        ],
        "hint": "Chercher, écrire, automatiser.",
        "explanationRight": "Parfait ! Manipuler : recherche. Trace écrite : structuration. Jeux : entraînement.",
        "explanationWrong": "Recherche, structuration, entraînement : trois phases distinctes.",
        "testTip": "Chercher, structurer, s'entraîner."
      },
      {
        "type": "qcm",
        "natureId": "roles",
        "prompt": "Quels sont les trois rôles des élèves ?",
        "options": [
          "Action, formulation, validation",
          "Écoute, copie, récitation"
        ],
        "answer": 0,
        "hint": "Faire, dire, prouver.",
        "explanationRight": "Exact ! Action, formulation, validation.",
        "explanationWrong": "Le cours retient : action, formulation, validation.",
        "testTip": "Agir, formuler, valider."
      },
      {
        "type": "ardoise",
        "natureId": "phases_seance",
        "title": "Exercice sur ardoise — Phases et rôles",
        "prompt": "De mémoire, écris en trois points numérotés :\n1. Les sept phases d'une séance, dans l'ordre.\n2. Les deux gestes de l'enseignant, avec ce que chacun signifie.\n3. Les trois rôles des élèves, dans l'ordre.",
        "checklist": [
          "1. Mise en route et appropriation, recherche, mise en commun et synthèse, structuration, entraînement, évaluation, transfert",
          "2. Enseignant : dévolution (l'élève s'approprie la situation) ; institutionnalisation (relier les connaissances construites aux savoirs reconnus)",
          "3. Élèves : action, formulation, validation"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Un point à la fois : phases, enseignant, élèves."
      }
    ]
  },
  {
    "id": 5,
    "title": "Vocabulaire et bilan",
    "subtitle": "Didactique, obstacle, erreur, contrat : réactivation",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Les mots de la didactique",
        "body": "• L'essentiel : cinq mots du cours, à ne pas confondre.\n• DIDACTIQUE DES MATHS : étude de la transmission et de l'acquisition des mathématiques, en situation scolaire.\n• APPRENTISSAGE : modification DURABLE de compétence.\n• Réussir une fois ne suffit pas.\n• OBSTACLE : erreurs reproductibles et persistantes.\n• Souvent, une connaissance qui a réussi dans un autre domaine échoue ici.\n• Ex. : appliquer aux décimaux une règle vraie pour les entiers.\n• ERREUR : une démarche à remettre en question.\n• ÉCHEC : un résultat non atteint.\n• Erreur et échec ne sont donc pas synonymes.\n• CONTRAT DIDACTIQUE : attentes mutuelles de l'enseignant et des élèves par rapport au savoir.\n• Une partie de ces attentes est implicite, jamais dite.\n• À retenir : apprentissage = durable ; obstacle = erreurs persistantes ; erreur = démarche, échec = résultat.",
        "tip": "Erreur : démarche. Échec : résultat."
      },
      {
        "type": "qcm",
        "natureId": "vocabulaire",
        "prompt": "Un obstacle se manifeste par des erreurs...",
        "options": [
          "Rares et dues au hasard",
          "Reproductibles et persistantes"
        ],
        "answer": 1,
        "hint": "Elles reviennent, toujours les mêmes.",
        "explanationRight": "Exact ! Des erreurs reproductibles et persistantes, signe d'une connaissance qui a réussi ailleurs.",
        "explanationWrong": "L'obstacle produit des erreurs reproductibles et persistantes.",
        "testTip": "Obstacle : erreurs persistantes."
      },
      {
        "type": "duel",
        "natureId": "vocabulaire",
        "word": "erreur",
        "sentenceA": "L'élève additionne les dénominateurs : sa démarche est à remettre en question.",
        "sentenceB": "La note est en dessous de la moyenne : le résultat attendu n'est pas atteint.",
        "prompt": "Dans quelle phrase parle-t-on d'une erreur, au sens du cours ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Démarche ou résultat ?",
        "explanationRight": "Exact ! L'erreur est une démarche ; la phrase B décrit un échec, un résultat.",
        "explanationWrong": "Phrase B : échec. L'erreur, démarche, est en phrase A.",
        "testTip": "Erreur : démarche. Échec : résultat."
      },
      {
        "type": "clickword",
        "natureId": "vocabulaire",
        "prompt": "Clique sur la définition de l'apprentissage :",
        "tokens": [
          "Modification durable de compétence",
          "Récitation du jour même",
          "Organisation de la classe",
          "Résultat non atteint"
        ],
        "correctIndex": 0,
        "hint": "Le mot clé est durable.",
        "explanationRight": "Bien vu ! Modification durable de compétence.",
        "explanationWrong": "Apprentissage : modification durable de compétence.",
        "testTip": "Durable, donc appris."
      },
      {
        "type": "qcm",
        "natureId": "definition_brun",
        "prompt": "Rappel : selon Brun, la solution d'un problème...",
        "options": [
          "Saute aux yeux",
          "Ne saute pas aux yeux mais reste possible à construire"
        ],
        "answer": 1,
        "hint": "Troisième élément.",
        "explanationRight": "Exact ! Pas évidente, pas connue tout de suite, mais possible à construire.",
        "explanationWrong": "Formule de Brun : ne saute pas aux yeux, possible à construire.",
        "testTip": "Pas évidente, mais possible."
      },
      {
        "type": "axes",
        "natureId": "fausses_representations",
        "sentence": "Rappel Charnay.",
        "prompt": "Fausse représentation ?",
        "axes": [
          {
            "label": "« Il faut utiliser tous les nombres. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "« Plusieurs démarches peuvent marcher. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "« Un problème a toujours une solution. »",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "Les quatre idées fausses.",
        "explanationRight": "Parfait ! Tous les nombres et toujours une solution : fausses représentations.",
        "explanationWrong": "Charnay dénonce ces deux idées.",
        "testTip": "Charnay, encore et toujours."
      },
      {
        "type": "qcm",
        "natureId": "vocabulaire",
        "prompt": "Le contrat didactique désigne...",
        "options": [
          "Les règles de vie de la classe",
          "Les attentes mutuelles sur le savoir mathématique"
        ],
        "answer": 1,
        "hint": "Règles de vie : c'est le contrat pédagogique.",
        "explanationRight": "Exact ! Attentes mutuelles enseignant-élèves par rapport au savoir. Les règles de vie, c'est le contrat pédagogique.",
        "explanationWrong": "Contrat pédagogique : règles de vie. Contrat didactique : attentes sur le savoir.",
        "testTip": "Didactique : le savoir."
      },
      {
        "type": "ardoise",
        "natureId": "vocabulaire",
        "title": "Exercice sur ardoise — Bilan du parcours",
        "prompt": "De mémoire, écris en trois points numérotés, uniquement sur les mots de cette étape :\n1. La différence entre erreur et échec.\n2. Ce qui caractérise un obstacle.\n3. Ce que désigne le contrat didactique.",
        "checklist": [
          "1. Erreur : une démarche à remettre en question. Échec : un résultat non atteint",
          "2. Obstacle : des erreurs reproductibles et persistantes, souvent une connaissance qui a réussi dans un autre domaine",
          "3. Contrat didactique : les attentes mutuelles de l'enseignant et des élèves par rapport au savoir, explicites et implicites"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Erreur = démarche, échec = résultat."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "definition_brun",
    "sentence": "Un problème selon Jean Brun.",
    "target": "Jean Brun",
    "prompt": "Combien d'éléments composent un problème selon Brun ?",
    "options": [
      "Deux",
      "Trois",
      "Quatre",
      "Cinq"
    ],
    "answer": 1,
    "hint": "Situation, actions, rapport.",
    "expRight": "Trois éléments.",
    "expWrong": "Brun distingue trois éléments.",
    "testTip": "Brun : trois."
  },
  {
    "natureId": "definition_brun",
    "sentence": "La situation initiale d'un problème.",
    "target": "situation initiale",
    "prompt": "Que comporte la situation initiale ?",
    "options": [
      "Un but à atteindre",
      "La solution",
      "La correction",
      "Un exemple résolu"
    ],
    "answer": 0,
    "hint": "Premier élément.",
    "expRight": "Un but à atteindre.",
    "expWrong": "Situation initiale : un but à atteindre.",
    "testTip": "D'abord le but."
  },
  {
    "natureId": "definition_brun",
    "sentence": "La solution ne saute pas aux yeux.",
    "target": "solution",
    "prompt": "Selon Brun, la solution d'un problème...",
    "options": [
      "Est connue tout de suite",
      "Ne saute pas aux yeux mais reste possible à construire",
      "Est impossible à trouver",
      "Est donnée dans l'énoncé"
    ],
    "answer": 1,
    "hint": "Troisième élément.",
    "expRight": "Pas évidente, mais possible à construire.",
    "expWrong": "Formule exacte de Brun.",
    "testTip": "Pas évidente, mais possible."
  },
  {
    "natureId": "definition_brun",
    "sentence": "Une suite d'actions ou d'opérations.",
    "target": "actions",
    "prompt": "À quoi sert la suite d'actions, chez Brun ?",
    "options": [
      "À arriver au but",
      "À décorer la copie",
      "À éviter de réfléchir",
      "À recopier l'énoncé"
    ],
    "answer": 0,
    "hint": "Deuxième élément.",
    "expRight": "À arriver au but.",
    "expWrong": "Les actions mènent au but visé.",
    "testTip": "Actions vers le but."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "Les fausses représentations selon Charnay.",
    "target": "Charnay",
    "prompt": "Qui a listé les fausses représentations de la résolution de problèmes ?",
    "options": [
      "Jean Brun",
      "Roland Charnay",
      "Guy Brousseau",
      "Jérôme Bruner"
    ],
    "answer": 1,
    "hint": "Brun définit, l'autre dénonce.",
    "expRight": "Roland Charnay.",
    "expWrong": "Charnay : fausses représentations. Brun : définition.",
    "testTip": "Charnay dénonce."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "« Un problème est forcément numérique. »",
    "target": "numérique",
    "prompt": "Cette affirmation est...",
    "options": [
      "Vraie",
      "Une fausse représentation",
      "La définition de Brun",
      "Un objectif du programme"
    ],
    "answer": 1,
    "hint": "Construire une boîte.",
    "expRight": "Une fausse représentation selon Charnay.",
    "expWrong": "Un problème peut être géométrique ou de construction.",
    "testTip": "Pas forcément numérique."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "« Un problème a toujours une solution. »",
    "target": "solution",
    "prompt": "Cette affirmation est...",
    "options": [
      "Vraie",
      "Une fausse représentation",
      "La définition de Brun",
      "Toujours vérifiée en classe"
    ],
    "answer": 1,
    "hint": "Deuxième idée fausse.",
    "expRight": "Une fausse représentation.",
    "expWrong": "Un problème peut ne pas avoir de solution.",
    "testTip": "Pas toujours de solution."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "Utiliser tous les nombres de l'énoncé.",
    "target": "tous les nombres",
    "prompt": "Faut-il utiliser tous les nombres d'un énoncé ?",
    "options": [
      "Oui, toujours",
      "Non, un nombre peut être inutile",
      "Oui, en les additionnant",
      "Oui, en les multipliant"
    ],
    "answer": 1,
    "hint": "Troisième idée fausse.",
    "expRight": "Non, une donnée peut être inutile.",
    "expWrong": "Tous les nombres : fausse représentation.",
    "testTip": "Un nombre peut être inutile."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "« Il n'y a qu'une démarche possible. »",
    "target": "démarche",
    "prompt": "Cette affirmation est...",
    "options": [
      "Vraie",
      "Une fausse représentation",
      "Un conseil du programme",
      "La définition de Brun"
    ],
    "answer": 1,
    "hint": "Quatrième idée fausse.",
    "expRight": "Une fausse représentation.",
    "expWrong": "Plusieurs démarches peuvent aboutir.",
    "testTip": "Plusieurs démarches."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "Combien de fausses représentations dans le cours ?",
    "target": "fausses représentations",
    "prompt": "Combien Charnay en liste-t-il ?",
    "options": [
      "Deux",
      "Trois",
      "Quatre",
      "Six"
    ],
    "answer": 2,
    "hint": "Numérique, solution, nombres, démarche.",
    "expRight": "Quatre.",
    "expWrong": "Quatre idées fausses dans le cours.",
    "testTip": "Charnay : quatre."
  },
  {
    "natureId": "resolution",
    "sentence": "Se représenter la situation avant de calculer.",
    "target": "représenter",
    "prompt": "Avant de calculer, il faut d'abord...",
    "options": [
      "Additionner tous les nombres",
      "Se construire une représentation de la situation",
      "Souligner les nombres",
      "Chercher l'opération du chapitre"
    ],
    "answer": 1,
    "hint": "Point de vigilance du cours.",
    "expRight": "Se représenter la situation.",
    "expWrong": "Sans représentation, les aides ne servent pas.",
    "testTip": "Représenter d'abord."
  },
  {
    "natureId": "phases_seance",
    "sentence": "La mise en commun et synthèse.",
    "target": "mise en commun",
    "prompt": "Que fait-on pendant la mise en commun ?",
    "options": [
      "On confronte les procédures des élèves",
      "On distribue les devoirs",
      "On récite les tables",
      "On corrige en silence"
    ],
    "answer": 0,
    "hint": "Observer et comparer.",
    "expRight": "On confronte les procédures.",
    "expWrong": "Mise en commun : confronter les travaux.",
    "testTip": "Confronter les procédures."
  },
  {
    "natureId": "phases_seance",
    "sentence": "La phase de structuration.",
    "target": "structuration",
    "prompt": "La structuration sert à...",
    "options": [
      "Garder une trace écrite de ce qu'on retient",
      "Manipuler librement",
      "Évaluer les élèves",
      "Ranger le matériel"
    ],
    "answer": 0,
    "hint": "Trace écrite.",
    "expRight": "Garder une trace écrite.",
    "expWrong": "Structuration : écrits et apport de l'enseignant.",
    "testTip": "Structurer : écrire."
  },
  {
    "natureId": "roles",
    "sentence": "La dévolution.",
    "target": "dévolution",
    "prompt": "La dévolution, c'est quand...",
    "options": [
      "L'élève s'approprie la situation",
      "L'enseignant donne la réponse",
      "On change de salle",
      "On évalue"
    ],
    "answer": 0,
    "hint": "S'approprier.",
    "expRight": "L'élève s'approprie la situation.",
    "expWrong": "Dévolution : appropriation par l'élève.",
    "testTip": "S'approprier."
  },
  {
    "natureId": "roles",
    "sentence": "L'institutionnalisation.",
    "target": "institutionnalisation",
    "prompt": "Institutionnaliser, c'est...",
    "options": [
      "Relier les connaissances construites aux savoirs reconnus",
      "Faire un contrôle",
      "Donner un exercice",
      "Former des groupes"
    ],
    "answer": 0,
    "hint": "Nommer le savoir.",
    "expRight": "Relier aux savoirs reconnus.",
    "expWrong": "L'enseignant relie au savoir institutionnel.",
    "testTip": "Relier au savoir."
  },
  {
    "natureId": "roles",
    "sentence": "Les rôles des élèves.",
    "target": "élèves",
    "prompt": "Les trois rôles des élèves sont...",
    "options": [
      "Action, formulation, validation",
      "Écoute, copie, silence",
      "Lecture, écriture, calcul",
      "Jeu, repos, goûter"
    ],
    "answer": 0,
    "hint": "Faire, dire, prouver.",
    "expRight": "Action, formulation, validation.",
    "expWrong": "Trois rôles dans le cours.",
    "testTip": "Agir, formuler, valider."
  },
  {
    "natureId": "vocabulaire",
    "sentence": "Un obstacle en mathématiques.",
    "target": "obstacle",
    "prompt": "Un obstacle se manifeste par...",
    "options": [
      "Des erreurs reproductibles et persistantes",
      "Un oubli passager",
      "Une copie propre",
      "Un bon résultat"
    ],
    "answer": 0,
    "hint": "Elles reviennent.",
    "expRight": "Des erreurs reproductibles et persistantes.",
    "expWrong": "Souvent une connaissance qui a réussi ailleurs.",
    "testTip": "Obstacle : persistant."
  },
  {
    "natureId": "vocabulaire",
    "sentence": "Erreur et échec.",
    "target": "Erreur",
    "prompt": "L'erreur, au sens du cours, désigne...",
    "options": [
      "Un résultat non atteint",
      "Une démarche à remettre en question",
      "Une mauvaise note",
      "Un oubli de matériel"
    ],
    "answer": 1,
    "hint": "Démarche ou résultat ?",
    "expRight": "Une démarche à remettre en question.",
    "expWrong": "Échec : résultat. Erreur : démarche.",
    "testTip": "Erreur : démarche."
  },
  {
    "natureId": "vocabulaire",
    "sentence": "L'apprentissage.",
    "target": "apprentissage",
    "prompt": "L'apprentissage est une modification...",
    "options": [
      "Durable de compétence",
      "Passagère de l'humeur",
      "De la salle de classe",
      "Du programme"
    ],
    "answer": 0,
    "hint": "Mot clé : durable.",
    "expRight": "Durable de compétence.",
    "expWrong": "Définition du cours.",
    "testTip": "Durable."
  },
  {
    "natureId": "vocabulaire",
    "sentence": "Le contrat didactique.",
    "target": "contrat didactique",
    "prompt": "Le contrat didactique concerne...",
    "options": [
      "Les règles de vie",
      "Les attentes mutuelles sur le savoir",
      "Les horaires",
      "Le règlement intérieur"
    ],
    "answer": 1,
    "hint": "Pédagogique : règles de vie.",
    "expRight": "Les attentes mutuelles sur le savoir.",
    "expWrong": "Contrat pédagogique : règles de vie.",
    "testTip": "Didactique : savoir."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "definition_brun",
    "sentence": "Construire une boîte à fond carré, dimensions inconnues.",
    "target": "boîte",
    "prompt": "Cette situation est-elle un problème au sens de Brun ?",
    "options": [
      "Oui : but et solution à construire",
      "Non : il n'y a pas de nombres",
      "Non : c'est du bricolage",
      "Oui : car c'est long"
    ],
    "answer": 0,
    "hint": "Pas forcément numérique.",
    "expRight": "Oui, but et solution à construire.",
    "expWrong": "Un problème n'est pas forcément numérique.",
    "testTip": "Construire : problème."
  },
  {
    "natureId": "definition_brun",
    "sentence": "Appliquer la technique de soustraction apprise hier.",
    "target": "technique",
    "prompt": "Pour l'élève qui la connaît, c'est...",
    "options": [
      "Un problème",
      "Une application, pas un problème",
      "Une fausse représentation",
      "Un obstacle"
    ],
    "answer": 1,
    "hint": "Solution connue tout de suite.",
    "expRight": "Une application.",
    "expWrong": "Solution connue : plus un problème.",
    "testTip": "Connu : application."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "« La maîtresse connaît forcément la réponse. »",
    "target": "réponse",
    "prompt": "Cette idée est...",
    "options": [
      "Juste",
      "Une fausse représentation",
      "La définition de Brun",
      "Un objectif"
    ],
    "answer": 1,
    "hint": "Toujours une solution connue.",
    "expRight": "Une fausse représentation.",
    "expWrong": "Charnay dénonce cette idée.",
    "testTip": "Pas forcément connue."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "Un énoncé avec un nombre inutile.",
    "target": "inutile",
    "prompt": "Ce nombre inutile sert à...",
    "options": [
      "Tromper pour rien",
      "Déconstruire l'idée qu'il faut tout utiliser",
      "Allonger l'énoncé",
      "Tester la lecture seule"
    ],
    "answer": 1,
    "hint": "Troisième idée fausse.",
    "expRight": "Déconstruire le réflexe « tous les nombres ».",
    "expWrong": "C'est un vrai piège didactique.",
    "testTip": "Donnée inutile : piège utile."
  },
  {
    "natureId": "resolution",
    "sentence": "Souligner les nombres et les mots-clés.",
    "target": "Souligner",
    "prompt": "Selon le cours, ces aides méthodologiques...",
    "options": [
      "Suffisent à résoudre",
      "N'aident pas sans représentation de la situation",
      "Sont interdites",
      "Remplacent la réflexion"
    ],
    "answer": 1,
    "hint": "Point de vigilance.",
    "expRight": "Elles n'aident pas sans représentation.",
    "expWrong": "D'abord se représenter la situation.",
    "testTip": "Représenter d'abord."
  },
  {
    "natureId": "phases_seance",
    "sentence": "Jeux, rituels, exercices traditionnels.",
    "target": "Jeux",
    "prompt": "Ces activités relèvent de la phase...",
    "options": [
      "D'appropriation",
      "D'entraînement",
      "De mise en commun",
      "De transfert"
    ],
    "answer": 1,
    "hint": "Automatiser.",
    "expRight": "D'entraînement.",
    "expWrong": "Entraînement : automatiser les savoirs.",
    "testTip": "S'entraîner pour automatiser."
  },
  {
    "natureId": "phases_seance",
    "sentence": "Réutiliser la notion un mois plus tard, dans un autre contexte.",
    "target": "Réutiliser",
    "prompt": "C'est la phase de...",
    "options": [
      "Recherche",
      "Transfert",
      "Appropriation",
      "Structuration"
    ],
    "answer": 1,
    "hint": "Temps différé, autre activité.",
    "expRight": "Transfert.",
    "expWrong": "Vérifier si la notion est vraiment acquise.",
    "testTip": "Transfert : autre contexte."
  },
  {
    "natureId": "roles",
    "sentence": "Changer les nombres d'un problème pour modifier les stratégies.",
    "target": "nombres",
    "prompt": "On modifie alors une...",
    "options": [
      "Variable didactique",
      "Règle de vie",
      "Consigne de sécurité",
      "Note"
    ],
    "answer": 0,
    "hint": "Élément modifiable par le maître.",
    "expRight": "Une variable didactique.",
    "expWrong": "Elle affecte la hiérarchie des stratégies.",
    "testTip": "Variable didactique."
  },
  {
    "natureId": "vocabulaire",
    "sentence": "La didactique des mathématiques étudie...",
    "target": "didactique",
    "prompt": "Elle étudie...",
    "options": [
      "La transmission et l'acquisition des mathématiques",
      "L'histoire des nombres seulement",
      "Les manuels uniquement",
      "Les programmes par cœur"
    ],
    "answer": 0,
    "hint": "En situation scolaire.",
    "expRight": "Transmission et acquisition des mathématiques.",
    "expWrong": "Définition du cours.",
    "testTip": "Transmettre, acquérir."
  },
  {
    "natureId": "vocabulaire",
    "sentence": "Une connaissance qui a réussi dans un domaine et échoue dans un autre.",
    "target": "connaissance",
    "prompt": "Elle peut être à l'origine d'un...",
    "options": [
      "Obstacle",
      "Contrat",
      "Transfert",
      "Rituel"
    ],
    "answer": 0,
    "hint": "Erreurs persistantes.",
    "expRight": "Un obstacle.",
    "expWrong": "Définition de l'obstacle.",
    "testTip": "Obstacle."
  },
  {
    "natureId": "definition_brun",
    "sentence": "Le rapport entre le sujet et la situation.",
    "target": "rapport",
    "prompt": "Chez Brun, ce rapport signifie que la solution...",
    "options": [
      "Est évidente",
      "N'est pas connue tout de suite",
      "Est impossible",
      "Est dans le manuel"
    ],
    "answer": 1,
    "hint": "Troisième élément.",
    "expRight": "N'est pas connue tout de suite.",
    "expWrong": "Mais possible à construire.",
    "testTip": "Pas connue tout de suite."
  },
  {
    "natureId": "fausses_representations",
    "sentence": "Deux démarches différentes, même résultat juste.",
    "target": "démarches",
    "prompt": "Cela contredit l'idée fausse...",
    "options": [
      "Forcément numérique",
      "Une seule démarche possible",
      "Tous les nombres",
      "Toujours une solution"
    ],
    "answer": 1,
    "hint": "Quatrième idée.",
    "expRight": "Une seule démarche possible.",
    "expWrong": "Plusieurs démarches peuvent aboutir.",
    "testTip": "Plusieurs démarches."
  },
  {
    "natureId": "phases_seance",
    "sentence": "Comprendre le but et les contraintes de la tâche.",
    "target": "Comprendre le but",
    "prompt": "C'est la phase...",
    "options": [
      "D'appropriation",
      "D'évaluation",
      "De structuration",
      "D'entraînement"
    ],
    "answer": 0,
    "hint": "Entrer dans la situation.",
    "expRight": "D'appropriation.",
    "expWrong": "Mise en route et appropriation.",
    "testTip": "S'approprier la tâche."
  },
  {
    "natureId": "roles",
    "sentence": "L'enseignant nomme le savoir visé après la recherche.",
    "target": "nomme le savoir",
    "prompt": "C'est...",
    "options": [
      "La dévolution",
      "L'institutionnalisation",
      "L'évaluation",
      "Le transfert"
    ],
    "answer": 1,
    "hint": "Relier au savoir reconnu.",
    "expRight": "L'institutionnalisation.",
    "expWrong": "Après la construction par les élèves.",
    "testTip": "Institutionnaliser."
  },
  {
    "natureId": "vocabulaire",
    "sentence": "Les règles de vie de la classe.",
    "target": "règles de vie",
    "prompt": "Elles relèvent du contrat...",
    "options": [
      "Didactique",
      "Pédagogique",
      "De travail",
      "De lecture"
    ],
    "answer": 1,
    "hint": "Pas lié à une discipline.",
    "expRight": "Pédagogique.",
    "expWrong": "Contrat didactique : le savoir.",
    "testTip": "Pédagogique : vie de classe."
  },
  {
    "natureId": "resolution",
    "sentence": "Manipuler, schématiser, puis écrire en langage mathématique.",
    "target": "Manipuler",
    "prompt": "Cette progression va...",
    "options": [
      "Du concret vers l'abstrait",
      "De l'abstrait vers le concret",
      "Du calcul vers le jeu",
      "De l'écrit vers l'oral seulement"
    ],
    "answer": 0,
    "hint": "Manipulation, représentation, abstraction.",
    "expRight": "Du concret vers l'abstrait.",
    "expWrong": "Progression des programmes.",
    "testTip": "Concret vers abstrait."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "objectifs",
    "name": "Un objectif d'apprentissage",
    "shortName": "Objectifs",
    "category": "type",
    "summary": "Verbe d'action à l'infinitif, complément précis, comportement observable et mesurable, formulation positive et univoque.",
    "pitfalls": "« L'élève découvre... » ou « On apprend à... » ne sont pas des objectifs bien formulés.",
        "cours": "La forme d'un objectif. Un objectif pédagogique bien formulé obéit à des critères précis. Il commence par un verbe d'action à l'infinitif, décrire, expliquer, appliquer, analyser, justifier, comparer, ranger, calculer, et précise par un complément l'apprentissage attendu : comparer ne suffit pas, il faut dire comparer des fractions simples.\n\nObservable et mesurable. Un objectif décrit nécessairement un comportement observable et mesurable, manifestation directe de l'apprentissage attendu : on doit pouvoir voir si l'élève y parvient. Il est exprimé en fonction des élèves, au terme de ce cours, vous serez en mesure de, formulé sous forme positive, sans négation, et univoque, ne permettant qu'une seule interprétation. Respecter les règles est recevable, ne pas enfreindre les règles ne l'est pas.\n\nLes formulations à écarter. Beaucoup d'assertions ressemblent à des objectifs sans en être. L'élève découvre les nombres décimaux décrit une activité, pas un comportement observable attendu au terme de l'apprentissage. On apprend à comparer des nombres, les élèves s'exercent à reproduire des figures, l'enfant est capable de reconnaître des figures : aucune ne respecte la forme attendue. À l'inverse, résoudre des problèmes à une ou deux étapes en mobilisant les connaissances adaptées, ou convertir des mesures, sont correctement rédigés.\n\nÀ retenir. Verbe d'action à l'infinitif, complément précis, comportement observable et mesurable, forme positive, interprétation unique : si un critère manque, ce n'est pas un objectif bien formulé.",
"items": [
      {
        "title": "Verbe d'action",
        "desc": "À l'infinitif : décrire, appliquer, justifier...",
        "words": "infinitif",
        "example": "Comparer, ranger, calculer."
      },
      {
        "title": "Complément précis",
        "desc": "Il précise l'apprentissage attendu",
        "words": "complément",
        "example": "Comparer des fractions simples."
      },
      {
        "title": "Observable et mesurable",
        "desc": "Un comportement qu'on peut voir et évaluer",
        "words": "observable",
        "example": "On peut vérifier si c'est réussi."
      },
      {
        "title": "Positif et univoque",
        "desc": "Formulation positive, une seule interprétation",
        "words": "positif",
        "example": "Respecter, plutôt que ne pas enfreindre."
      }
    ]
  },
  {
    "id": "apparier",
    "name": "Faire correspondre objectif et activité",
    "shortName": "Apparier",
    "category": "type",
    "summary": "Retrouver dans un extrait de programme l'objectif qui correspond à une activité, en tenant compte du niveau de classe.",
    "pitfalls": "Attention au niveau de classe : le même exercice ne vise pas le même objectif en CP et en CM2.",
        "cours": "La tâche. Faire correspondre un objectif d'apprentissage à une activité mathématique consiste, à partir d'un exercice donné, à retrouver dans les programmes officiels l'objectif ou les objectifs qui lui correspondent. Il ne s'agit pas de les apprendre par cœur, mais d'y retrouver le bon objectif. On lit d'abord l'activité : notion en jeu, tâche précise demandée, niveau de classe.\n\nLe niveau de classe. C'est le point de vigilance principal : le même exercice ne vise pas le même objectif en CP et en CM2. Partager une pizza en parts égales relève, au CE1, de la découverte des fractions comme parts d'un tout, alors qu'au cycle 3 elle peut viser comparaison ou opérations sur les fractions. De même, les fractions arrivent dès le CE1, les décimaux seulement au cycle 3 : un partage en dixièmes ne peut pas viser un objectif de cycle 2.\n\nPlusieurs objectifs possibles. Une activité peut en viser plusieurs à la fois : un problème de monnaie mobilise le calcul, la connaissance des pièces et billets en euros et la résolution de problèmes. Il faut donc accepter un ou plusieurs objectifs, justifiés par ce que l'élève doit faire. Méthode : décrire la tâche en action observable, puis chercher la formulation correspondante, bon domaine, bonne classe.\n\nÀ retenir. Notion, tâche, niveau, puis l'objectif correspondant, sans réciter les programmes. Le niveau de classe départage le plus souvent les réponses, et plusieurs objectifs peuvent convenir.",
"items": [
      {
        "title": "Lire l'activité",
        "desc": "Quelle notion, quelle tâche, quel niveau ?",
        "words": "activité",
        "example": "Partager une pizza en parts égales."
      },
      {
        "title": "Chercher dans l'extrait",
        "desc": "Retrouver l'objectif, pas apprendre par cœur",
        "words": "extrait",
        "example": "Les programmes sont fournis."
      },
      {
        "title": "Vérifier le niveau",
        "desc": "L'objectif doit correspondre à la classe",
        "words": "niveau",
        "example": "Fractions dès le CE1, décimaux au CM1."
      },
      {
        "title": "Plusieurs objectifs",
        "desc": "Une activité peut en viser plusieurs",
        "words": "plusieurs",
        "example": "Calculer et résoudre à la fois."
      }
    ]
  },
  {
    "id": "cycle1",
    "name": "Spécificités du cycle 1",
    "shortName": "Cycle 1",
    "category": "type",
    "summary": "Premiers outils mathématiques, découpage par âge, cinq thématiques, manipulation et verbalisation, fréquentation quotidienne.",
    "pitfalls": "Le cycle 1 est découpé par âge : avant 4 ans, à partir de 4 ans, à partir de 5 ans.",
        "cours": "Les premiers outils. Au cycle 1, celui de l'école maternelle, les mathématiques sont l'acquisition des premiers outils mathématiques. Sa première spécificité est un découpage par âge : les contenus sont repérés selon qu'ils sont à aborder avant 4 ans, à partir de 4 ans ou à partir de 5 ans, et non classe par classe comme ensuite.\n\nCinq thématiques. Le contenu s'organise en cinq thématiques : découvrir les nombres, utiliser les nombres pour résoudre des problèmes, explorer les solides et les formes planes, explorer des grandeurs comme la forme et la masse, et se familiariser avec des motifs organisés, c'est-à-dire des suites organisées. Les intitulés, du point de vue de l'enfant, marquent l'entrée progressive dans les mathématiques.\n\nManipuler et verbaliser. L'apprentissage passe par le jeu, les problèmes concrets, l'entraînement, la mémorisation et la manipulation d'objets, d'abord figuratifs puis de plus en plus abstraits. Les enfants verbalisent procédures et stratégies, par exemple comment ils ont composé un nombre. L'enseignant institutionnalise les apprentissages. La fréquentation des mathématiques est enfin quotidienne : toutes les occasions de la journée sont saisies, pas seulement un créneau isolé.\n\nÀ retenir. Cycle 1 : découpage par âge, avant 4 ans, à partir de 4 ans, à partir de 5 ans ; cinq thématiques des premiers outils ; manipulation et verbalisation, au quotidien.",
"items": [
      {
        "title": "Découpage par âge",
        "desc": "Avant 4 ans, à partir de 4 ans, à partir de 5 ans",
        "words": "par âge",
        "example": "Spécificité du cycle 1."
      },
      {
        "title": "Cinq thématiques",
        "desc": "Nombres, problèmes, solides et formes, grandeurs, motifs organisés",
        "words": "cinq",
        "example": "Découvrir les nombres..."
      },
      {
        "title": "Manipulation",
        "desc": "Jeu, problèmes concrets, entraînement, mémorisation, manipulation",
        "words": "manipuler",
        "example": "Et verbaliser les procédures."
      },
      {
        "title": "Quotidien",
        "desc": "Fréquentation quotidienne des mathématiques",
        "words": "chaque jour",
        "example": "Toutes les occasions sont saisies."
      }
    ]
  },
  {
    "id": "cycle2",
    "name": "Spécificités du cycle 2",
    "shortName": "Cycle 2",
    "category": "forme",
    "summary": "Savoirs fondamentaux, du concret à l'abstrait, priorité numération-calcul-problèmes : deux tiers du temps au minimum.",
    "pitfalls": "Fractions dès le CE1 ; les nombres décimaux attendent le cycle 3.",
        "cours": "Les savoirs fondamentaux. Au cycle 2, les mathématiques participent à établir les savoirs fondamentaux, dans un enseignement explicite, structuré et progressif. La démarche mène du concret à l'abstrait, en passant par la représentation imagée : les élèves manipulent des objets tangibles, matériel de numération, bandes de papier, monnaie fictive, puis passent à la représentation schématisée, avant le langage mathématique, écriture fractionnaire et symboles.\n\nLa priorité aux nombres. Deuxième spécificité : la priorité donnée à la numération, au calcul et à la résolution de problèmes arithmétiques, socle des cycles suivants pour les nombres, le calcul et l'algèbre. Elle est chiffrée : chaque année du cycle 2, les deux tiers du temps d'enseignement des mathématiques au minimum sont consacrés aux nombres, au calcul et aux problèmes.\n\nFractions et automatismes. Les fractions sont introduites dès le CE1, comme parts d'un tout, avec leur écriture fractionnaire, puis comparées dans des cas simples ; au CE2, le partage d'une unité de longueur permet de les positionner sur une bande-unité graduée. Les décimaux attendent le cycle 3. Le cycle 2 insiste aussi sur les automatismes : faits numériques mémorisés et fluence en calcul mental, mesurée par des tests d'une minute où l'élève restitue un maximum de résultats.\n\nÀ retenir. Cycle 2 : du concret à l'abstrait par la représentation ; priorité numération, calcul, problèmes, au moins deux tiers du temps ; fractions dès le CE1, sans décimaux ; automatismes et fluence.",
"items": [
      {
        "title": "Concret vers abstrait",
        "desc": "Manipuler, représenter, puis langage mathématique",
        "words": "concret",
        "example": "Objets, schémas, symboles."
      },
      {
        "title": "Priorité nombres",
        "desc": "Numération, calcul, problèmes arithmétiques",
        "words": "priorité",
        "example": "Le socle pour la suite."
      },
      {
        "title": "Deux tiers du temps",
        "desc": "Au minimum pour nombres, calcul, problèmes",
        "words": "deux tiers",
        "example": "Chaque année du cycle 2."
      },
      {
        "title": "Fractions au CE1",
        "desc": "Introduites dès le CE1, décimaux au cycle 3",
        "words": "fractions",
        "example": "Pas de décimaux au cycle 2."
      },
      {
        "title": "Automatismes",
        "desc": "Faits numériques et fluence en calcul mental",
        "words": "fluence",
        "example": "Résultats restitués en une minute."
      }
    ]
  },
  {
    "id": "cycle3",
    "name": "Spécificités du cycle 3",
    "shortName": "Cycle 3",
    "category": "forme",
    "summary": "Nombres décimaux, algèbre, proportionnalité, probabilités, pensée informatique ; résolution de problèmes centrale, pas de calculatrice personnelle au cours moyen.",
    "pitfalls": "Le cycle 3 va du CM1 à la sixième : il fait le pont école-collège.",
        "cours": "Le pont école-collège. Le cycle 3 va du CM1 à la sixième : il relie l'école élémentaire au collège et prépare le cycle 4. Cette continuité est sa première spécificité, car les mêmes domaines se poursuivent du cours moyen à l'entrée au collège, avec des contenus qui s'approfondissent d'année en année.\n\nLes nouveautés. Plusieurs domaines propres au cycle 3 apparaissent. Les nombres décimaux sont introduits dès le CM1, à partir des fractions décimales, et utilisés largement, dans les grandeurs et mesures et les problèmes. S'y ajoutent l'initiation à l'algèbre, transition qui demande du temps et une approche adaptée, la proportionnalité, les probabilités dans l'organisation et la gestion de données, et l'initiation à la pensée informatique, attitude et compétences dépassant les seuls nombres.\n\nProblèmes et automatismes. La résolution de problèmes y occupe une place centrale, dans tous les domaines : chercher, modéliser, raisonner font partie de l'activité mathématique attendue, et les problèmes donnent leur sens aux notions nouvelles comme les décimaux. Les automatismes restent une priorité : au cours moyen, pas de calculatrice personnelle, même si des calculatrices peuvent être distribuées ponctuellement pour certains problèmes ou certains élèves.\n\nÀ retenir. Cycle 3 : pont du CM1 à la sixième ; décimaux, algèbre, proportionnalité, probabilités, pensée informatique ; problèmes au centre ; pas de calculatrice personnelle au cours moyen.",
"items": [
      {
        "title": "CM1 à la sixième",
        "desc": "Le cycle 3 relie école et collège",
        "words": "pont",
        "example": "Préparer le cycle 4."
      },
      {
        "title": "Décimaux et algèbre",
        "desc": "Nombres décimaux dès le CM1, initiation à l'algèbre",
        "words": "décimaux",
        "example": "Nouveautés du cycle 3."
      },
      {
        "title": "Proportionnalité, probabilités",
        "desc": "Domaines propres au cycle 3",
        "words": "proportionnalité",
        "example": "Et pensée informatique."
      },
      {
        "title": "Problèmes au centre",
        "desc": "Résolution de problèmes dans tous les domaines",
        "words": "centrale",
        "example": "Chercher, modéliser, raisonner..."
      },
      {
        "title": "Pas de calculatrice",
        "desc": "Pas de calculatrice personnelle au cours moyen",
        "words": "calculatrice",
        "example": "Automatismes d'abord."
      }
    ]
  },
  {
    "id": "domaines",
    "name": "Les domaines des programmes",
    "shortName": "Domaines",
    "category": "forme",
    "summary": "Nombres, calcul et résolution de problèmes ; grandeurs et mesures ; espace et géométrie ; organisation et gestion de données.",
    "pitfalls": "Au cycle 1, les domaines ont d'autres noms : découvrir les nombres, explorer les solides...",
        "cours": "Quatre domaines aux cycles 2 et 3. Aux cycles 2 et 3, les programmes s'organisent en grands domaines. Le premier, nombres, calcul et résolution de problèmes, est prioritaire : nombres entiers, fractions dès le CE1, quatre opérations, calcul mental, résolution de problèmes, plus au cycle 3 les décimaux et l'algèbre.\n\nMesures, géométrie, données. Le deuxième, grandeurs et mesures, couvre longueurs, masses, contenances, monnaie, temps et durées : comparer, mesurer, convertir. Le troisième, espace et géométrie, comprend solides, géométrie plane et repérage dans l'espace, prolongé au cycle 3 par le déplacement dans l'espace. Le quatrième, organisation et gestion de données, apprend à lire et construire tableaux et graphiques ; au cycle 3, il s'étend aux probabilités, et le cycle 3 ajoute proportionnalité et initiation à la pensée informatique.\n\nLe cas du cycle 1. Au cycle 1, les domaines portent d'autres noms, du point de vue de l'enfant : découvrir les nombres, utiliser les nombres pour résoudre des problèmes, explorer les solides et les formes planes, explorer des grandeurs, se familiariser avec des motifs organisés. Mêmes familles, nombres, formes, grandeurs, adaptées à la maternelle, sans domaine de données constitué.\n\nÀ retenir. Cycles 2 et 3 : nombres, calcul et résolution de problèmes, prioritaire ; grandeurs et mesures ; espace et géométrie ; organisation et gestion de données. Cycle 1 : découverte et exploration.",
"items": [
      {
        "title": "Nombres et calcul",
        "desc": "Avec la résolution de problèmes",
        "words": "nombres",
        "example": "Le domaine prioritaire."
      },
      {
        "title": "Grandeurs et mesures",
        "desc": "Longueurs, masses, contenances, monnaie, temps",
        "words": "mesures",
        "example": "Comparer, mesurer, convertir."
      },
      {
        "title": "Espace et géométrie",
        "desc": "Solides, géométrie plane, repérage",
        "words": "géométrie",
        "example": "Se repérer, construire."
      },
      {
        "title": "Données",
        "desc": "Organisation et gestion de données, probabilités au cycle 3",
        "words": "données",
        "example": "Tableaux, graphiques."
      }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    "word": "objectif bien formulé",
    "caseA": "Verbe d'action à l'infinitif + complément",
    "caseB": "« L'élève découvre... » n'est pas un objectif"
  },
  {
    "word": "observable",
    "caseA": "Comportement visible et mesurable",
    "caseB": "« Être sensibilisé » ne se mesure pas"
  },
  {
    "word": "cycle 1 par âge",
    "caseA": "Avant 4 ans, à partir de 4 ans, à partir de 5 ans",
    "caseB": "Pas un découpage par classe comme les autres cycles"
  },
  {
    "word": "fractions / décimaux",
    "caseA": "Fractions dès le CE1, cycle 2",
    "caseB": "Nombres décimaux au CM1, cycle 3"
  },
  {
    "word": "deux tiers du temps",
    "caseA": "Cycle 2 : nombres, calcul, problèmes",
    "caseB": "Au minimum, chaque année"
  },
  {
    "word": "cycle 3",
    "caseA": "CM1, CM2, sixième",
    "caseB": "Pas seulement l'école primaire"
  },
  {
    "word": "calculatrice",
    "caseA": "Pas de calculatrice personnelle au cours moyen",
    "caseB": "Automatismes et calcul mental d'abord"
  },
  {
    "word": "programmes par cœur",
    "caseA": "Retrouver un objectif dans un extrait fourni",
    "caseB": "Inutile d'apprendre les programmes par cœur"
  }
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Reconnaître un objectif",
    "subtitle": "Verbe d'action, observable, positif, univoque",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Les critères d'un objectif",
        "body": "• L'essentiel : un objectif dit ce que l'élève saura faire, de façon vérifiable.\n• 1. Un VERBE D'ACTION À L'INFINITIF.\n• Ex. : décrire, expliquer, appliquer, choisir, analyser, justifier...\n• 2. Un COMPLÉMENT, qui précise l'apprentissage attendu.\n• Ex. : « comparer » seul ne suffit pas ; « comparer des fractions simples », oui.\n• 3. Un COMPORTEMENT OBSERVABLE ET MESURABLE : on peut voir si l'élève y parvient.\n• 4. Une formulation POSITIVE, sans négation.\n• Ex. : « respecter les règles », plutôt que « ne pas enfreindre les règles ».\n• Et UNIVOQUE : une seule interprétation possible.\n• À retenir : infinitif + complément + observable et mesurable + positif et univoque.",
        "tip": "Infinitif, complément, observable."
      },
      {
        "type": "qcm",
        "natureId": "objectifs",
        "prompt": "Laquelle est un objectif bien formulé ?",
        "options": [
          "L'élève découvre les fractions",
          "Comparer et ranger des fractions simples",
          "On apprend les fractions"
        ],
        "answer": 1,
        "hint": "Verbe à l'infinitif.",
        "explanationRight": "Exact ! Verbe d'action à l'infinitif et complément précis.",
        "explanationWrong": "« L'élève découvre » et « On apprend » ne sont pas des objectifs bien formulés.",
        "testTip": "Infinitif + complément."
      },
      {
        "type": "duel",
        "natureId": "objectifs",
        "word": "objectif",
        "sentenceA": "Résoudre des problèmes à une ou deux étapes.",
        "sentenceB": "L'élève est sensibilisé aux critères de divisibilité.",
        "prompt": "Dans quelle phrase y a-t-il un objectif observable ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Sensibilisé ne se mesure pas.",
        "explanationRight": "Exact ! Résoudre est observable et mesurable. Être sensibilisé ne se mesure pas.",
        "explanationWrong": "Phrase B : sensibilisé, non mesurable. L'objectif est en phrase A.",
        "testTip": "Observable et mesurable."
      },
      {
        "type": "clickword",
        "natureId": "objectifs",
        "prompt": "Clique sur le verbe d'action à l'infinitif :",
        "tokens": [
          "découvre",
          "justifier",
          "sensibilisé",
          "important"
        ],
        "correctIndex": 1,
        "hint": "Forme en -er, -ir...",
        "explanationRight": "Bien vu ! Justifier est un verbe d'action à l'infinitif.",
        "explanationWrong": "Découvre est conjugué ; justifier est à l'infinitif.",
        "testTip": "Infinitif : justifier."
      },
      {
        "type": "qcm",
        "natureId": "objectifs",
        "prompt": "« Ne pas enfreindre les règles » est un mauvais objectif car il est...",
        "options": [
          "Trop court",
          "Formulé en négation",
          "Sans verbe"
        ],
        "answer": 1,
        "hint": "Formulation positive attendue.",
        "explanationRight": "Exact ! On préfère « Respecter les règles », en positif.",
        "explanationWrong": "Le problème est la négation : formuler en positif.",
        "testTip": "Positif, pas de négation."
      },
      {
        "type": "axes",
        "natureId": "objectifs",
        "sentence": "Trois formulations.",
        "prompt": "Objectif bien formulé ?",
        "axes": [
          {
            "label": "Calculer des périmètres de figures simples",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "Il est important de se repérer dans l'espace",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          },
          {
            "label": "Lire l'heure et résoudre des problèmes de durée",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          }
        ],
        "hint": "Infinitif et complément.",
        "explanationRight": "Parfait ! Calculer et lire : infinitifs. « Il est important » n'est pas un objectif.",
        "explanationWrong": "Un objectif commence par un verbe d'action à l'infinitif.",
        "testTip": "Infinitif d'abord."
      },
      {
        "type": "qcm",
        "natureId": "objectifs",
        "prompt": "Un objectif univoque, c'est un objectif qui...",
        "options": [
          "Permet une seule interprétation",
          "Concerne un seul élève",
          "Dure une seule séance"
        ],
        "answer": 0,
        "hint": "Une seule lecture possible.",
        "explanationRight": "Exact ! Une seule interprétation possible.",
        "explanationWrong": "Univoque : une seule interprétation.",
        "testTip": "Univoque : un seul sens."
      },
      {
        "type": "ardoise",
        "natureId": "objectifs",
        "title": "Exercice sur ardoise — Critères d'un objectif",
        "prompt": "De mémoire, écris les critères d'un objectif bien formulé, en quatre points numérotés :\n1. La forme du verbe.\n2. Le rôle du complément.\n3. Le type de comportement décrit.\n4. La formulation, en deux qualités.",
        "checklist": [
          "1. Un verbe d'action à l'infinitif",
          "2. Un complément qui précise l'apprentissage attendu",
          "3. Un comportement observable et mesurable",
          "4. Une formulation positive (sans négation) et univoque (une seule interprétation)"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Infinitif, complément, observable, positif et univoque."
      }
    ]
  },
  {
    "id": 2,
    "title": "Apparier objectif et activité",
    "subtitle": "Retrouver l'objectif dans un extrait de programme",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Apparier : retrouver l'objectif d'une activité",
        "body": "• L'essentiel : on n'apprend pas les programmes par cœur, on y RETROUVE l'objectif d'une activité.\n• La méthode, en trois temps :\n• 1. Lire l'activité : quelle notion ? quelle tâche est demandée ?\n• 2. Vérifier le NIVEAU DE CLASSE.\n• Le même exercice ne vise pas le même objectif selon la classe.\n• 3. Chercher, dans l'extrait de programme fourni, l'objectif qui correspond.\n• Attention : une activité peut viser PLUSIEURS objectifs.\n• À retenir : activité → niveau de classe → objectif dans l'extrait.",
        "tip": "Lire l'activité, vérifier le niveau, retrouver l'objectif."
      },
      {
        "type": "qcm",
        "natureId": "apparier",
        "prompt": "Activité : partager une bande de papier en 4 parts égales et nommer chaque part. Objectif ?",
        "options": [
          "Comprendre la notion de quart, fraction simple",
          "Convertir des mesures de masse",
          "Tracer un cercle au compas"
        ],
        "answer": 0,
        "hint": "Parts égales : fractions.",
        "explanationRight": "Exact ! Partager en parts égales, c'est la fraction simple, ici le quart.",
        "explanationWrong": "Parts égales : fractions simples.",
        "testTip": "Parts égales : fractions."
      },
      {
        "type": "qcm",
        "natureId": "apparier",
        "prompt": "Activité : ranger des nombres de 0 à 1 000 du plus petit au plus grand. Objectif ?",
        "options": [
          "Comparer et ranger des nombres entiers",
          "Utiliser la proportionnalité",
          "Reconnaître des solides"
        ],
        "answer": 0,
        "hint": "Comparer, ranger.",
        "explanationRight": "Exact ! Comparer et ranger des nombres entiers.",
        "explanationWrong": "Ranger des entiers : comparer et ranger les nombres entiers.",
        "testTip": "Ranger : comparer."
      },
      {
        "type": "duel",
        "natureId": "apparier",
        "word": "objectif",
        "sentenceA": "Mesurer le tour du bureau avec une ficelle, puis en centimètres.",
        "sentenceB": "Réciter la table de multiplication de 7.",
        "prompt": "Dans quelle phrase l'activité vise-t-elle les grandeurs et mesures ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Mesurer une longueur.",
        "explanationRight": "Exact ! Mesurer une longueur relève des grandeurs et mesures.",
        "explanationWrong": "Phrase B : calcul. Les mesures sont en phrase A.",
        "testTip": "Mesurer : grandeurs."
      },
      {
        "type": "axes",
        "natureId": "apparier",
        "sentence": "Trois activités.",
        "prompt": "Quel domaine ?",
        "axes": [
          {
            "label": "Lire un graphique des températures",
            "options": [
              "Données",
              "Géométrie"
            ],
            "answer": 0
          },
          {
            "label": "Reproduire une figure sur quadrillage",
            "options": [
              "Données",
              "Géométrie"
            ],
            "answer": 1
          },
          {
            "label": "Payer avec des pièces et des billets",
            "options": [
              "Mesures",
              "Géométrie"
            ],
            "answer": 0
          }
        ],
        "hint": "Graphique, figure, monnaie.",
        "explanationRight": "Parfait ! Graphique : données. Figure : géométrie. Monnaie : grandeurs et mesures.",
        "explanationWrong": "Données, géométrie, mesures : trois domaines distincts.",
        "testTip": "Chaque activité, son domaine."
      },
      {
        "type": "qcm",
        "natureId": "apparier",
        "prompt": "Pourquoi vérifier le niveau de classe avant d'apparier ?",
        "options": [
          "Le même exercice ne vise pas le même objectif selon la classe",
          "Pour remplir la fiche",
          "Ce n'est pas nécessaire"
        ],
        "answer": 0,
        "hint": "Attention au niveau de classe.",
        "explanationRight": "Exact ! Fractions au CE1, décimaux au CM1 : le niveau change l'objectif.",
        "explanationWrong": "Le cours insiste : attention au niveau de classe.",
        "testTip": "Le niveau compte."
      },
      {
        "type": "clickword",
        "natureId": "apparier",
        "prompt": "Clique sur l'objectif qui correspond à « se déplacer sur un quadrillage » :",
        "tokens": [
          "Se repérer et se déplacer sur un quadrillage",
          "Calculer des aires",
          "Connaître les tables",
          "Lire un graphique"
        ],
        "correctIndex": 0,
        "hint": "Espace et géométrie.",
        "explanationRight": "Bien vu ! Se repérer et se déplacer sur un quadrillage.",
        "explanationWrong": "Quadrillage : repérage dans l'espace.",
        "testTip": "Quadrillage : se repérer."
      },
      {
        "type": "ardoise",
        "natureId": "apparier",
        "title": "Exercice sur ardoise — Méthode d'appariement",
        "prompt": "De mémoire, écris la méthode d'appariement, en quatre points numérotés, dans l'ordre où on l'applique :\n1. Ce qu'on lit d'abord dans l'activité.\n2. Où l'on cherche ensuite.\n3. Ce qu'on vérifie avant de conclure.\n4. Le piège à garder en tête sur le nombre d'objectifs.",
        "checklist": [
          "1. Lire l'activité : la notion en jeu et la tâche demandée",
          "2. Chercher l'objectif correspondant dans l'extrait de programme fourni (pas apprendre les programmes par cœur)",
          "3. Vérifier que l'objectif correspond au niveau de classe",
          "4. Une activité peut viser plusieurs objectifs"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Activité, extrait, niveau, plusieurs objectifs possibles."
      }
    ]
  },
  {
    "id": 3,
    "title": "Le cycle 1",
    "subtitle": "Premiers outils, découpage par âge, manipulation",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Spécificités du cycle 1",
        "body": "• L'essentiel : en maternelle, on acquiert les PREMIERS OUTILS mathématiques, au quotidien.\n• Fréquentation QUOTIDIENNE des mathématiques.\n• La grande spécificité : un DÉCOUPAGE PAR ÂGE, et non par classe.\n• Avant 4 ans, à partir de 4 ans, à partir de 5 ans.\n• Le contenu est organisé en CINQ THÉMATIQUES :\n• 1. Découvrir les nombres.\n• 2. Utiliser les nombres pour résoudre des problèmes.\n• 3. Explorer les solides et les formes planes.\n• 4. Explorer des grandeurs.\n• 5. Se familiariser avec les motifs organisés.\n• L'apprentissage passe par la MANIPULATION...\n• ...et par la verbalisation des procédures.\n• À retenir : par âge, cinq thématiques, manipuler et verbaliser, chaque jour.",
        "tip": "Par âge, cinq thématiques, manipuler et verbaliser."
      },
      {
        "type": "qcm",
        "natureId": "cycle1",
        "prompt": "La grande spécificité du programme de cycle 1, c'est son découpage...",
        "options": [
          "Par classe",
          "Par âge",
          "Par période"
        ],
        "answer": 1,
        "hint": "Avant 4 ans, à partir de 4 ans...",
        "explanationRight": "Exact ! Un découpage par âge : avant 4 ans, à partir de 4 ans, à partir de 5 ans.",
        "explanationWrong": "Le cycle 1 est découpé par âge, pas par classe.",
        "testTip": "Cycle 1 : par âge."
      },
      {
        "type": "qcm",
        "natureId": "cycle1",
        "prompt": "Combien de thématiques dans le programme de cycle 1 ?",
        "options": [
          "Trois",
          "Quatre",
          "Cinq"
        ],
        "answer": 2,
        "hint": "Nombres, problèmes, formes, grandeurs, motifs.",
        "explanationRight": "Exact ! Cinq thématiques.",
        "explanationWrong": "Cinq : nombres, problèmes, solides et formes, grandeurs, motifs organisés.",
        "testTip": "Cycle 1 : cinq thématiques."
      },
      {
        "type": "duel",
        "natureId": "cycle1",
        "word": "motifs",
        "sentenceA": "Continuer une suite : rond, carré, rond, carré...",
        "sentenceB": "Poser une multiplication à deux chiffres.",
        "prompt": "Dans quelle phrase travaille-t-on les motifs organisés, au cycle 1 ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Suites organisées.",
        "explanationRight": "Exact ! Continuer une suite organisée, thématique du cycle 1.",
        "explanationWrong": "Phrase B : calcul du cycle 2. Les motifs sont en phrase A.",
        "testTip": "Motifs organisés : cycle 1."
      },
      {
        "type": "clickword",
        "natureId": "cycle1",
        "prompt": "Clique sur une thématique du cycle 1 :",
        "tokens": [
          "Découvrir les nombres",
          "La proportionnalité",
          "Les probabilités",
          "L'algèbre"
        ],
        "correctIndex": 0,
        "hint": "Premiers outils mathématiques.",
        "explanationRight": "Bien vu ! Découvrir les nombres, thématique du cycle 1.",
        "explanationWrong": "Proportionnalité, probabilités, algèbre : cycle 3.",
        "testTip": "Découvrir les nombres."
      },
      {
        "type": "axes",
        "natureId": "cycle1",
        "sentence": "Trois affirmations sur le cycle 1.",
        "prompt": "Vrai ou faux ?",
        "axes": [
          {
            "label": "Les maths sont fréquentées chaque jour",
            "options": [
              "Vrai",
              "Faux"
            ],
            "answer": 0
          },
          {
            "label": "On y apprend les nombres décimaux",
            "options": [
              "Vrai",
              "Faux"
            ],
            "answer": 1
          },
          {
            "label": "Les élèves verbalisent leurs procédures",
            "options": [
              "Vrai",
              "Faux"
            ],
            "answer": 0
          }
        ],
        "hint": "Quotidien, manipulation, verbalisation.",
        "explanationRight": "Parfait ! Quotidien et verbalisation : vrai. Décimaux : cycle 3.",
        "explanationWrong": "Cycle 1 : premiers outils, pas de décimaux.",
        "testTip": "Cycle 1 : premiers outils."
      },
      {
        "type": "qcm",
        "natureId": "cycle1",
        "prompt": "Au cycle 1, découvrir les nombres couvre la fonction cardinale et...",
        "options": [
          "La fonction ordinale : rang et position",
          "La fonction algébrique",
          "Les pourcentages"
        ],
        "answer": 0,
        "hint": "Quantité et rang.",
        "explanationRight": "Exact ! Quantité (cardinale) et rang ou position (ordinale).",
        "explanationWrong": "Deux sous-parties : cardinale et ordinale.",
        "testTip": "Cardinal et ordinal."
      },
      {
        "type": "ardoise",
        "natureId": "cycle1",
        "title": "Exercice sur ardoise — Cycle 1",
        "prompt": "De mémoire, écris le cycle 1 en trois points numérotés :\n1. Son découpage, avec les trois repères d'âge.\n2. Ses cinq thématiques, toutes les cinq.\n3. Comment les élèves y apprennent, et à quelle fréquence.",
        "checklist": [
          "1. Découpage par âge : avant 4 ans, à partir de 4 ans, à partir de 5 ans",
          "2. Cinq thématiques : découvrir les nombres ; utiliser les nombres pour résoudre des problèmes ; explorer les solides et les formes planes ; explorer des grandeurs ; se familiariser avec les motifs organisés",
          "3. Manipulation et verbalisation des procédures, fréquentation quotidienne des mathématiques"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Par âge, cinq thématiques, manipuler et verbaliser."
      }
    ]
  },
  {
    "id": 4,
    "title": "Le cycle 2",
    "subtitle": "Fondamentaux, concret vers abstrait, deux tiers du temps",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Spécificités du cycle 2",
        "body": "• L'essentiel : au cycle 2, on établit les savoirs FONDAMENTAUX, du concret vers l'abstrait.\n• Enseignement explicite, structuré et progressif.\n• La progression, du CONCRET à l'ABSTRAIT :\n• 1. Manipuler des objets.\n• 2. Représenter par des schémas.\n• 3. Passer au langage mathématique.\n• PRIORITÉ : numération, calcul, résolution de problèmes arithmétiques.\n• DEUX TIERS du temps au minimum pour « Nombres, calcul et résolution de problèmes ».\n• FRACTIONS dès le CE1.\n• Nombres décimaux : au cycle 3, pas au cycle 2.\n• Automatismes et fluence en calcul mental.\n• À retenir : concret → schémas → langage mathématique ; priorité aux nombres, deux tiers du temps.",
        "tip": "Concret, schémas, symboles. Deux tiers du temps."
      },
      {
        "type": "qcm",
        "natureId": "cycle2",
        "prompt": "Au cycle 2, quelle part du temps au minimum pour nombres, calcul et problèmes ?",
        "options": [
          "Un tiers",
          "La moitié",
          "Deux tiers"
        ],
        "answer": 2,
        "hint": "La priorité du cycle 2.",
        "explanationRight": "Exact ! Deux tiers du temps au minimum, chaque année.",
        "explanationWrong": "Le programme impose deux tiers au minimum.",
        "testTip": "Cycle 2 : deux tiers."
      },
      {
        "type": "qcm",
        "natureId": "cycle2",
        "prompt": "Les fractions sont introduites...",
        "options": [
          "Au CP",
          "Au CE1",
          "Au CM1"
        ],
        "answer": 1,
        "hint": "Avant les décimaux.",
        "explanationRight": "Exact ! Fractions dès le CE1, au cycle 2.",
        "explanationWrong": "CE1 pour les fractions ; CM1 pour les décimaux.",
        "testTip": "Fractions : CE1."
      },
      {
        "type": "duel",
        "natureId": "cycle2",
        "word": "concret",
        "sentenceA": "Les élèves manipulent des cubes, puis dessinent des schémas, puis écrivent l'opération.",
        "sentenceB": "Les élèves copient directement la règle abstraite au tableau.",
        "prompt": "Dans quelle phrase suit-on la progression du cycle 2 ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Manipuler, représenter, symboliser.",
        "explanationRight": "Exact ! Concret, représentation imagée, puis langage mathématique.",
        "explanationWrong": "Phrase B saute les étapes. La progression est en phrase A.",
        "testTip": "Concret vers abstrait."
      },
      {
        "type": "clickword",
        "natureId": "cycle2",
        "prompt": "Clique sur ce qui n'est pas au programme du cycle 2 :",
        "tokens": [
          "Les fractions",
          "Les nombres décimaux",
          "La monnaie",
          "Les solides"
        ],
        "correctIndex": 1,
        "hint": "Décimaux : plus tard.",
        "explanationRight": "Bien vu ! Les nombres décimaux arrivent au CM1, cycle 3.",
        "explanationWrong": "Fractions, monnaie, solides sont au cycle 2 ; décimaux au cycle 3.",
        "testTip": "Décimaux : cycle 3."
      },
      {
        "type": "axes",
        "natureId": "cycle2",
        "sentence": "Trois affirmations sur le cycle 2.",
        "prompt": "Vrai ou faux ?",
        "axes": [
          {
            "label": "Priorité à la numération et au calcul",
            "options": [
              "Vrai",
              "Faux"
            ],
            "answer": 0
          },
          {
            "label": "La manipulation suffit à prouver la compréhension",
            "options": [
              "Vrai",
              "Faux"
            ],
            "answer": 1
          },
          {
            "label": "On verbalise les procédures engagées",
            "options": [
              "Vrai",
              "Faux"
            ],
            "answer": 0
          }
        ],
        "hint": "Manipuler ne suffit pas, il faut verbaliser.",
        "explanationRight": "Parfait ! Priorité nombres et verbalisation : vrai. Manipuler seul ne prouve pas la compréhension.",
        "explanationWrong": "Le programme met en garde : manipuler ne suffit pas.",
        "testTip": "Manipuler et verbaliser."
      },
      {
        "type": "qcm",
        "natureId": "cycle2",
        "prompt": "La fluence en calcul mental, c'est...",
        "options": [
          "Le nombre de résultats restitués en une minute",
          "La vitesse d'écriture",
          "Le nombre d'exercices par jour"
        ],
        "answer": 0,
        "hint": "Indicateur de maîtrise.",
        "explanationRight": "Exact ! Nombre de résultats restitués en une minute, indicateur de maîtrise des automatismes.",
        "explanationWrong": "Fluence : résultats en une minute.",
        "testTip": "Fluence : par minute."
      },
      {
        "type": "ardoise",
        "natureId": "cycle2",
        "title": "Exercice sur ardoise — Cycle 2",
        "prompt": "De mémoire, écris le cycle 2 en trois points numérotés :\n1. La progression du concret à l'abstrait, en trois temps.\n2. La priorité, avec la part du temps qui lui est consacrée.\n3. Deux repères : l'arrivée des fractions, et le travail du calcul mental.",
        "checklist": [
          "1. Du concret à l'abstrait : manipuler des objets, représenter par des schémas, puis langage mathématique",
          "2. Priorité à la numération, au calcul et à la résolution de problèmes arithmétiques : deux tiers du temps au minimum pour « Nombres, calcul et résolution de problèmes »",
          "3. Fractions dès le CE1 (décimaux au cycle 3) ; automatismes et fluence en calcul mental"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Concret, schémas, symboles ; deux tiers du temps."
      }
    ]
  },
  {
    "id": 5,
    "title": "Le cycle 3 et bilan",
    "subtitle": "Décimaux, algèbre, proportionnalité, probabilités",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Spécificités du cycle 3",
        "body": "• L'essentiel : le cycle 3 fait le pont entre l'école et le collège, avec de vraies nouveautés.\n• Il va du CM1 à la SIXIÈME.\n• Il prépare le cycle 4.\n• Les nouveautés, une par ligne :\n• NOMBRES DÉCIMAUX, dès le CM1.\n• Initiation à l'ALGÈBRE.\n• Initiation à la pensée informatique.\n• PROPORTIONNALITÉ.\n• PROBABILITÉS.\n• Résolution de problèmes CENTRALE, dans tous les domaines.\n• Pas de calculatrice personnelle au cours moyen : les automatismes d'abord.\n• À retenir : CM1 → sixième ; décimaux, algèbre, proportionnalité, probabilités ; problèmes au centre.",
        "tip": "CM1 à la sixième, décimaux, algèbre, probabilités."
      },
      {
        "type": "qcm",
        "natureId": "cycle3",
        "prompt": "Le cycle 3 comprend...",
        "options": [
          "CP, CE1, CE2",
          "CM1, CM2, sixième",
          "Sixième, cinquième, quatrième"
        ],
        "answer": 1,
        "hint": "Pont école-collège.",
        "explanationRight": "Exact ! CM1, CM2 et sixième.",
        "explanationWrong": "Cycle 2 : CP à CE2. Cycle 3 : CM1 à sixième.",
        "testTip": "Cycle 3 : CM1 à sixième."
      },
      {
        "type": "qcm",
        "natureId": "cycle3",
        "prompt": "Les nombres décimaux sont introduits...",
        "options": [
          "Au CE2",
          "Au CM1",
          "En sixième seulement"
        ],
        "answer": 1,
        "hint": "Après les fractions du CE1.",
        "explanationRight": "Exact ! Décimaux dès le CM1, en lien avec les fractions.",
        "explanationWrong": "Fractions CE1, décimaux CM1.",
        "testTip": "Décimaux : CM1."
      },
      {
        "type": "duel",
        "natureId": "cycle3",
        "word": "probabilités",
        "sentenceA": "Tirer une bille d'un sac et dire si c'est probable ou non.",
        "sentenceB": "Continuer une suite de motifs en maternelle.",
        "prompt": "Dans quelle phrase travaille-t-on un domaine propre au cycle 3 ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Probabilités.",
        "explanationRight": "Exact ! Les probabilités sont un domaine du cycle 3.",
        "explanationWrong": "Phrase B : motifs du cycle 1. Les probabilités sont en phrase A.",
        "testTip": "Probabilités : cycle 3."
      },
      {
        "type": "clickword",
        "natureId": "cycle3",
        "prompt": "Clique sur une nouveauté du cycle 3 :",
        "tokens": [
          "La proportionnalité",
          "Découvrir les nombres",
          "Les motifs organisés",
          "La monnaie"
        ],
        "correctIndex": 0,
        "hint": "Échelles, pourcentages...",
        "explanationRight": "Bien vu ! La proportionnalité est propre au cycle 3.",
        "explanationWrong": "Nombres et motifs : cycle 1. Monnaie : cycle 2.",
        "testTip": "Proportionnalité : cycle 3."
      },
      {
        "type": "axes",
        "natureId": "domaines",
        "sentence": "Rappel des trois cycles.",
        "prompt": "Quel cycle ?",
        "axes": [
          {
            "label": "Découpage par âge",
            "options": [
              "Cycle 1",
              "Cycle 3"
            ],
            "answer": 0
          },
          {
            "label": "Deux tiers du temps pour les nombres",
            "options": [
              "Cycle 2",
              "Cycle 1"
            ],
            "answer": 0
          },
          {
            "label": "Algèbre et probabilités",
            "options": [
              "Cycle 2",
              "Cycle 3"
            ],
            "answer": 1
          }
        ],
        "hint": "Âge, deux tiers, algèbre.",
        "explanationRight": "Parfait ! Âge : cycle 1. Deux tiers : cycle 2. Algèbre : cycle 3.",
        "explanationWrong": "Chaque cycle a sa signature.",
        "testTip": "Trois cycles, trois signatures."
      },
      {
        "type": "qcm",
        "natureId": "cycle3",
        "prompt": "Au cours moyen, la calculatrice personnelle est...",
        "options": [
          "Obligatoire",
          "Non utilisée au quotidien",
          "Réservée aux contrôles"
        ],
        "answer": 1,
        "hint": "Automatismes d'abord.",
        "explanationRight": "Exact ! Pas de calculatrice personnelle au cours moyen, pour construire les automatismes.",
        "explanationWrong": "Le programme écarte la calculatrice personnelle au cours moyen.",
        "testTip": "Pas de calculatrice au CM."
      },
      {
        "type": "ardoise",
        "natureId": "cycle3",
        "title": "Exercice sur ardoise — Les trois cycles",
        "prompt": "De mémoire, écris en trois points numérotés, deux repères précis par cycle, pas plus :\n1. Cycle 1 : son découpage, et le nombre de ses thématiques.\n2. Cycle 2 : sa progression, et sa priorité chiffrée.\n3. Cycle 3 : ses bornes (de quelle classe à quelle classe), et deux de ses nouveautés au choix.",
        "checklist": [
          "1. Cycle 1 : découpage par âge (avant 4 ans, à partir de 4 ans, à partir de 5 ans) ; cinq thématiques",
          "2. Cycle 2 : du concret à l'abstrait (manipuler, représenter, langage mathématique) ; priorité numération, calcul, problèmes, deux tiers du temps au minimum",
          "3. Cycle 3 : du CM1 à la sixième ; deux nouveautés parmi décimaux dès le CM1, algèbre, pensée informatique, proportionnalité, probabilités"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Deux repères par cycle suffisent ici."
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "objectifs",
    "sentence": "Comparer et ranger des fractions simples.",
    "target": "Comparer",
    "prompt": "Cette formulation est un objectif car elle commence par...",
    "options": [
      "Un verbe d'action à l'infinitif",
      "Un nom commun",
      "Un adjectif",
      "Une négation"
    ],
    "answer": 0,
    "hint": "Infinitif + complément.",
    "expRight": "Un verbe d'action à l'infinitif.",
    "expWrong": "Critère des objectifs.",
    "testTip": "Infinitif."
  },
  {
    "natureId": "objectifs",
    "sentence": "« L'élève découvre les nombres décimaux. »",
    "target": "découvre",
    "prompt": "Cette formulation n'est pas un objectif car...",
    "options": [
      "Elle est trop courte",
      "Elle ne décrit pas un comportement observable",
      "Elle parle des décimaux",
      "Elle est au présent seulement"
    ],
    "answer": 1,
    "hint": "Découvrir ne se mesure pas.",
    "expRight": "Pas de comportement observable et mesurable.",
    "expWrong": "Objectif : observable.",
    "testTip": "Observable."
  },
  {
    "natureId": "objectifs",
    "sentence": "Un comportement observable et mesurable.",
    "target": "observable",
    "prompt": "Un objectif doit décrire...",
    "options": [
      "Une intention vague",
      "Un comportement observable et mesurable",
      "Une activité de l'enseignant",
      "Un chapitre du manuel"
    ],
    "answer": 1,
    "hint": "On doit pouvoir vérifier.",
    "expRight": "Un comportement observable et mesurable.",
    "expWrong": "Critère central des objectifs.",
    "testTip": "Observable, mesurable."
  },
  {
    "natureId": "apparier",
    "sentence": "Partager une pizza en 2 parts égales.",
    "target": "pizza",
    "prompt": "Objectif correspondant ?",
    "options": [
      "Comprendre la notion de moitié",
      "Calculer un périmètre",
      "Lire un graphique",
      "Tracer un angle droit"
    ],
    "answer": 0,
    "hint": "Parts égales.",
    "expRight": "Comprendre la notion de moitié.",
    "expWrong": "Partage en parts égales : fractions simples.",
    "testTip": "Moitié."
  },
  {
    "natureId": "apparier",
    "sentence": "Ranger des nombres décimaux du plus petit au plus grand.",
    "target": "décimaux",
    "prompt": "À quel cycle cette activité appartient-elle ?",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Aucun"
    ],
    "answer": 2,
    "hint": "Décimaux dès le CM1.",
    "expRight": "Cycle 3.",
    "expWrong": "Décimaux : CM1, cycle 3.",
    "testTip": "Décimaux : cycle 3."
  },
  {
    "natureId": "apparier",
    "sentence": "Payer un achat avec des pièces et des billets.",
    "target": "pièces",
    "prompt": "Domaine visé ?",
    "options": [
      "Grandeurs et mesures",
      "Espace et géométrie",
      "Probabilités",
      "Algèbre"
    ],
    "answer": 0,
    "hint": "La monnaie.",
    "expRight": "Grandeurs et mesures.",
    "expWrong": "Monnaie : grandeurs et mesures.",
    "testTip": "Monnaie : mesures."
  },
  {
    "natureId": "cycle1",
    "sentence": "Le découpage par âge.",
    "target": "par âge",
    "prompt": "C'est la spécificité de quel cycle ?",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Cycle 4"
    ],
    "answer": 0,
    "hint": "Avant 4 ans, à partir de 4 ans...",
    "expRight": "Cycle 1.",
    "expWrong": "Découpage par âge : maternelle.",
    "testTip": "Par âge : cycle 1."
  },
  {
    "natureId": "cycle1",
    "sentence": "Les motifs organisés.",
    "target": "motifs organisés",
    "prompt": "Les motifs organisés sont une thématique du...",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Collège"
    ],
    "answer": 0,
    "hint": "Suites organisées en maternelle.",
    "expRight": "Cycle 1.",
    "expWrong": "Une des cinq thématiques du cycle 1.",
    "testTip": "Motifs : cycle 1."
  },
  {
    "natureId": "cycle1",
    "sentence": "Cinq thématiques au cycle 1.",
    "target": "Cinq",
    "prompt": "Combien de thématiques au cycle 1 ?",
    "options": [
      "Trois",
      "Quatre",
      "Cinq",
      "Six"
    ],
    "answer": 2,
    "hint": "Nombres, problèmes, formes, grandeurs, motifs.",
    "expRight": "Cinq.",
    "expWrong": "Cinq thématiques.",
    "testTip": "Cycle 1 : cinq."
  },
  {
    "natureId": "cycle2",
    "sentence": "Deux tiers du temps au minimum.",
    "target": "Deux tiers",
    "prompt": "Cette règle concerne quel cycle ?",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Aucun"
    ],
    "answer": 1,
    "hint": "Priorité nombres et calcul.",
    "expRight": "Cycle 2.",
    "expWrong": "Deux tiers pour nombres, calcul, problèmes.",
    "testTip": "Deux tiers : cycle 2."
  },
  {
    "natureId": "cycle2",
    "sentence": "Les fractions dès le CE1.",
    "target": "fractions",
    "prompt": "Les fractions sont introduites...",
    "options": [
      "En maternelle",
      "Au CE1",
      "Au CM2",
      "En sixième"
    ],
    "answer": 1,
    "hint": "Avant les décimaux.",
    "expRight": "Au CE1.",
    "expWrong": "Fractions CE1, décimaux CM1.",
    "testTip": "Fractions : CE1."
  },
  {
    "natureId": "cycle2",
    "sentence": "Du concret à l'abstrait.",
    "target": "concret",
    "prompt": "La progression du cycle 2 va...",
    "options": [
      "De l'abstrait au concret",
      "Du concret à l'abstrait, par la représentation",
      "Du calcul au jeu",
      "De l'écrit à l'oral"
    ],
    "answer": 1,
    "hint": "Manipuler, représenter, symboliser.",
    "expRight": "Du concret à l'abstrait.",
    "expWrong": "Manipulation, schémas, langage mathématique.",
    "testTip": "Concret vers abstrait."
  },
  {
    "natureId": "cycle3",
    "sentence": "CM1, CM2, sixième.",
    "target": "sixième",
    "prompt": "Ces trois années forment...",
    "options": [
      "Le cycle 2",
      "Le cycle 3",
      "Le cycle 4",
      "La maternelle"
    ],
    "answer": 1,
    "hint": "Pont école-collège.",
    "expRight": "Le cycle 3.",
    "expWrong": "CM1 à sixième.",
    "testTip": "Cycle 3."
  },
  {
    "natureId": "cycle3",
    "sentence": "Les probabilités.",
    "target": "probabilités",
    "prompt": "Les probabilités apparaissent au...",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Lycée"
    ],
    "answer": 2,
    "hint": "Données et probabilités.",
    "expRight": "Cycle 3.",
    "expWrong": "Probabilités : cycle 3.",
    "testTip": "Probabilités : cycle 3."
  },
  {
    "natureId": "cycle3",
    "sentence": "La proportionnalité.",
    "target": "proportionnalité",
    "prompt": "La proportionnalité est un domaine du...",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Aucun cycle"
    ],
    "answer": 2,
    "hint": "Échelles, pourcentages.",
    "expRight": "Cycle 3.",
    "expWrong": "Proportionnalité : cycle 3.",
    "testTip": "Proportionnalité : cycle 3."
  },
  {
    "natureId": "cycle3",
    "sentence": "Pas de calculatrice personnelle au cours moyen.",
    "target": "calculatrice",
    "prompt": "Au cours moyen, la calculatrice personnelle est...",
    "options": [
      "Obligatoire",
      "Non utilisée au quotidien",
      "Fournie par l'école",
      "Réservée aux devoirs"
    ],
    "answer": 1,
    "hint": "Automatismes d'abord.",
    "expRight": "Non utilisée au quotidien.",
    "expWrong": "Pour construire les automatismes.",
    "testTip": "Pas de calculatrice au CM."
  },
  {
    "natureId": "domaines",
    "sentence": "Organisation et gestion de données.",
    "target": "données",
    "prompt": "Lire un tableau de températures relève...",
    "options": [
      "Des données",
      "De la géométrie",
      "Des mesures de masse",
      "De l'algèbre"
    ],
    "answer": 0,
    "hint": "Tableaux, graphiques.",
    "expRight": "Des données.",
    "expWrong": "Organisation et gestion de données.",
    "testTip": "Données."
  },
  {
    "natureId": "domaines",
    "sentence": "Espace et géométrie.",
    "target": "géométrie",
    "prompt": "Se repérer sur un quadrillage relève...",
    "options": [
      "Des nombres",
      "De l'espace et géométrie",
      "Des probabilités",
      "De la monnaie"
    ],
    "answer": 1,
    "hint": "Repérage dans l'espace.",
    "expRight": "De l'espace et géométrie.",
    "expWrong": "Repérage : espace et géométrie.",
    "testTip": "Quadrillage : géométrie."
  },
  {
    "natureId": "objectifs",
    "sentence": "Formulation positive et univoque.",
    "target": "positive",
    "prompt": "Un objectif doit être formulé...",
    "options": [
      "En négation",
      "En positif, avec une seule interprétation",
      "Au futur",
      "Sans verbe"
    ],
    "answer": 1,
    "hint": "Respecter plutôt que ne pas enfreindre.",
    "expRight": "En positif et univoque.",
    "expWrong": "Critères des objectifs.",
    "testTip": "Positif, univoque."
  },
  {
    "natureId": "apparier",
    "sentence": "Retrouver un objectif dans un extrait de programme.",
    "target": "extrait",
    "prompt": "Pour l'évaluation, il faut surtout savoir...",
    "options": [
      "Réciter les programmes par cœur",
      "Retrouver un objectif dans un extrait fourni",
      "Inventer des objectifs",
      "Citer les pages des programmes"
    ],
    "answer": 1,
    "hint": "Pas d'apprentissage par cœur.",
    "expRight": "Retrouver dans l'extrait fourni.",
    "expWrong": "Le document de cadrage le précise.",
    "testTip": "Retrouver, pas réciter."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "apparier",
    "sentence": "Convertir 2 m en centimètres.",
    "target": "Convertir",
    "prompt": "Objectif correspondant ?",
    "options": [
      "Convertir des mesures de longueur",
      "Comparer des fractions",
      "Reconnaître des solides",
      "Lire l'heure"
    ],
    "answer": 0,
    "hint": "Mesures de longueur.",
    "expRight": "Convertir des mesures de longueur.",
    "expWrong": "Grandeurs et mesures.",
    "testTip": "Convertir : mesures."
  },
  {
    "natureId": "apparier",
    "sentence": "Tracer un carré avec la règle et l'équerre.",
    "target": "carré",
    "prompt": "Domaine visé ?",
    "options": [
      "Nombres",
      "Espace et géométrie",
      "Données",
      "Probabilités"
    ],
    "answer": 1,
    "hint": "Figures géométriques.",
    "expRight": "Espace et géométrie.",
    "expWrong": "Construire des figures : géométrie.",
    "testTip": "Figure : géométrie."
  },
  {
    "natureId": "objectifs",
    "sentence": "« On travaille sur la maîtrise des tables. »",
    "target": "On travaille",
    "prompt": "Cette formulation n'est pas un objectif car...",
    "options": [
      "Elle parle des tables",
      "Elle ne commence pas par un verbe d'action à l'infinitif observable",
      "Elle est trop longue",
      "Elle est positive"
    ],
    "answer": 1,
    "hint": "On travaille : pas un objectif.",
    "expRight": "Pas de verbe d'action observable à l'infinitif.",
    "expWrong": "Objectif : infinitif observable.",
    "testTip": "Infinitif observable."
  },
  {
    "natureId": "cycle1",
    "sentence": "Explorer les solides et les formes planes.",
    "target": "solides",
    "prompt": "C'est une thématique du...",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Cycle 4"
    ],
    "answer": 0,
    "hint": "Premiers outils.",
    "expRight": "Cycle 1.",
    "expWrong": "Une des cinq thématiques.",
    "testTip": "Formes : cycle 1."
  },
  {
    "natureId": "cycle1",
    "sentence": "Verbaliser les procédures en maternelle.",
    "target": "Verbaliser",
    "prompt": "Au cycle 1, manipuler ne suffit pas, il faut aussi...",
    "options": [
      "Verbaliser les procédures",
      "Écrire des démonstrations",
      "Utiliser la calculatrice",
      "Réciter des règles"
    ],
    "answer": 0,
    "hint": "Dire comment on a fait.",
    "expRight": "Verbaliser les procédures.",
    "expWrong": "Manipulation et verbalisation.",
    "testTip": "Manipuler, verbaliser."
  },
  {
    "natureId": "cycle2",
    "sentence": "La fluence en calcul mental.",
    "target": "fluence",
    "prompt": "Elle se mesure en...",
    "options": [
      "Résultats restitués en une minute",
      "Pages lues par jour",
      "Exercices par semaine",
      "Minutes de récréation"
    ],
    "answer": 0,
    "hint": "Indicateur de maîtrise.",
    "expRight": "Résultats en une minute.",
    "expWrong": "Automatismes mesurés par la fluence.",
    "testTip": "Fluence : par minute."
  },
  {
    "natureId": "cycle2",
    "sentence": "Manipuler des objets tangibles au cycle 2.",
    "target": "Manipuler",
    "prompt": "Cette manipulation sert à...",
    "options": [
      "S'approprier concrètement le sens des notions",
      "Éviter de réfléchir",
      "Remplacer l'enseignant",
      "Gagner du temps"
    ],
    "answer": 0,
    "hint": "Concret vers abstrait.",
    "expRight": "S'approprier le sens des notions.",
    "expWrong": "Puis représentation, puis abstraction.",
    "testTip": "Manipuler pour comprendre."
  },
  {
    "natureId": "cycle3",
    "sentence": "L'initiation à la pensée algébrique.",
    "target": "algébrique",
    "prompt": "Elle commence au...",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Lycée"
    ],
    "answer": 2,
    "hint": "Algèbre au CM1.",
    "expRight": "Cycle 3.",
    "expWrong": "Algèbre : cycle 3.",
    "testTip": "Algèbre : cycle 3."
  },
  {
    "natureId": "cycle3",
    "sentence": "La résolution de problèmes au cycle 3 est...",
    "target": "résolution de problèmes",
    "prompt": "Elle occupe une place...",
    "options": [
      "Marginale",
      "Centrale, dans tous les domaines",
      "Réservée au calcul",
      "Optionnelle"
    ],
    "answer": 1,
    "hint": "Chercher, modéliser, raisonner.",
    "expRight": "Centrale.",
    "expWrong": "Critère principal de maîtrise des concepts.",
    "testTip": "Problèmes au centre."
  },
  {
    "natureId": "domaines",
    "sentence": "Grandeurs et mesures au cycle 2 : longueurs, masses, monnaie et...",
    "target": "monnaie",
    "prompt": "Il manque...",
    "options": [
      "Le repérage dans le temps",
      "Les probabilités",
      "L'algèbre",
      "Les motifs"
    ],
    "answer": 0,
    "hint": "Temps et durées.",
    "expRight": "Le repérage dans le temps.",
    "expWrong": "Domaines du cycle 2.",
    "testTip": "Temps : mesures."
  },
  {
    "natureId": "apparier",
    "sentence": "Lire l'heure et calculer une durée.",
    "target": "durée",
    "prompt": "Domaine visé ?",
    "options": [
      "Grandeurs et mesures",
      "Géométrie plane",
      "Données",
      "Fractions"
    ],
    "answer": 0,
    "hint": "Repérage dans le temps.",
    "expRight": "Grandeurs et mesures.",
    "expWrong": "Temps et durées : mesures.",
    "testTip": "Durée : mesures."
  },
  {
    "natureId": "objectifs",
    "sentence": "« Au terme de ce cours, vous serez en mesure de... »",
    "target": "en mesure de",
    "prompt": "Cette phrase sert à formuler...",
    "options": [
      "Un objectif en fonction des apprenants",
      "Une règle de vie",
      "Un emploi du temps",
      "Une évaluation"
    ],
    "answer": 0,
    "hint": "Critère du cours.",
    "expRight": "Un objectif en fonction des apprenants.",
    "expWrong": "Formulation des objectifs.",
    "testTip": "En mesure de..."
  },
  {
    "natureId": "cycle2",
    "sentence": "Aborder la centaine dès la première période du CE1.",
    "target": "centaine",
    "prompt": "Le programme demande d'aborder les notions centrales...",
    "options": [
      "Tôt dans l'année",
      "En fin d'année",
      "Après les révisions seulement",
      "Jamais avant le CE2"
    ],
    "answer": 0,
    "hint": "Laisser du temps pour acquérir.",
    "expRight": "Tôt dans l'année.",
    "expWrong": "Surtout pour les élèves fragiles.",
    "testTip": "Tôt dans l'année."
  },
  {
    "natureId": "cycle3",
    "sentence": "Chercher, modéliser, représenter, calculer, raisonner, communiquer.",
    "target": "modéliser",
    "prompt": "Ce sont les compétences développées par...",
    "options": [
      "La résolution de problèmes",
      "La récitation",
      "La copie",
      "Le calcul posé seul"
    ],
    "answer": 0,
    "hint": "Place centrale des problèmes.",
    "expRight": "La résolution de problèmes.",
    "expWrong": "Compétences mathématiques du cycle 3.",
    "testTip": "Problèmes : compétences."
  },
  {
    "natureId": "domaines",
    "sentence": "Au cycle 1, « découvrir les nombres » couvre quantité et...",
    "target": "quantité",
    "prompt": "Et aussi...",
    "options": [
      "Le rang et la position",
      "Les décimaux",
      "Les pourcentages",
      "Les équations"
    ],
    "answer": 0,
    "hint": "Cardinal et ordinal.",
    "expRight": "Le rang et la position.",
    "expWrong": "Fonctions cardinale et ordinale.",
    "testTip": "Cardinal, ordinal."
  },
  {
    "natureId": "apparier",
    "sentence": "Une activité peut viser plusieurs objectifs.",
    "target": "plusieurs objectifs",
    "prompt": "C'est...",
    "options": [
      "Vrai",
      "Faux, un seul à la fois",
      "Interdit par les programmes",
      "Réservé au cycle 3"
    ],
    "answer": 0,
    "hint": "Calculer et résoudre à la fois.",
    "expRight": "Vrai.",
    "expWrong": "Une activité peut en viser plusieurs.",
    "testTip": "Plusieurs objectifs possibles."
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS];
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  if (n.includes('brun') || n.includes('définition') || n.includes('definition')) return 'definition_brun';
  if (n.includes('charnay') || n.includes('représentation') || n.includes('representation')) return 'fausses_representations';
  if (n.includes('résolution') || n.includes('resolution')) return 'resolution';
  if (n.includes('phase') || n.includes('séance') || n.includes('seance')) return 'phases_seance';
  if (n.includes('rôle') || n.includes('role')) return 'roles';
  if (n.includes('vocabulaire') || n.includes('contrat') || n.includes('obstacle')) return 'vocabulaire';
  if (n.includes('cycle 1') || n.includes('cycle1')) return 'cycle1';
  if (n.includes('cycle 2') || n.includes('cycle2')) return 'cycle2';
  if (n.includes('cycle 3') || n.includes('cycle3')) return 'cycle3';
  if (n.includes('appari') || n.includes('correspond')) return 'apparier';
  if (n.includes('domaine')) return 'domaines';
  if (n.includes('objectif') || n.includes('programme')) return 'objectifs';
  return topic === 'phrases' ? 'objectifs' : 'definition_brun';
}



const LEGACY_STORAGE_KEY = 'didactimaitre_zen_v3';
const STORAGE_KEY = 'didactimaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'didactimaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}


let mqttLoaderPromise = null;
function loadMqtt() {
  if (window.mqtt) return Promise.resolve(window.mqtt);
  if (mqttLoaderPromise) return mqttLoaderPromise;
  mqttLoaderPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';
    s.onload = () => window.mqtt ? resolve(window.mqtt) : reject(new Error('mqtt'));
    s.onerror = () => { mqttLoaderPromise = null; reject(new Error('mqtt')); };
    document.head.appendChild(s);
  });
  return mqttLoaderPromise;
}
let sharedMqttClient = null;
async function getMqttClient() {
  const mqtt = await loadMqtt();
  if (sharedMqttClient && sharedMqttClient.connected) return sharedMqttClient;
  const client = mqtt.connect('wss://public.cloud.shiftr.io:443', { username: 'public', password: 'public', clientId: 'gm_' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 8000 });
  sharedMqttClient = client;
  await new Promise((resolve, reject) => { client.once('connect', resolve); client.once('error', reject); setTimeout(() => reject(new Error('mqtt timeout')), 9000); });
  return client;
}
async function subscribeRelay(topic, cryptoKey, onPayload) {
  const client = await getMqttClient();
  const fullTopic = 'gm-key-relay/' + topic;
  client.subscribe(fullTopic);
  const handler = async (tpc, msg) => {
    if (tpc !== fullTopic) return;
    const payload = await decryptRelayMessage(cryptoKey, msg.toString());
    if (payload) onPayload(payload);
  };
  client.on('message', handler);
  return { close: () => { try { client.unsubscribe(fullTopic); client.removeListener('message', handler); } catch {} } };
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const client = await getMqttClient();
  await new Promise((resolve, reject) => client.publish('gm-key-relay/' + topic, body, { qos: 1 }, (e) => e ? reject(e) : resolve()));
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' ? 'phrases' : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  if (mode === 'natures') {
    if (attemptIndex === 0) return shuffle(EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 20);
  }
  if (mode === 'phrases') {
    if (attemptIndex === 0) return shuffle(PHRASES_EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 20);
  }
  // mode === 'general' : 10 questions Natures + 10 questions Types & Formes mélangées
  if (attemptIndex === 0) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2).slice(0, 10)
    ]);
  }
  if (attemptIndex === 1) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2_S2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 10)
    ]);
  }
  return shuffle([
    ...shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 10),
    ...shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 10)
  ]);
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : { ...naturesStats, ...phrasesStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `PROBLÈMES ET REPRÉSENTATIONS (didactique des mathématiques, ISFEC Bretagne — règles exactes) :
- Définition d'un problème selon Jean Brun : situation initiale avec un but à atteindre ; suite d'actions ou d'opérations à réaliser ; rapport sujet/situation : la solution ne saute pas aux yeux, pas connue tout de suite, mais constructible par la réflexion ou l'action.
- Quatre fausses représentations selon Roland Charnay : un problème est forcément numérique ; il a toujours une solution et l'enseignant la connaît ; il faut faire des opérations à partir de tous les nombres de l'énoncé ; il n'y a qu'une démarche possible.
- Résolution de problèmes, phases d'une séance, dévolution, institutionnalisation, rôles des élèves, vocabulaire : obstacle, erreur, échec, contrat didactique.
- "target" doit apparaître EXACTEMENT tel quel dans "sentence", "prompt" explicite et court.`;

  const phrasesSpec = `PROGRAMMES ET CYCLES (didactique des mathématiques — règles exactes) :
- Faire correspondre un objectif d'apprentissage des programmes officiels à une activité mathématique concrète courte ; un seul objectif défendable.
- Cycle 1 : découpage par âge (avant 4 ans, à partir de 4 ans, à partir de 5 ans), manipulation et verbalisation, fonctions cardinale et ordinale.
- Cycle 2 : du concret à l'abstrait, priorité numération/calcul/problèmes (deux tiers du temps au minimum), fractions dès le CE1, automatismes et fluence.
- Cycle 3 : CM1 à la sixième, décimaux dès le CM1, algèbre, proportionnalité, probabilités, pas de calculatrice personnelle au cours moyen.
- Crée majoritairement des QCM (4 choix) ET 3 à 4 questions "axes" de classement par cycle !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Cycle","options":["Cycle 2","Cycle 3"],"answer":0},
    {"label":"Domaine","options":["Nombres et calcul","Grandeurs et mesures"],"answer":0}
  ]
- Pour les questions "axes", mets "target": "" et l'activité décrite dans "sentence".`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LES PROBLÈMES ET REPRÉSENTATIONS.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LES PROGRAMMES ET CYCLES (dont 4 questions de type "axes" de classement et 16 QCM).\n${phrasesSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — EXACTEMENT 10 questions sur les problèmes et représentations + EXACTEMENT 10 questions sur les programmes et cycles (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}`;

  const systemInstruction = `Tu es un enseignant expert en didactique des mathématiques. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence (pour morphologie lexicale) ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question de calcul ou de mesure, propose 4 valeurs différentes et demande laquelle est correcte. Évite les cas ambigus : choisis un exemple sans ambiguïté, figure décrite clairement en texte.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (uniquement sur le système orthographique), chaque objet contient :
   - "type": "axes"
   - "natureId": "decomposition"
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse du mot)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: 'grapheme',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse ce mot sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Fais un schéma rapide au brouillon.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Un schéma clair évite la plupart des pièges.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' ? 'phrases' : mode === 'natures' ? 'natures' : (item.target ? 'natures' : 'phrases');
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || (isPhraseQuestion ? 'Analyse ce mot :' : 'Quel est le procédé de formation (ou la notion précise) ?')
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Fais un schéma rapide au brouillon.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Refais le schéma et vérifie chaque propriété.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Problèmes et représentations',
    subtitle: 'Problème selon Brun, fausses représentations selon Charnay.',
  },
  {
    id: 'phrases',
    title: 'Programmes et cycles',
    subtitle: 'Objectifs à apparier, caractéristiques des cycles 1, 2 et 3.',
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Problèmes, programmes et cycles mélangés.'
  }
];

export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Problèmes et représentations' : 'Programmes et cycles';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          allSteps={activeSteps}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                DidactiMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Problèmes</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Programmes</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Problèmes et représentations' : 'Parcours : Programmes et cycles'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Définition de Jean Brun, fausses représentations de Roland Charnay, phases de séance.'
                        : 'Objectifs des programmes, activités à apparier, spécificités des cycles 1, 2 et 3.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Problèmes' : 'Programmes'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' ? 'phrases' : examConfig?.mode === 'natures' ? 'natures' : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Notion du cours',
    invariable: 'Procédé de formation',
    type: 'Programmes et cycles',
    forme: 'Familles et analyse'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================


// File d'une étape + réactivation : 2 questions des étapes précédentes
// reviennent dans l'étape en cours pour ancrer les notions avant l'oubli.
function buildStepQueue(step, allSteps) {
  const base = step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false }));
  if (!allSteps || step.id <= 1) return base;
  const pool = [];
  allSteps
    .filter((s) => s.id < step.id)
    .forEach((s) => {
      s.cards.forEach((c, i) => {
        if (['qcm', 'duel', 'clickword', 'axes'].includes(c.type)) {
          pool.push({ ...shuffleCard(c), _uid: `rev_${s.id}_${i}`, _isRetry: false, _isReview: true, _reviewFrom: s.id, _reviewTitle: s.title });
        }
      });
    });
  if (pool.length === 0) return base;
  // Choix déterministe qui tourne selon l'étape : les rappels changent d'une étape à l'autre
  const picks = [];
  const startIdx = (step.id * 3) % pool.length;
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k * Math.max(1, Math.floor(pool.length / 2))) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid) && !picks.some((x) => x.natureId === cand.natureId)) picks.push(cand);
  }
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid)) picks.push(cand);
  }
  const queue = [...base];
  // Un rappel au tiers du parcours, un autre avant la dernière carte (souvent l'ardoise finale)
  const pos1 = Math.min(3, queue.length - 1);
  queue.splice(pos1, 0, picks[0]);
  if (picks[1]) queue.splice(Math.max(pos1 + 2, queue.length - 1), 0, picks[1]);
  return queue;
}

function StepPlayer({ step, totalSteps, allSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => buildStepQueue(step, allSteps));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(buildStepQueue(step, allSteps));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => buildStepQueue(step, allSteps).filter((c) => c.type !== 'memo').length, [step, allSteps]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: null });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================

const PHRASES_COUPLES_OVERVIEW = [
  { id: '1', left: 'Parallélogramme', right: 'diagonales de même milieu' },
  { id: '2', left: 'Losange', right: 'diagonales perpendiculaires' },
  { id: '3', left: 'Rectangle', right: 'diagonales égales' }
];

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : PHRASES_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : PHRASES_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.cours && (
                    <div className="space-y-3 pb-2">
                      {sheet.cours.split('\n\n').map((para, pi) => (
                        <p key={pi} className="text-sm sm:text-base text-stone-700 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  )}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            100 % fidèles à ton cours de didactique des maths ({topic === 'natures' ? 'Problèmes et représentations' : 'Programmes et cycles'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Problèmes et représentations', 'text-indigo-600', 'variable')}
          {renderGroup('Séance, rôles et vocabulaire', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-4">
            <div className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <div>
                <strong className="text-[#1C1917]">Parallélogramme</strong> : côtés opposés parallèles deux à deux.
              </div>
              <div>
                <strong className="text-[#1C1917]">Losange</strong> : quatre côtés égaux. <strong className="text-[#1C1917]">Rectangle</strong> : quatre angles droits, diagonales égales.
              </div>
            </div>
            <div className="space-y-1.5 pt-1">
              {PHRASES_COUPLES_OVERVIEW.map((c) => (
                <div
                  key={c.id}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs font-medium text-[#1C1917]"
                >
                  <span className="text-right">{c.left}</span>
                  <span className="text-indigo-500 font-bold">↔</span>
                  <span className="text-left">{c.right}</span>
                </div>
              ))}
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-indigo-50/60 border border-indigo-200/70 text-xs font-medium text-indigo-950">
                <span className="font-semibold">Carré</span>
                <span className="text-indigo-500">·</span>
                <span className="text-stone-600">rectangle et losange à la fois</span>
              </div>
            </div>
          </div>
          {renderGroup('I. Objectifs et appariement', 'text-indigo-600', 'type')}
          {renderGroup('II. Cycles 1, 2 et 3 et domaines', 'text-emerald-600', 'forme')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Problèmes)'
            : 'Mémo des pièges classiques (Programmes)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables sur les triangles' : 'Les pièges incontournables sur les quadrilatères'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'médiane ou médiatrice, centre de gravité ou orthocentre...'
                  : 'une paire parallèle ne suffit pas, diagonales égales ou perpendiculaires...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Programmes' : 'Problèmes'}
                  </span>
                </div>
              )}
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur la didactique des maths (problèmes, programmes, cycles), si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur la didactique des maths (problèmes, programmes, cycles), si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur de didactique des mathématiques calme, précis, concis et bienveillant intégré dans la plateforme "DidactiMaître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser la didactique des maths pour son partiel, à partir de son cours.

RÉFÉRENTIEL EXACT DU COURS :
- Médiatrice : perpendiculaire au segment en son milieu, points équidistants des extrémités. Bissectrice : partage l'angle en deux, points équidistants des côtés.
- Centres : gravité (médianes, aux 2/3), orthocentre (hauteurs), cercle circonscrit (médiatrices), cercle inscrit (bissectrices).
- Problèmes : définition de Jean Brun, fausses représentations de Roland Charnay, phases de séance, dévolution, institutionnalisation.
- Programmes : objectifs à apparier à des activités, spécificités des cycles 1, 2 et 3.
- Polygones : somme des angles (n − 2) × 180°. Angle au centre = double de l'angle inscrit sur le même arc. Tangente ⊥ rayon.
- Démontrer : propriétés caractéristiques, contre-exemple, une mesure ne démontre pas. Notation Unicode, jamais de LaTeX.
- Chapitre actif : ${topic === 'natures' ? 'Problèmes et représentations' : 'Programmes et cycles'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Dès que l'élève te demande un exercice, un QCM, de s'entraîner, ou que tu estimes utile de tester un point précis sur ses lacunes (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Problème selon Brun, Cycle 2, Objectif...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant didactique</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur la morphologie lexicale (mes lacunes ou un piège classique).'
                  : 'Crée-moi un QCM sur mesure sur le système orthographique (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose une question ou demande un exercice..."
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.type === 'REQUEST_KEY') handleIncomingRequest(payload.reqId, payload.deviceName, null);
      }).then((sub) => { hostEsRef.current = sub; }).catch(() => {});

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const sub = await subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.reqId && payload.reqId !== reqId) return;
        if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) finishSuccess(payload.apiKey);
        else if (payload.type === 'REJECTED') finishRejected();
      });
      clientEsRef.current = sub;

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API Google Gemini</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
