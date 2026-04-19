<?php

declare(strict_types=1);

// ── Autoload Composer ─────────────────────────────────────────
require_once dirname(__DIR__) . '/vendor/autoload.php';

// ── Session ───────────────────────────────────────────────────
use App\Core\Session;
use App\Core\Router;

Session::start();

// ── Routeur ───────────────────────────────────────────────────
$router = new Router();

// Pages publiques
$router->get('/',                 'BookController',  'index');
$router->get('/books/{id}',       'BookController',  'show');

// Authentification
$router->get('/login',            'AuthController',  'loginForm');
$router->post('/login',           'AuthController',  'login');
$router->get('/register',         'AuthController',  'registerForm');
$router->post('/register',        'AuthController',  'register');
$router->get('/logout',           'AuthController',  'logout');

// Administration (protégé par requireAdmin dans le contrôleur)
$router->get('/admin/books/new',          'AdminController', 'createForm');
$router->post('/admin/books/new',         'AdminController', 'create');
$router->get('/admin/books/{id}/edit',    'AdminController', 'editForm');
$router->post('/admin/books/{id}/edit',   'AdminController', 'edit');
$router->post('/admin/books/{id}/delete', 'AdminController', 'delete');

// Mentions légales
$router->get('/mentions-legales',  'LegalController', 'mentions');

// ── Dispatch ──────────────────────────────────────────────────
$router->dispatch();
