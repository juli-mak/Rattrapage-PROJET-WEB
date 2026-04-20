-- ============================================================
--  Bibliothèque en ligne — Script d'initialisation BDD
--  Version 1.1 — apostrophes corrigées
-- ============================================================

CREATE DATABASE IF NOT EXISTS bibliotheque CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bibliotheque;

-- ─── TABLE USERS ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id         INT UNSIGNED    AUTO_INCREMENT PRIMARY KEY,
    username   VARCHAR(50)     NOT NULL,
    email      VARCHAR(100)    NOT NULL,
    password   VARCHAR(255)    NOT NULL,
    role       ENUM('user','admin') NOT NULL DEFAULT 'user',
    created_at DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_username (username),
    UNIQUE KEY uq_email    (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── TABLE BOOKS ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS books (
    id           INT UNSIGNED  AUTO_INCREMENT PRIMARY KEY,
    title        VARCHAR(200)  NOT NULL,
    author       VARCHAR(100)  NOT NULL,
    genre        VARCHAR(60)   DEFAULT NULL,
    description  TEXT          DEFAULT NULL,
    cover_url    VARCHAR(255)  DEFAULT NULL,
    published_at SMALLINT      DEFAULT NULL,
    isbn         VARCHAR(20)   DEFAULT NULL,
    created_at   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_title  (title),
    INDEX idx_author (author),
    INDEX idx_genre  (genre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── DONNÉES DE TEST ─────────────────────────────────────────
-- Mot de passe admin : Admin1234!
-- Mot de passe user  : User1234!
INSERT INTO users (username, email, password, role) VALUES
    ('admin', 'admin@bibliotheque.fr', '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
    ('alice', 'alice@exemple.fr',      '$2y$12$T5jgadqDTHEA8vBpvS1L5eX9I8OKlp7z.SnN.D9Z.ExJcO9YkdRre', 'user');

INSERT INTO books (title, author, genre, description, cover_url, published_at, isbn) VALUES
    ('Le Petit Prince', 'Antoine de Saint-Exupery', 'Roman',
     'Un aviateur dont l''avion tombe en panne dans le desert rencontre un petit garcon venu d''une autre planete. Ce texte celebre de Saint-Exupery, ecrit comme un conte pour enfants mais destine aux adultes, porte sur l''amour, l''amitie et la perte.',
     'https://covers.openlibrary.org/b/id/8739161-L.jpg', 1943, '978-2-07-040850-4'),

    ('Les Miserables', 'Victor Hugo', 'Roman',
     'Les Miserables est un roman de Victor Hugo, publie en 1862. Considere comme l''un des plus grands romans du XIXe siecle, il decrit la vie de personnages divers, notamment celle du bagnard Jean Valjean.',
     'https://covers.openlibrary.org/b/id/8739325-L.jpg', 1862, '978-2-07-040963-1'),

    ('L''Etranger', 'Albert Camus', 'Philosophie',
     'L''Etranger est un roman ecrit par Albert Camus, publie en 1942. Meursault apprend la mort de sa mere et participe a son enterrement sans emotion visible, ce qui sera retenu contre lui lors de son jugement.',
     'https://covers.openlibrary.org/b/id/8739147-L.jpg', 1942, '978-2-07-036024-7'),

    ('Madame Bovary', 'Gustave Flaubert', 'Roman',
     'Madame Bovary est un roman de Gustave Flaubert, publie en 1857. Emma Bovary, epouse d''un medecin de campagne, cherche a echapper a l''ennui de sa vie provinciale a travers des lectures romantiques et des aventures amoureuses.',
     'https://covers.openlibrary.org/b/id/8739126-L.jpg', 1857, '978-2-07-041009-5'),

    ('Germinal', 'Emile Zola', 'Roman',
     'Germinal est le treizieme roman de la serie des Rougon-Macquart, ecrit par Emile Zola et publie en 1885. Il depeint la vie des mineurs du nord de la France a la fin du XIXe siecle.',
     'https://covers.openlibrary.org/b/id/8739108-L.jpg', 1885, '978-2-07-040327-1'),

    ('Candide', 'Voltaire', 'Philosophie',
     'Candide, ou l''Optimisme est un conte philosophique de Voltaire paru en 1759. C''est une satire mordante de la philosophie optimiste de Leibniz.',
     'https://covers.openlibrary.org/b/id/8739052-L.jpg', 1759, '978-2-07-036089-6'),

    ('Notre-Dame de Paris', 'Victor Hugo', 'Roman',
     'Notre-Dame de Paris est un roman de Victor Hugo publie en 1831. Il se deroule en 1482 et met en scene la belle gitane Esmeralda, l''archidiacre Claude Frollo et le bossu Quasimodo.',
     'https://covers.openlibrary.org/b/id/8739228-L.jpg', 1831, '978-2-07-041012-5'),

    ('Le Pere Goriot', 'Honore de Balzac', 'Roman',
     'Le Pere Goriot est un roman d''Honore de Balzac publie en 1835. L''histoire se concentre sur la relation entre le pere Goriot et ses filles ingrates dans une pension parisienne minable.',
     'https://covers.openlibrary.org/b/id/8739210-L.jpg', 1835, '978-2-07-036208-1'),

    ('Les Fleurs du mal', 'Charles Baudelaire', 'Poesie',
     'Les Fleurs du mal est un recueil de poemes de Charles Baudelaire, publie en 1857. Ce recueil, qui cherche la beaute dans l''immoralite et la corruption, est l''un des monuments de la poesie francaise.',
     'https://covers.openlibrary.org/b/id/8739070-L.jpg', 1857, '978-2-07-040285-4'),

    ('Bel-Ami', 'Guy de Maupassant', 'Roman',
     'Bel-Ami est un roman de Guy de Maupassant, publie en 1885. Il relate l''ascension sociale de Georges Duroy, un homme sans scrupules qui gravit les echelons de la societe parisienne grace aux femmes.',
     'https://covers.openlibrary.org/b/id/8739018-L.jpg', 1885, '978-2-07-040869-6'),

    ('Voyage au bout de la nuit', 'Louis-Ferdinand Celine', 'Roman',
     'Voyage au bout de la nuit est un roman de Louis-Ferdinand Celine, paru en 1932. Il suit le personnage de Bardamu de la Premiere Guerre mondiale jusqu''aux Etats-Unis, en passant par l''Afrique coloniale.',
     'https://covers.openlibrary.org/b/id/8739034-L.jpg', 1932, '978-2-07-036024-1'),

    ('L''Assommoir', 'Emile Zola', 'Roman',
     'L''Assommoir est un roman d''Emile Zola, septieme volume de la serie des Rougon-Macquart. Publie en 1877, il decrit la vie miserable des ouvriers parisiens et les ravages de l''alcoolisme.',
     'https://covers.openlibrary.org/b/id/8739044-L.jpg', 1877, '978-2-07-040328-8');
