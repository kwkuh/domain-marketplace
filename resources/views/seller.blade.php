@extends('layouts.app')
@section('title', '@' . $seller->username . ' — domain portfolio')

@section('content')
    <header class="rounded-xl border border-slate-200 bg-white p-6 mb-6">
        <h1 class="text-2xl font-bold">{{ $seller->name }}</h1>
        <p class="text-slate-500">{{ '@' . $seller->username }}</p>
        @if ($seller->bio)
            <p class="mt-3 text-slate-700">{{ $seller->bio }}</p>
        @endif
        <p class="mt-3 text-sm text-slate-500">{{ $domains->total() }} domain(s) for sale</p>
    </header>

    @if ($domains->isEmpty())
        <p class="text-slate-500">No active listings.</p>
    @else
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            @foreach ($domains as $domain)
                <x-domain-card :domain="$domain" />
            @endforeach
        </div>
        <div class="mt-6">{{ $domains->links() }}</div>
    @endif
@endsection
