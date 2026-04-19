<?php

namespace App\Controllers;

use App\Core\Controller;
use App\Core\Session;
use App\Models\Book;

/**
 * BookController — Affichage du catalogue, recherche, détail livre.
 */
class BookController extends Controller
{
    private Book $bookModel;

    public function __construct()
    {
        parent::__construct();
        $this->bookModel = new Book();
    }

    /** GET / — Page d'accueil / liste des livres */
    public function index(): void
    {
        $page   = max(1, (int) ($_GET['page']   ?? 1));
        $search = trim($_GET['search'] ?? '');
        $sort   = $_GET['sort'] ?? 'title';

        $books      = $this->bookModel->findAll($page, $search, $sort);
        $totalPages = $this->bookModel->totalPages($search);
        $total      = $this->bookModel->count($search);

        $this->render('books/index.html.twig', [
            'books'       => $books,
            'page'        => $page,
            'totalPages'  => $totalPages,
            'total'       => $total,
            'search'      => $search,
            'sort'        => $sort,
        ]);
    }

    /** GET /books/{id} — Fiche détaillée d'un livre */
    public function show(string $id): void
    {
        $book = $this->bookModel->findById((int) $id);
        if ($book === null) {
            $this->redirect('/');
        }

        // Pagination de la description (par blocs de 500 caractères)
        $descChunks  = [];
        if (!empty($book['description'])) {
            $descChunks = $this->chunkText($book['description'], 500);
        }
        $descPage    = max(1, (int) ($_GET['desc_page'] ?? 1));
        $descPages   = count($descChunks);
        $descContent = $descChunks[min($descPage, $descPages) - 1] ?? '';

        $this->render('books/show.html.twig', [
            'book'        => $book,
            'descContent' => $descContent,
            'descPage'    => $descPage,
            'descPages'   => $descPages,
        ]);
    }

    /** Découpe un texte en morceaux sans couper les mots */
    private function chunkText(string $text, int $size): array
    {
        $chunks = [];
        $words  = explode(' ', $text);
        $chunk  = '';

        foreach ($words as $word) {
            if (strlen($chunk) + strlen($word) + 1 <= $size) {
                $chunk .= ($chunk === '' ? '' : ' ') . $word;
            } else {
                if ($chunk !== '') {
                    $chunks[] = $chunk;
                }
                $chunk = $word;
            }
        }

        if ($chunk !== '') {
            $chunks[] = $chunk;
        }

        return $chunks ?: [''];
    }
}
