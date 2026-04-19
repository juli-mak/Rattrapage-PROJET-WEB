# 📚 Bibliothèque en ligne

Projet de rattrapage — UE Développement Web  
Application web de gestion d'une bibliothèque en ligne, développée en PHP avec le pattern MVC et le moteur de templates Twig.

---

## ✨ Fonctionnalités

- 🔐 **Authentification** : inscription, connexion, déconnexion sécurisées
- 👥 **Deux rôles** : `user` (consultation) et `admin` (consultation + CRUD)
- 📖 **Catalogue paginé** avec tri et moteur de recherche fulltext
- 📄 **Fiche livre** avec pagination dynamique de la description
- ✏️ **CRUD complet** (admin) : ajout, modification, suppression avec confirmation
- 🛡️ **Sécurité** : PDO préparé, bcrypt, tokens CSRF, sessions sécurisées, rôles
- 📱 **Responsive** : Mobile-First, hamburger menu, grille adaptative
- ⚖️ **Mentions légales** conformes RGPD

---

## 🛠️ Stack technique

| Couche | Technologie |
|---|---|
| Serveur | PHP 8.1+ / Apache |
| Base de données | MySQL 8+ / MariaDB |
| Templates | Twig 3.x |
| Architecture | MVC maison (sans framework) |
| CSS | CSS3 — Mobile-First, Grid, Flexbox |
| JS | Vanilla JavaScript ES6 |
| Versionning | Git + GitHub |

---

## 🚀 Installation

### Prérequis

- PHP >= 8.1
- MySQL >= 8.0 ou MariaDB >= 10.5
- Composer
- Apache avec `mod_rewrite` activé

### Étapes

**1. Cloner le dépôt**

```bash
git clone https://github.com/votre-username/bibliotheque.git
cd bibliotheque
```

**2. Installer les dépendances Composer**

```bash
composer install
```

**3. Configurer l'environnement**

```bash
cp .env.example .env
```

Éditer `.env` avec vos identifiants MySQL :

```env
DB_HOST=localhost
DB_NAME=bibliotheque
DB_USER=root
DB_PASS=votre_mot_de_passe
DB_CHARSET=utf8mb4
```

**4. Initialiser la base de données**

```bash
mysql -u root -p < init.sql
```

Cela crée la base, les tables et insère des données de test (12 livres classiques + 2 comptes).

**5. Configurer Apache**

Le dossier racine du VirtualHost doit pointer vers `public/` :

```apache
<VirtualHost *:80>
    DocumentRoot /chemin/vers/bibliotheque/public
    ServerName bibliotheque.local

    <Directory /chemin/vers/bibliotheque/public>
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

**6. Accéder à l'application**

Ouvrir [http://localhost](http://localhost) (ou l'URL de votre VirtualHost).

---

## 👤 Comptes de test

| Rôle | Email | Mot de passe |
|---|---|---|
| **Admin** | admin@bibliotheque.fr | Admin1234! |
| **Utilisateur** | alice@exemple.fr | User1234! |

---

## 📁 Structure du projet

```
bibliotheque/
├── app/
│   ├── Controllers/
│   │   ├── AuthController.php     ← Inscription, connexion, déconnexion
│   │   ├── BookController.php     ← Liste, fiche détail
│   │   ├── AdminController.php    ← CRUD livres (admin uniquement)
│   │   ├── ErrorController.php    ← Page 404
│   │   └── LegalController.php    ← Mentions légales
│   ├── Models/
│   │   ├── User.php               ← Gestion utilisateurs (PDO)
│   │   └── Book.php               ← CRUD + recherche + pagination
│   └── Core/
│       ├── Database.php           ← Singleton PDO
│       ├── Session.php            ← Sessions, CSRF, flash messages
│       ├── Router.php             ← Routeur avec paramètres dynamiques
│       └── Controller.php         ← Contrôleur de base (Twig, auth guards)
├── public/                        ← Seul dossier exposé au web
│   ├── index.php                  ← Point d'entrée unique
│   ├── .htaccess                  ← Réécriture d'URL Apache
│   ├── css/style.css
│   ├── js/app.js
│   └── images/no-cover.svg
├── templates/                     ← Vues Twig
│   ├── layout/base.html.twig      ← Layout global (nav, footer, flash)
│   ├── auth/
│   │   ├── login.html.twig
│   │   └── register.html.twig
│   ├── books/
│   │   ├── index.html.twig        ← Catalogue + recherche + pagination
│   │   ├── show.html.twig         ← Fiche détaillée
│   │   └── form.html.twig         ← Formulaire ajout/édition
│   ├── errors/404.html.twig
│   └── legal/mentions.html.twig
├── vendor/                        ← Composer (Twig)
├── .env                           ← Variables d'environnement (NON committé)
├── .env.example                   ← Modèle de configuration
├── .gitignore
├── composer.json
├── init.sql                       ← Script d'init BDD + données de test
└── README.md
```

---

## 🔗 Routes disponibles

| Méthode | URL | Accès | Description |
|---|---|---|---|
| GET | `/` | Public | Catalogue paginé + recherche |
| GET | `/books/{id}` | Public | Fiche détaillée d'un livre |
| GET | `/login` | Public | Formulaire de connexion |
| POST | `/login` | Public | Traitement connexion |
| GET | `/register` | Public | Formulaire d'inscription |
| POST | `/register` | Public | Traitement inscription |
| GET | `/logout` | Connecté | Déconnexion |
| GET | `/admin/books/new` | Admin | Formulaire ajout livre |
| POST | `/admin/books/new` | Admin | Enregistrement nouveau livre |
| GET | `/admin/books/{id}/edit` | Admin | Formulaire modification |
| POST | `/admin/books/{id}/edit` | Admin | Enregistrement modification |
| POST | `/admin/books/{id}/delete` | Admin | Suppression du livre |
| GET | `/mentions-legales` | Public | Mentions légales |

---

## 🔒 Sécurité

| Menace | Contre-mesure |
|---|---|
| Injections SQL | PDO + requêtes préparées (bind values) |
| XSS | Échappement automatique Twig (`{{ var }}`) |
| CSRF | Token aléatoire (`bin2hex(random_bytes(32))`) dans chaque formulaire POST |
| Mots de passe | `password_hash()` bcrypt (coût 12) + `password_verify()` |
| Fixation de session | `session_regenerate_id(true)` après connexion |
| Accès non autorisé | Guards `requireAuth()` / `requireAdmin()` dans chaque contrôleur |
| Exposition des fichiers | Tout le code hors de `public/` |
| Credentials | Fichier `.env` dans `.gitignore`, jamais committé |

---

## 🌿 Workflow Git

```
main          ← code stable (merges validés uniquement)
└── develop   ← branche d'intégration
    ├── feature/init-mvc
    ├── feature/auth
    ├── feature/books-crud
    ├── feature/search-pagination
    ├── feature/admin-panel
    ├── feature/responsive
    └── feature/security
```

### Convention de commits

```
feat(auth): ajout du formulaire d'inscription
fix(search): correction de la requête LIKE
style(css): amélioration du responsive mobile
refactor(router): simplification du dispatch
docs: mise à jour du README
```

---

## 📜 Licence

Projet académique — Usage strictement pédagogique.
