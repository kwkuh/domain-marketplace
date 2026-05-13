<?php

namespace App\Http\Controllers;

use App\Models\Domain;
use Illuminate\Http\Request;

class OfferController extends Controller
{
    public function store(Request $request, string $name)
    {
        $domain = Domain::active()->where('name', strtolower($name))->firstOrFail();

        $data = $request->validate([
            'buyer_name' => 'required|string|max:100',
            'buyer_email' => 'required|email|max:150',
            'amount' => 'required|numeric|min:1|max:99999999',
            'message' => 'nullable|string|max:2000',
        ]);

        $domain->offers()->create([
            ...$data,
            'currency' => $domain->currency,
            'user_id' => $request->user()?->id,
            'ip' => $request->ip(),
        ]);

        return back()->with('status', 'Offer submitted. The seller will get back to you.');
    }
}
