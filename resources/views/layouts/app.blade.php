<!DOCTYPE html>
<html lang="en" class="bg-slate-50">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', config('app.name', 'DomainMarket'))</title>
    <meta name="description" content="@yield('description', 'Self-hosted open-source domain marketplace.')">
    @yield('head')
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen text-slate-900 antialiased">
    <header class="border-b border-slate-200 bg-white">
        <div class="mx-auto max-w-6xl px-4 py-4 flex items-center gap-6">
            <a href="{{ route('home') }}" class="font-bold text-lg tracking-tight">DomainMarket</a>
            <form action="{{ route('search') }}" method="GET" class="flex-1 max-w-xl">
                <input name="q" value="{{ request('q') }}" type="search"
                    placeholder="Search domains, keywords, TLDs…"
                    class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none">
            </form>
            <nav class="text-sm text-slate-600 hidden md:flex gap-4">
                <a href="{{ route('search') }}" class="hover:text-slate-900">Browse</a>
                <a href="/admin" class="hover:text-slate-900">Dashboard</a>
            </nav>
        </div>
    </header>

    @if (session('status'))
        <div class="mx-auto max-w-6xl px-4 mt-4">
            <div class="rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2 text-sm">
                {{ session('status') }}
            </div>
        </div>
    @endif

    <main class="mx-auto max-w-6xl px-4 py-8">
        @yield('content')
    </main>

    <footer class="border-t border-slate-200 bg-white mt-16">
        <div class="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500 flex justify-between">
            <span>&copy; {{ date('Y') }} DomainMarket — open-source domain marketplace</span>
            <span>Built with Laravel</span>
        </div>
    </footer>
</body>
</html>
