@extends('layouts.app')
@section('title', $category->name . ' domains for sale')
@section('description', $category->description ?: "Browse {$category->name} domains for sale.")

@section('content')
    <header class="mb-6">
        <h1 class="text-3xl font-bold">{{ $category->name }}</h1>
        @if ($category->description)
            <p class="mt-2 text-slate-600">{{ $category->description }}</p>
        @endif
        <p class="mt-3 text-sm text-slate-500">{{ $domains->total() }} domain(s)</p>
    </header>

    @if ($domains->isEmpty())
        <p class="text-slate-500">No domains in this category yet.</p>
    @else
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            @foreach ($domains as $domain)
                <x-domain-card :domain="$domain" />
            @endforeach
        </div>
        <div class="mt-6">{{ $domains->links() }}</div>
    @endif
@endsection
