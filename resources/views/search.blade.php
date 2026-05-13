@extends('layouts.app')
@section('title', $q ? "Search: {$q}" : 'Browse domains')

@section('content')
    <form action="{{ route('search') }}" method="GET"
          class="rounded-xl border border-slate-200 bg-white p-4 mb-6 grid grid-cols-2 md:grid-cols-6 gap-3">
        <input name="q" value="{{ $q }}" placeholder="Keyword"
            class="md:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
        <select name="category" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option value="">All categories</option>
            @foreach ($categories as $c)
                <option value="{{ $c->id }}" @selected((string)$filters['categoryId'] === (string)$c->id)>{{ $c->name }}</option>
            @endforeach
        </select>
        <input name="tld" value="{{ $filters['tld'] }}" placeholder="TLD (e.g. com)"
            class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
        <input name="min" value="{{ $filters['min'] }}" type="number" placeholder="Min $"
            class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
        <input name="max" value="{{ $filters['max'] }}" type="number" placeholder="Max $"
            class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
        <select name="sort" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
            @foreach (['newest' => 'Newest', 'price_asc' => 'Price ↑', 'price_desc' => 'Price ↓', 'popular' => 'Most viewed'] as $k => $v)
                <option value="{{ $k }}" @selected($filters['sort'] === $k)>{{ $v }}</option>
            @endforeach
        </select>
        <button class="md:col-span-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm py-2">
            Filter
        </button>
    </form>

    <p class="text-sm text-slate-500 mb-4">{{ $results->total() }} domain(s)</p>

    @if ($results->isEmpty())
        <p class="text-slate-500">No domains match those filters.</p>
    @else
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            @foreach ($results as $domain)
                <x-domain-card :domain="$domain" />
            @endforeach
        </div>
        <div class="mt-6">{{ $results->links() }}</div>
    @endif
@endsection
