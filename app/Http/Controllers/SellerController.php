<?php

namespace App\Http\Controllers;

use App\Models\User;

class SellerController extends Controller
{
    public function show(string $username)
    {
        $seller = User::where('username', $username)->firstOrFail();

        $domains = $seller->domains()->where('status', 'active')
            ->latest()->paginate(24);

        return view('seller', compact('seller', 'domains'));
    }
}
