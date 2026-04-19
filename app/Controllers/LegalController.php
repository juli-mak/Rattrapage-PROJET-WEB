<?php

namespace App\Controllers;

use App\Core\Controller;

class LegalController extends Controller
{
    public function mentions(): void
    {
        $this->render('legal/mentions.html.twig');
    }
}
