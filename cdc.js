const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType,
  LevelFormat, Footer, Header, TabStopType, PageBreak, PageNumberElement
} = require('docx');
const fs = require('fs');

const BLUE = "1A3A6B";
const LIGHT_BLUE = "D6E4F0";
const ACCENT = "2E75B6";
const GRAY = "F5F5F5";
const WHITE = "FFFFFF";

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 4 } },
    children: [new TextRun({ text, font: "Arial", size: 28, bold: true, color: BLUE })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 120 },
    children: [new TextRun({ text, font: "Arial", size: 24, bold: true, color: ACCENT })]
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 80 },
    children: [new TextRun({ text, font: "Arial", size: 22, bold: true, color: "444444" })]
  });
}

function p(text) {
  return new Paragraph({
    spacing: { before: 60, after: 100 },
    children: [new TextRun({ text, font: "Arial", size: 22, color: "333333" })]
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    numbering: { reference: "bullets", level },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, font: "Arial", size: 22, color: "333333" })]
  });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

function makeSimpleRow(cols, widths, isHeader = false) {
  return new TableRow({
    children: cols.map((text, i) => new TableCell({
      borders,
      width: { size: widths[i], type: WidthType.DXA },
      shading: { fill: isHeader ? BLUE : (i === 0 ? GRAY : WHITE), type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 140, right: 140 },
      children: [new Paragraph({
        alignment: isHeader ? AlignmentType.CENTER : AlignmentType.LEFT,
        children: [new TextRun({ text, font: "Arial", size: 20, bold: isHeader || i === 0, color: isHeader ? WHITE : "333333" })]
      })]
    }))
  });
}

const doc = new Document({
  numbering: {
    config: [{
      reference: "bullets",
      levels: [
        { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
        { level: 1, format: LevelFormat.BULLET, text: "◦", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 1080, hanging: 360 } } } }
      ]
    }]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: BLUE },
        paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: ACCENT },
        paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 22, bold: true, font: "Arial", color: "444444" },
        paragraph: { spacing: { before: 200, after: 80 }, outlineLevel: 2 } },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1260, bottom: 1440, left: 1260 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 3 } },
          spacing: { after: 120 },
          children: [new TextRun({ text: "Cahier des Charges — Bibliothèque en Ligne  |  Projet de Rattrapage Développement Web", font: "Arial", size: 18, color: "888888" })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          border: { top: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 3 } },
          spacing: { before: 100 },
          tabStops: [{ type: TabStopType.RIGHT, position: 9026 }],
          children: [
            new TextRun({ text: "Confidentiel — Usage academique", font: "Arial", size: 16, color: "AAAAAA" }),
            new TextRun({ text: "\tPage ", font: "Arial", size: 16, color: "AAAAAA" }),
            new PageNumberElement(),
          ]
        })]
      })
    },
    children: [
      // PAGE DE GARDE
      new Paragraph({ spacing: { before: 1200 } }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 200, after: 80 },
        children: [new TextRun({ text: "CAHIER DES CHARGES", font: "Arial", size: 52, bold: true, color: BLUE })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 200 },
        children: [new TextRun({ text: "Projet de Rattrapage — Developpement Web", font: "Arial", size: 30, color: ACCENT })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT, space: 8 } },
        spacing: { before: 0, after: 600 },
        children: []
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 400, after: 160 },
        children: [new TextRun({ text: "Gestion d'une Bibliotheque en Ligne", font: "Arial", size: 40, bold: true, color: "222222" })]
      }),
      new Paragraph({ spacing: { before: 600 } }),
      new Table({
        width: { size: 7000, type: WidthType.DXA },
        alignment: AlignmentType.CENTER,
        columnWidths: [2800, 4200],
        rows: [
          ["Projet", "Bibliotheque en ligne"],
          ["Contexte", "Projet de rattrapage — UE Developpement Web"],
          ["Date", new Date().toLocaleDateString('fr-FR', { year:'numeric', month:'long', day:'numeric' })],
          ["Version", "1.0"],
          ["Statut", "Document de reference"],
        ].map(([k, v]) => new TableRow({
          children: [
            new TableCell({ borders, width: { size: 2800, type: WidthType.DXA }, shading: { fill: GRAY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 140, right: 140 },
              children: [new Paragraph({ children: [new TextRun({ text: k, font: "Arial", size: 20, bold: true, color: BLUE })] })] }),
            new TableCell({ borders, width: { size: 4200, type: WidthType.DXA }, shading: { fill: WHITE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 140, right: 140 },
              children: [new Paragraph({ children: [new TextRun({ text: v, font: "Arial", size: 20, color: "333333" })] })] }),
          ]
        }))
      }),
      pageBreak(),

      // 1. CONTEXTE
      h1("1. Contexte et Objectifs"),
      h2("1.1 Contexte du projet"),
      p("Dans le cadre du rattrapage de l'Unite d'Enseignement (UE) Developpement Web, il est demande de concevoir et developper une application web complete de gestion d'une bibliotheque en ligne. Ce projet doit demontrer la maitrise des technologies web modernes, l'application des bonnes pratiques de developpement, ainsi que la capacite a concevoir une architecture logicielle robuste et securisee."),
      h2("1.2 Objectifs pedagogiques"),
      bullet("Mettre en oeuvre le pattern architectural MVC (Modele - Vue - Controleur)"),
      bullet("Utiliser le moteur de templates Twig pour la couche de presentation"),
      bullet("Concevoir et interroger une base de donnees relationnelle via PDO"),
      bullet("Developper un site web responsive compatible multi-supports"),
      bullet("Appliquer les bonnes pratiques de securite web"),
      bullet("Versionner le code avec Git en suivant un workflow structure"),
      h2("1.3 Perimetre fonctionnel"),
      p("L'application permet a des utilisateurs inscrits de consulter un catalogue de livres, d'effectuer des recherches, et de naviguer dans les fiches detaillees. Un profil administrateur dispose de droits supplementaires pour gerer le catalogue (ajout, modification, suppression de livres)."),
      pageBreak(),

      // 2. SPECS FONCTIONNELLES
      h1("2. Specifications Fonctionnelles"),
      h2("2.1 Gestion des utilisateurs"),
      h3("2.1.1 Inscription"),
      bullet("Formulaire : nom d'utilisateur, adresse e-mail, mot de passe, confirmation"),
      bullet("Validation serveur : unicite email/pseudo, format email, longueur mot de passe"),
      bullet("Hashage securise : password_hash() avec bcrypt"),
      bullet("Role attribue automatiquement : 'user' par defaut"),
      h3("2.1.2 Connexion / Deconnexion"),
      bullet("Formulaire de connexion (email + mot de passe)"),
      bullet("Gestion de session PHP securisee"),
      bullet("Deconnexion avec destruction complete de la session"),
      bullet("Redirection apres connexion vers la page d'accueil"),
      h3("2.1.3 Tableau des roles et permissions"),
      new Paragraph({ spacing: { before: 120, after: 120 } }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [4500, 2263, 2263],
        rows: [
          makeSimpleRow(["Fonctionnalite", "Utilisateur", "Administrateur"], [4500, 2263, 2263], true),
          ...["Consulter la liste des livres", "Rechercher un livre", "Voir le detail d'un livre", "Ajouter un livre", "Modifier un livre", "Supprimer un livre"].map((feat, i) => {
            const isAdmin = i >= 3;
            return new TableRow({ children: [
              new TableCell({ borders, width: { size: 4500, type: WidthType.DXA }, shading: { fill: i%2===0?GRAY:WHITE, type: ShadingType.CLEAR }, margins: { top: 70, bottom: 70, left: 140, right: 140 },
                children: [new Paragraph({ children: [new TextRun({ text: feat, font: "Arial", size: 20 })] })] }),
              new TableCell({ borders, width: { size: 2263, type: WidthType.DXA }, shading: { fill: i%2===0?GRAY:WHITE, type: ShadingType.CLEAR }, margins: { top: 70, bottom: 70, left: 140, right: 140 },
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: isAdmin ? "Non" : "Oui", font: "Arial", size: 20, bold: true, color: isAdmin ? "C62828" : "2E7D32" })] })] }),
              new TableCell({ borders, width: { size: 2263, type: WidthType.DXA }, shading: { fill: i%2===0?GRAY:WHITE, type: ShadingType.CLEAR }, margins: { top: 70, bottom: 70, left: 140, right: 140 },
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Oui", font: "Arial", size: 20, bold: true, color: "2E7D32" })] })] }),
            ]});
          })
        ]
      }),
      new Paragraph({ spacing: { before: 200 } }),
      h2("2.2 Catalogue de livres"),
      h3("2.2.1 Liste des livres"),
      bullet("Affichage pagine du catalogue (10 livres par page par defaut)"),
      bullet("Chaque entree affiche : couverture (miniature), titre, auteur, genre, annee"),
      bullet("Tri possible par titre, auteur ou date de publication"),
      h3("2.2.2 Moteur de recherche"),
      bullet("Recherche textuelle sur le titre, l'auteur et le genre"),
      bullet("Resultats pagines avec mise en evidence des termes recherches"),
      bullet("Message explicite si aucun resultat trouve"),
      h3("2.2.3 Fiche detaillee d'un livre"),
      bullet("Affichage complet : couverture, titre, auteur, genre, description, annee, ISBN"),
      bullet("Pagination dynamique si la description est longue"),
      bullet("Boutons d'action (modifier/supprimer) visibles uniquement pour l'administrateur"),
      h2("2.3 Administration (acces restreint au role admin)"),
      bullet("Ajout d'un livre : formulaire valide cote client et serveur"),
      bullet("Modification : formulaire pre-rempli avec les donnees existantes"),
      bullet("Suppression : confirmation modale JavaScript avant suppression"),
      pageBreak(),

      // 3. SPECS TECHNIQUES
      h1("3. Specifications Techniques"),
      h2("3.1 Stack technologique"),
      new Paragraph({ spacing: { before: 120, after: 120 } }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [3000, 6026],
        rows: [
          makeSimpleRow(["Couche", "Technologie"], [3000, 6026], true),
          ...[ 
            ["Serveur", "PHP 8.x — Apache/Nginx"],
            ["Base de donnees", "MySQL 8.x / MariaDB via PDO"],
            ["Template Engine", "Twig 3.x (via Composer)"],
            ["Frontend", "HTML5, CSS3 (Flexbox/Grid), JavaScript ES6"],
            ["Architecture", "MVC maison (sans framework)"],
            ["Versionning", "Git + GitHub (branches + commits)"],
            ["Securite", "PDO prepare, bcrypt, tokens CSRF, sessions securisees"],
          ].map(([layer, tech], i) => new TableRow({
            children: [
              new TableCell({ borders, width: { size: 3000, type: WidthType.DXA }, shading: { fill: i%2===0?GRAY:WHITE, type: ShadingType.CLEAR }, margins: { top: 70, bottom: 70, left: 140, right: 140 },
                children: [new Paragraph({ children: [new TextRun({ text: layer, font: "Arial", size: 20, bold: true })] })] }),
              new TableCell({ borders, width: { size: 6026, type: WidthType.DXA }, shading: { fill: i%2===0?GRAY:WHITE, type: ShadingType.CLEAR }, margins: { top: 70, bottom: 70, left: 140, right: 140 },
                children: [new Paragraph({ children: [new TextRun({ text: tech, font: "Arial", size: 20 })] })] }),
            ]
          }))
        ]
      }),
      new Paragraph({ spacing: { before: 200 } }),
      h2("3.2 Architecture MVC"),
      bullet("Modele (Model) : classes PHP gerant la logique metier et les requetes SQL via PDO"),
      bullet("Vue (View) : fichiers .html.twig echappes automatiquement par Twig (protection XSS)"),
      bullet("Controleur (Controller) : classes PHP traitant les requetes HTTP et orchestrant les modeles"),
      bullet("Point d'entree unique : public/index.php via regle Apache .htaccess"),
      h2("3.3 Base de donnees"),
      bullet("Table users : id, username (UNIQUE), email (UNIQUE), password, role, created_at"),
      bullet("Table books : id, title, author, genre, description, cover_url, published_at, isbn, created_at"),
      bullet("Requetes preparees PDO exclusivement — jamais de concatenation SQL"),
      bullet("Script init.sql fourni dans le depot"),
      h2("3.4 Securite"),
      bullet("Hashage bcrypt avec password_hash() / password_verify()"),
      bullet("Session : session_regenerate_id() apres connexion, cookie httpOnly"),
      bullet("CSRF : token aleatoire dans chaque formulaire, verification serveur"),
      bullet("XSS : echappement automatique Twig — jamais de raw non maitrise"),
      bullet("Acces : verification du role dans chaque controleur (middleware d'autorisation)"),
      bullet("Configuration : .env exclu du depot Git, .env.example fourni"),
      h2("3.5 Responsive Design"),
      bullet("Approche Mobile-First : base pour mobile, media queries 768px+ et 1200px+"),
      bullet("CSS Grid pour la mise en page, Flexbox pour les composants"),
      bullet("Navigation hamburger sur mobile"),
      bullet("Teste sur Chrome, Firefox, Safari — mobile, tablette, desktop"),
      pageBreak(),

      // 4. STRUCTURE
      h1("4. Structure du Projet"),
      p("L'arborescence suivante respecte la separation des responsabilites et limite l'exposition web au strict necessaire :"),
      new Paragraph({
        spacing: { before: 120, after: 120 },
        shading: { fill: "1E1E1E", type: ShadingType.CLEAR },
        border: { top: border, bottom: border, left: { style: BorderStyle.SINGLE, size: 12, color: ACCENT }, right: border },
        children: [new TextRun({ text:
`bibliotheque/
|-- app/
|   |-- Controllers/     <- AuthController, BookController, AdminController
|   |-- Models/          <- User.php, Book.php
|   +-- Core/            <- Router, Controller, Database, Session
|-- public/              <- Seul dossier accessible depuis le web
|   |-- index.php        <- Point d'entree unique
|   +-- css/ js/ images/
|-- templates/           <- Vues Twig
|   |-- layout/          <- base.html.twig, nav.html.twig
|   |-- auth/            <- login.html.twig, register.html.twig
|   |-- books/           <- index, show, form
|   +-- legal/           <- mentions.html.twig
|-- vendor/              <- Composer (Twig)
|-- .env                 <- Credentials (jamais committe !)
|-- .env.example
|-- .htaccess
|-- composer.json
|-- init.sql
+-- README.md`,
          font: "Courier New", size: 18, color: "D4D4D4" })]
      }),
      pageBreak(),

      // 5. WORKFLOW GIT
      h1("5. Workflow Git et Livrables"),
      h2("5.1 Structure des branches"),
      bullet("main : code stable et teste — merges depuis develop apres validation"),
      bullet("develop : branche d'integration de toutes les features"),
      bullet("feature/auth : inscription et connexion"),
      bullet("feature/books-crud : CRUD complet des livres"),
      bullet("feature/search-pagination : recherche et pagination"),
      bullet("feature/admin-panel : interface d'administration"),
      bullet("feature/responsive : adaptation mobile/tablette"),
      bullet("feature/security : CSRF, sessions, autorisation"),
      h2("5.2 Conventions de commits"),
      bullet("feat: ajout d'une nouvelle fonctionnalite"),
      bullet("fix: correction d'un bug"),
      bullet("style: modifications CSS sans impact fonctionnel"),
      bullet("refactor: refactorisation du code"),
      bullet("docs: mise a jour de la documentation"),
      p("Exemple : feat(auth): ajout du formulaire d'inscription"),
      h2("5.3 Livrables attendus"),
      bullet("Depot GitHub public avec historique de commits structure"),
      bullet("README.md avec instructions d'installation completes"),
      bullet("Script init.sql d'initialisation de la base de donnees"),
      bullet("Fichier .env.example (jamais le vrai .env)"),
      bullet("Application fonctionnelle avec les deux roles (user / admin)"),
      bullet("Site responsive valide sur mobile, tablette et desktop"),
      bullet("Page de mentions legales accessible depuis le footer"),
      pageBreak(),

      // 6. PLANNING
      h1("6. Planning de Realisation"),
      new Paragraph({ spacing: { before: 120, after: 120 } }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [500, 2800, 3726, 2000],
        rows: [
          makeSimpleRow(["#", "Tache", "Detail", "Priorite"], [500, 2800, 3726, 2000], true),
          ...[ 
            ["1", "Initialisation", "Structure MVC, Composer, Twig, BDD", "Critique"],
            ["2", "Authentification", "Inscription, connexion, sessions, roles", "Critique"],
            ["3", "Catalogue livres", "Liste paginee, fiche detail, recherche", "Haute"],
            ["4", "Administration", "CRUD complet, formulaires, confirmations", "Haute"],
            ["5", "Securite", "CSRF, validation, acces par role", "Critique"],
            ["6", "Responsive", "Mobile-first, media queries, navigation", "Haute"],
            ["7", "Mentions legales", "Page dediee, footer, RGPD", "Moyenne"],
            ["8", "Tests et Git", "Tests cross-browser, workflow Git finalise", "Haute"],
          ].map(([step, task, detail, prio], i) => new TableRow({
            children: [[step,500],[task,2800],[detail,3726],[prio,2000]].map(([t, w], j) =>
              new TableCell({ borders, width: { size: w, type: WidthType.DXA },
                shading: { fill: i%2===0 ? GRAY : WHITE, type: ShadingType.CLEAR },
                margins: { top: 70, bottom: 70, left: 120, right: 120 },
                children: [new Paragraph({ alignment: j===0 ? AlignmentType.CENTER : AlignmentType.LEFT,
                  children: [new TextRun({ text: t, font: "Arial", size: 20,
                    color: j===3 ? (t==="Critique" ? "C62828" : t==="Haute" ? "1565C0" : "388E3C") : "333333",
                    bold: j===0 || j===3 })] })] })
            )
          }))
        ]
      }),
      new Paragraph({ spacing: { before: 400 } }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR },
        border: { top: border, bottom: border, left: border, right: border },
        spacing: { before: 200, after: 200 },
        children: [new TextRun({ text: "Document de reference — Version 1.0 — Projet Bibliotheque en Ligne", font: "Arial", size: 18, color: BLUE, italics: true })]
      }),
    ]
  }]
});

Packer.toFile(doc, "Cahier_des_charges_Bibliotheque.docx")
  .then(() => {
    console.log("DONE");
  })
  .catch(err => console.error(err));