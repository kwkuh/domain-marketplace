@extends('layouts.app')
@section('title', $domain->name . ' is for sale')
@section('description', Str::limit($domain->description ?: "Premium domain {$domain->name} for sale.", 160))

@section('head')
    <meta property="og:title" content="{{ $domain->name }} is for sale">
    <meta property="og:type" content="product">
    <meta property="og:url" content="{{ url()->current() }}">
    @if ($domain->price)
        <meta property="product:price:amount" content="{{ $domain->price }}">
        <meta property="product:price:currency" content="{{ $domain->currency }}">
    @endif
    <link rel="canonical" href="{{ route('domain.show', $domain->name) }}">
    <script type="application/ld+json">
    {!! json_encode([
        '@context' => 'https://schema.org',
        '@type' => 'Product',
        'name' => $domain->name,
        'description' => $domain->description,
        'offers' => $domain->price ? [
            '@type' => 'Offer',
            'price' => (float) $domain->price,
            'priceCurrency' => $domain->currency,
            'availability' => 'https://schema.org/InStock',
        ] : null,
    ], JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR) !!}
    </script>
@endsection

@section('content')
    <div class="grid md:grid-cols-3 gap-8">
        <div class="md:col-span-2">
            <h1 class="text-3xl md:text-5xl font-bold tracking-tight">{{ $domain->name }}</h1>

            <div class="mt-4 flex flex-wrap gap-2">
                @if ($domain->category)
                    <a href="{{ route('category.show', $domain->category) }}"
                       class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                        {{ $domain->category->name }}
                    </a>
                @endif
                @foreach ($domain->tags as $tag)
                    <span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">#{{ $tag->name }}</span>
                @endforeach
                @if ($domain->verified)
                    <span class="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-800">✓ Verified ownership</span>
                @endif
            </div>

            @if ($domain->description)
                <div class="prose prose-slate mt-6 max-w-none whitespace-pre-line">{{ $domain->description }}</div>
            @endif

            @if ($related->isNotEmpty())
                <section class="mt-12">
                    <h2 class="text-lg font-semibold mb-4">Related domains</h2>
                    <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                        @foreach ($related as $d)
                            <x-domain-card :domain="$d" />
                        @endforeach
                    </div>
                </section>
            @endif
        </div>

        <aside class="md:col-span-1">
            <div class="rounded-xl border border-slate-200 bg-white p-5 sticky top-4">
                @if ($domain->price)
                    <div class="text-sm text-slate-500">Buy it now</div>
                    <div class="text-3xl font-bold text-emerald-700">
                        {{ $domain->currency }} {{ number_format((float) $domain->price, 0) }}
                    </div>
                @else
                    <div class="text-sm text-slate-500">Pricing</div>
                    <div class="text-xl font-semibold">Make an offer</div>
                @endif

                <hr class="my-4 border-slate-200">

                <form action="{{ route('domain.offer', $domain->name) }}" method="POST" class="space-y-3">
                    @csrf
                    <h3 class="font-semibold text-slate-900">Make an offer</h3>
                    @error('amount')<p class="text-xs text-red-600">{{ $message }}</p>@enderror
                    <input name="buyer_name" required placeholder="Your name"
                        class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                    <input name="buyer_email" type="email" required placeholder="Email"
                        class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                    <div class="flex items-center gap-2">
                        <span class="text-slate-500 text-sm">{{ $domain->currency }}</span>
                        <input name="amount" type="number" min="1" required placeholder="Offer amount"
                            class="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm">
                    </div>
                    <textarea name="message" rows="3" placeholder="Message (optional)"
                        class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"></textarea>
                    <button class="w-full rounded-lg bg-slate-900 hover:bg-slate-800 text-white py-2 font-medium">
                        Submit offer
                    </button>
                </form>

                @if ($domain->user)
                    <hr class="my-4 border-slate-200">
                    <div class="text-sm text-slate-500">
                        Listed by
                        @if ($domain->user->username)
                            <a href="{{ route('seller.show', $domain->user->username) }}"
                               class="text-slate-900 hover:underline">{{ '@' . $domain->user->username }}</a>
                        @else
                            <span class="text-slate-900">{{ $domain->user->name }}</span>
                        @endif
                    </div>
                @endif
            </div>
        </aside>
    </div>
@endsection
