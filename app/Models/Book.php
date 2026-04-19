<?php

namespace App\Models;

use App\Core\Database;
use PDO;

/**
 * Modèle Book — CRUD et recherche des livres.
 */
class Book
{
    private PDO $db;
    public int $perPage = 10;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    /** Retourne le nombre total de livres (avec filtre de recherche optionnel) */
    public function count(string $search = ''): int
    {
        if ($search !== '') {
            $stmt = $this->db->prepare(
                'SELECT COUNT(*) FROM books
                 WHERE title LIKE :s OR author LIKE :s OR genre LIKE :s'
            );
            $stmt->execute([':s' => '%' . $search . '%']);
        } else {
            $stmt = $this->db->query('SELECT COUNT(*) FROM books');
        }
        return (int) $stmt->fetchColumn();
    }

    /** Retourne une page de livres */
    public function findAll(int $page = 1, string $search = '', string $sort = 'title'): array
    {
        $allowed = ['title', 'author', 'published_at'];
        $sort    = in_array($sort, $allowed, true) ? $sort : 'title';
        $offset  = ($page - 1) * $this->perPage;

        if ($search !== '') {
            $stmt = $this->db->prepare(
                "SELECT * FROM books
                 WHERE title LIKE :s OR author LIKE :s OR genre LIKE :s
                 ORDER BY {$sort} ASC
                 LIMIT :limit OFFSET :offset"
            );
            $stmt->bindValue(':s',      '%' . $search . '%');
            $stmt->bindValue(':limit',  $this->perPage, PDO::PARAM_INT);
            $stmt->bindValue(':offset', $offset,        PDO::PARAM_INT);
            $stmt->execute();
        } else {
            $stmt = $this->db->prepare(
                "SELECT * FROM books
                 ORDER BY {$sort} ASC
                 LIMIT :limit OFFSET :offset"
            );
            $stmt->bindValue(':limit',  $this->perPage, PDO::PARAM_INT);
            $stmt->bindValue(':offset', $offset,        PDO::PARAM_INT);
            $stmt->execute();
        }

        return $stmt->fetchAll();
    }

    /** Trouve un livre par son ID */
    public function findById(int $id): ?array
    {
        $stmt = $this->db->prepare('SELECT * FROM books WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $id]);
        $book = $stmt->fetch();
        return $book ?: null;
    }

    /** Crée un nouveau livre */
    public function create(array $data): int
    {
        $stmt = $this->db->prepare(
            'INSERT INTO books (title, author, genre, description, cover_url, published_at, isbn)
             VALUES (:title, :author, :genre, :description, :cover_url, :published_at, :isbn)'
        );
        $stmt->execute([
            ':title'        => $data['title'],
            ':author'       => $data['author'],
            ':genre'        => $data['genre']        ?? null,
            ':description'  => $data['description']  ?? null,
            ':cover_url'    => $data['cover_url']    ?? null,
            ':published_at' => $data['published_at'] ?? null,
            ':isbn'         => $data['isbn']         ?? null,
        ]);
        return (int) $this->db->lastInsertId();
    }

    /** Met à jour un livre existant */
    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare(
            'UPDATE books
             SET title = :title, author = :author, genre = :genre,
                 description = :description, cover_url = :cover_url,
                 published_at = :published_at, isbn = :isbn
             WHERE id = :id'
        );
        return $stmt->execute([
            ':id'           => $id,
            ':title'        => $data['title'],
            ':author'       => $data['author'],
            ':genre'        => $data['genre']        ?? null,
            ':description'  => $data['description']  ?? null,
            ':cover_url'    => $data['cover_url']    ?? null,
            ':published_at' => $data['published_at'] ?? null,
            ':isbn'         => $data['isbn']         ?? null,
        ]);
    }

    /** Supprime un livre */
    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare('DELETE FROM books WHERE id = :id');
        return $stmt->execute([':id' => $id]);
    }

    /** Calcule le nombre total de pages */
    public function totalPages(string $search = ''): int
    {
        return (int) ceil($this->count($search) / $this->perPage);
    }
}
