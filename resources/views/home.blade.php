@extends('layouts.app')
@section('title', 'Domain Marketplace — buy and sell premium domains')

@section('content')
    <section class="rounded-2xl bg-slate-900 text-white p-10 mb-10">
        <h1 class="text-3xl md:text-4xl font-bold">Buy and sell premium domains.</h1>
        <p class="mt-2 text-slate-300 max-w-2xl">
            Open-source, self-hosted marketplace for domain investors and brokers.
            No commission. No vendor lock-in.
        </p>
        <form action="{{ route('search') }}" method="GET" class="mt-6 flex gap-2 max-w-xl">
            <input name="q" type="search" placeholder="e.g. cloud, fintech, .ai"
                class="flex-1 rounded-lg px-3 py-2 text-slate-900">
            <button class="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2 font-medium">
                Search
            </button>
        </form>
    </section>

    @if ($featured->isNotEmpty())
        <section class="mb-10">
            <div class="flex items-baseline justify-between mb-4">
                <h2 class="text-xl font-semibold">Featured</h2>
                <a href="{{ route('search') }}" class="text-sm text-slate-600 hover:text-slate-900">Browse all →</a>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                @foreach ($featured as $domain)
                    <x-domain-card :domain="$domain" />
                @endforeach
            </div>
        </section>
    @endif

    @if ($categories->isNotEmpty())
        <section class="mb-10">
            <h2 class="text-xl font-semibold mb-4">Categories</h2>
            <div class="flex flex-wrap gap-2">
                @foreach ($categories as $c)
                    <a href="{{ route('category.show', $c) }}"
                       class="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm hover:border-slate-400">
                        {{ $c->name }} <span class="text-slate-400">({{ $c->domains_count }})</span>
                    </a>
                @endforeach
            </div>
        </section>
    @endif

    <section>
        <div class="flex items-baseline justify-between mb-4">
            <h2 class="text-xl font-semibold">Latest listings</h2>
        </div>
        @if ($latest->isEmpty())
            <p class="text-slate-500 text-sm">No domains listed yet. Sign in to the dashboard to add one.</p>
        @else
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                @foreach ($latest as $domain)
                    <x-domain-card :domain="$domain" />
                @endforeach
            </div>
        @endif
    </section>
@endsection
