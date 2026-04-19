<?php

namespace App\Controllers;

use App\Core\Controller;
use App\Core\Session;
use App\Models\User;

/**
 * AuthController — Gère l'inscription, la connexion et la déconnexion.
 */
class AuthController extends Controller
{
    private User $userModel;

    public function __construct()
    {
        parent::__construct();
        $this->userModel = new User();
    }

    // ── Formulaire de connexion ────────────────────────────────

    public function loginForm(): void
    {
        if (Session::isLoggedIn()) {
            $this->redirect('/');
        }
        $this->render('auth/login.html.twig');
    }

    public function login(): void
    {
        $this->validateCsrf();

        $email    = trim($_POST['email']    ?? '');
        $password = trim($_POST['password'] ?? '');
        $errors   = [];

        if (empty($email) || empty($password)) {
            $errors[] = 'Veuillez remplir tous les champs.';
        } else {
            $user = $this->userModel->verifyPassword($email, $password);
            if ($user === null) {
                $errors[] = 'Email ou mot de passe incorrect.';
            } else {
                // Connexion réussie
                Session::regenerate();
                Session::set('user_id',   $user['id']);
                Session::set('user_name', $user['username']);
                Session::set('user_role', $user['role']);
                Session::flash('success', 'Bienvenue, ' . htmlspecialchars($user['username']) . ' !');
                $this->redirect('/');
                return;
            }
        }

        $this->render('auth/login.html.twig', [
            'errors' => $errors,
            'email'  => htmlspecialchars($email),
        ]);
    }

    // ── Formulaire d'inscription ───────────────────────────────

    public function registerForm(): void
    {
        if (Session::isLoggedIn()) {
            $this->redirect('/');
        }
        $this->render('auth/register.html.twig');
    }

    public function register(): void
    {
        $this->validateCsrf();

        $username  = trim($_POST['username']  ?? '');
        $email     = trim($_POST['email']     ?? '');
        $password  = trim($_POST['password']  ?? '');
        $password2 = trim($_POST['password2'] ?? '');
        $errors    = [];

        // Validation
        if (empty($username) || empty($email) || empty($password) || empty($password2)) {
            $errors[] = 'Tous les champs sont obligatoires.';
        }
        if (!empty($username) && (strlen($username) < 3 || strlen($username) > 50)) {
            $errors[] = 'Le nom d\'utilisateur doit contenir entre 3 et 50 caractères.';
        }
        if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors[] = 'L\'adresse email n\'est pas valide.';
        }
        if (!empty($password) && strlen($password) < 8) {
            $errors[] = 'Le mot de passe doit contenir au moins 8 caractères.';
        }
        if ($password !== $password2) {
            $errors[] = 'Les mots de passe ne correspondent pas.';
        }
        if (empty($errors) && $this->userModel->emailExists($email)) {
            $errors[] = 'Cette adresse email est déjà utilisée.';
        }
        if (empty($errors) && $this->userModel->usernameExists($username)) {
            $errors[] = 'Ce nom d\'utilisateur est déjà pris.';
        }

        if (!empty($errors)) {
            $this->render('auth/register.html.twig', [
                'errors'   => $errors,
                'username' => htmlspecialchars($username),
                'email'    => htmlspecialchars($email),
            ]);
            return;
        }

        $this->userModel->create($username, $email, $password);
        Session::flash('success', 'Compte créé avec succès ! Vous pouvez maintenant vous connecter.');
        $this->redirect('/login');
    }

    // ── Déconnexion ────────────────────────────────────────────

    public function logout(): void
    {
        Session::destroy();
        Session::start();
        Session::flash('success', 'Vous avez été déconnecté.');
        $this->redirect('/login');
    }
}
