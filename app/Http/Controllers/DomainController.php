<?php

namespace App\Http\Controllers;

use App\Models\Domain;

class DomainController extends Controller
{
    public function show(string $name)
    {
        $domain = Domain::with(['user', 'category', 'tags'])
            ->where('name', strtolower($name))
            ->firstOrFail();

        $domain->increment('views');

        return view('domain', [
            'domain' => $domain,
            'related' => $domain->related(6),
        ]);
    }
}
