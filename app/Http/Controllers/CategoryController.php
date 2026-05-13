<?php

namespace App\Http\Controllers;

use App\Models\Category;

class CategoryController extends Controller
{
    public function show(Category $category)
    {
        $domains = $category->domains()->where('status', 'active')
            ->latest()->paginate(24);

        return view('category', compact('category', 'domains'));
    }
}
