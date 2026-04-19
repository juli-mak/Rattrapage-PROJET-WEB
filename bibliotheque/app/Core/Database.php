<?php

namespace App\Core;

use PDO;
use PDOException;

/**
 * Classe Database — Singleton PDO
 * Gère la connexion à la base de données via des requêtes préparées.
 */
class Database
{
    private static ?PDO $instance = null;

    private function __construct() {}
    private function __clone() {}

    /**
     * Retourne l'instance PDO unique (Singleton).
     */
    public static function getInstance(): PDO
    {
        if (self::$instance === null) {
            // Chargement du fichier .env depuis la racine du projet
            $envPath = dirname(__DIR__, 2) . '/.env';
            if (file_exists($envPath)) {
                $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
                foreach ($lines as $line) {
                    if (str_starts_with(trim($line), '#')) continue;
                    [$key, $value] = array_map('trim', explode('=', $line, 2));
                    $_ENV[$key] = $value;
                }
            }

            $host    = $_ENV['DB_HOST']    ?? 'localhost';
            $dbname  = $_ENV['DB_NAME']    ?? 'bibliotheque';
            $user    = $_ENV['DB_USER']    ?? 'root';
            $pass    = $_ENV['DB_PASS']    ?? '';
            $charset = $_ENV['DB_CHARSET'] ?? 'utf8mb4';

            $dsn = "mysql:host={$host};dbname={$dbname};charset={$charset}";

            try {
                self::$instance = new PDO($dsn, $user, $pass, [
                    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES   => false,
                ]);
            } catch (PDOException $e) {
                // En production, ne jamais afficher les détails de la connexion
                http_response_code(500);
                exit('Erreur de connexion à la base de données. Veuillez réessayer plus tard.');
            }
        }

        return self::$instance;
    }
}
