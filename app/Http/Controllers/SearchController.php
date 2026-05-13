<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Domain;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function __invoke(Request $request)
    {
        $q = trim((string) $request->query('q', ''));
        $tld = $request->query('tld');
        $categoryId = $request->query('category');
        $min = $request->query('min');
        $max = $request->query('max');
        $sort = $request->query('sort', 'newest');

        $query = Domain::active()->with(['category']);

        if ($q !== '') {
            $query->where(function ($qb) use ($q) {
                $qb->where('name', 'like', "%{$q}%")
                    ->orWhere('description', 'like', "%{$q}%");
            });
        }
        if ($tld) {
            $query->where('tld', ltrim((string) $tld, '.'));
        }
        if ($categoryId) {
            $query->where('category_id', $categoryId);
        }
        if (is_numeric($min)) {
            $query->where('price', '>=', $min);
        }
        if (is_numeric($max)) {
            $query->where('price', '<=', $max);
        }

        match ($sort) {
            'price_asc' => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            'popular' => $query->orderByDesc('views'),
            default => $query->latest(),
        };

        return view('search', [
            'results' => $query->paginate(24)->withQueryString(),
            'q' => $q,
            'categories' => Category::orderBy('name')->get(),
            'filters' => compact('tld', 'categoryId', 'min', 'max', 'sort'),
        ]);
    }
}
