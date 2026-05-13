<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Domain;

class HomeController extends Controller
{
    public function __invoke()
    {
        return view('home', [
            'featured' => Domain::active()->featured()->latest()->limit(8)->get(),
            'latest' => Domain::active()->latest()->limit(12)->get(),
            'categories' => Category::withCount(['domains' => fn ($q) => $q->where('status', 'active')])
                ->orderByDesc('domains_count')->limit(12)->get(),
        ]);
    }
}
