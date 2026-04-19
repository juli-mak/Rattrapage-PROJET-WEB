<?php

namespace App\Core;

use Twig\Environment;
use Twig\Loader\FilesystemLoader;
use Twig\TwigFunction;

/**
 * Contrôleur de base — Fournit le moteur Twig et les helpers communs.
 */
abstract class Controller
{
    protected Environment $twig;

    public function __construct()
    {
        $templatePath = dirname(__DIR__, 2) . '/templates';
        $loader = new FilesystemLoader($templatePath);

        $this->twig = new Environment($loader, [
            'cache'       => false, // Mettre un chemin en production : dirname(__DIR__, 2) . '/cache/twig'
            'auto_reload' => true,
            'debug'       => true,
        ]);

        // Variables globales disponibles dans tous les templates
        $this->twig->addGlobal('session', [
            'isLoggedIn' => Session::isLoggedIn(),
            'isAdmin'    => Session::isAdmin(),
            'userName'   => Session::userName(),
            'userId'     => Session::userId(),
        ]);

        // Fonction Twig pour générer les tokens CSRF
        $this->twig->addFunction(new TwigFunction('csrf_field', function () {
            $token = Session::generateCsrf();
            return '<input type="hidden" name="_csrf_token" value="' . htmlspecialchars($token) . '">';
        }, ['is_safe' => ['html']]));

        // Fonction Twig pour lire les flash messages
        $this->twig->addFunction(new TwigFunction('flash', function (string $key) {
            return Session::getFlash($key);
        }));

        // Fonction Twig pour construire les URLs
        $this->twig->addFunction(new TwigFunction('url', function (string $path) {
            return '/' . ltrim($path, '/');
        }));
    }

    /**
     * Rend un template Twig avec les variables données.
     */
    protected function render(string $template, array $data = []): void
    {
        echo $this->twig->render($template, $data);
    }

    /**
     * Redirige vers une URL.
     */
    protected function redirect(string $url): void
    {
        header('Location: ' . $url);
        exit;
    }

    /**
     * Vérifie que l'utilisateur est connecté, sinon redirige vers /login.
     */
    protected function requireAuth(): void
    {
        if (!Session::isLoggedIn()) {
            Session::flash('error', 'Vous devez être connecté pour accéder à cette page.');
            $this->redirect('/login');
        }
    }

    /**
     * Vérifie que l'utilisateur est administrateur, sinon redirige vers /.
     */
    protected function requireAdmin(): void
    {
        $this->requireAuth();
        if (!Session::isAdmin()) {
            Session::flash('error', 'Accès refusé : vous n\'avez pas les droits nécessaires.');
            $this->redirect('/');
        }
    }

    /**
     * Valide le token CSRF d'une requête POST.
     */
    protected function validateCsrf(): void
    {
        $token = $_POST['_csrf_token'] ?? '';
        if (!Session::validateCsrf($token)) {
            http_response_code(403);
            exit('Requête invalide (token CSRF manquant ou incorrect).');
        }
    }
}
