<?php

namespace App\Core;

/**
 * Classe Router — Dispatche les requêtes HTTP vers les bons contrôleurs.
 */
class Router
{
    private array $routes = [];

    /** Enregistre une route GET */
    public function get(string $path, string $controller, string $method): void
    {
        $this->routes[] = [
            'method'     => 'GET',
            'path'       => $path,
            'controller' => $controller,
            'action'     => $method,
        ];
    }

    /** Enregistre une route POST */
    public function post(string $path, string $controller, string $method): void
    {
        $this->routes[] = [
            'method'     => 'POST',
            'path'       => $path,
            'controller' => $controller,
            'action'     => $method,
        ];
    }

    /**
     * Analyse l'URL courante et appelle le bon contrôleur/méthode.
     * Supporte les paramètres dynamiques : /books/{id}
     */
    public function dispatch(): void
    {
        $requestMethod = $_SERVER['REQUEST_METHOD'];
        $requestUri    = strtok($_SERVER['REQUEST_URI'], '?');
        // Retirer le préfixe du sous-dossier si l'app n'est pas à la racine
        $basePath = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/');
        $requestUri = '/' . ltrim(substr($requestUri, strlen($basePath)), '/');

        foreach ($this->routes as $route) {
            if ($route['method'] !== $requestMethod) {
                continue;
            }

            $pattern = $this->buildPattern($route['path']);

            if (preg_match($pattern, $requestUri, $matches)) {
                // Supprimer la correspondance complète, garder les groupes nommés
                array_shift($matches);
                $params = array_filter($matches, fn($k) => !is_int($k), ARRAY_FILTER_USE_KEY);

                $controllerClass = 'App\\Controllers\\' . $route['controller'];
                $controller = new $controllerClass();
                $controller->{$route['action']}(...array_values($params));
                return;
            }
        }

        // Aucune route trouvée → 404
        http_response_code(404);
        // Tenter d'afficher une vue 404 si disponible
        $notFoundController = new \App\Controllers\ErrorController();
        $notFoundController->notFound();
    }

    /** Convertit un chemin en pattern regex (ex: /books/{id} → /books/(?P<id>\d+)) */
    private function buildPattern(string $path): string
    {
        $pattern = preg_replace('/\{(\w+)\}/', '(?P<$1>[^/]+)', $path);
        return '#^' . $pattern . '$#';
    }
}
