<?php

namespace App\Controllers;

use App\Core\Controller;
use App\Core\Session;
use App\Models\Book;

/**
 * AdminController — CRUD livres (réservé aux administrateurs).
 */
class AdminController extends Controller
{
    private Book $bookModel;

    public function __construct()
    {
        parent::__construct();
        $this->requireAdmin();
        $this->bookModel = new Book();
    }

    // ── Ajout d'un livre ───────────────────────────────────────

    public function createForm(): void
    {
        $this->render('books/form.html.twig', ['book' => null, 'errors' => []]);
    }

    public function create(): void
    {
        $this->validateCsrf();

        $data   = $this->extractBookData();
        $errors = $this->validateBookData($data);

        if (!empty($errors)) {
            $this->render('books/form.html.twig', ['book' => $data, 'errors' => $errors]);
            return;
        }

        $id = $this->bookModel->create($data);
        Session::flash('success', 'Le livre a été ajouté avec succès.');
        $this->redirect('/books/' . $id);
    }

    // ── Modification d'un livre ────────────────────────────────

    public function editForm(string $id): void
    {
        $book = $this->bookModel->findById((int) $id);
        if ($book === null) {
            $this->redirect('/');
        }
        $this->render('books/form.html.twig', ['book' => $book, 'errors' => []]);
    }

    public function edit(string $id): void
    {
        $this->validateCsrf();

        $book = $this->bookModel->findById((int) $id);
        if ($book === null) {
            $this->redirect('/');
        }

        $data   = $this->extractBookData();
        $errors = $this->validateBookData($data);

        if (!empty($errors)) {
            $data['id'] = $id;
            $this->render('books/form.html.twig', ['book' => $data, 'errors' => $errors]);
            return;
        }

        $this->bookModel->update((int) $id, $data);
        Session::flash('success', 'Le livre a été modifié avec succès.');
        $this->redirect('/books/' . $id);
    }

    // ── Suppression d'un livre ─────────────────────────────────

    public function delete(string $id): void
    {
        $this->validateCsrf();

        $book = $this->bookModel->findById((int) $id);
        if ($book === null) {
            $this->redirect('/');
        }

        $this->bookModel->delete((int) $id);
        Session::flash('success', 'Le livre «&nbsp;' . htmlspecialchars($book['title']) . '&nbsp;» a été supprimé.');
        $this->redirect('/');
    }

    // ── Helpers privés ─────────────────────────────────────────

    private function extractBookData(): array
    {
        return [
            'title'        => trim($_POST['title']        ?? ''),
            'author'       => trim($_POST['author']       ?? ''),
            'genre'        => trim($_POST['genre']        ?? ''),
            'description'  => trim($_POST['description']  ?? ''),
            'cover_url'    => trim($_POST['cover_url']    ?? ''),
            'published_at' => trim($_POST['published_at'] ?? ''),
            'isbn'         => trim($_POST['isbn']         ?? ''),
        ];
    }

    private function validateBookData(array $data): array
    {
        $errors = [];

        if (empty($data['title'])) {
            $errors[] = 'Le titre est obligatoire.';
        } elseif (strlen($data['title']) > 200) {
            $errors[] = 'Le titre ne peut pas dépasser 200 caractères.';
        }

        if (empty($data['author'])) {
            $errors[] = 'L\'auteur est obligatoire.';
        } elseif (strlen($data['author']) > 100) {
            $errors[] = 'Le nom de l\'auteur ne peut pas dépasser 100 caractères.';
        }

        if (!empty($data['published_at'])) {
            $year = (int) $data['published_at'];
            if ($year < 1000 || $year > (int) date('Y') + 1) {
                $errors[] = 'L\'année de publication n\'est pas valide.';
            }
        }

        if (!empty($data['cover_url']) && !filter_var($data['cover_url'], FILTER_VALIDATE_URL)) {
            $errors[] = 'L\'URL de la couverture n\'est pas valide.';
        }

        return $errors;
    }
}
