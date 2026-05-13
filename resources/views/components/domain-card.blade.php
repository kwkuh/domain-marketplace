@props(['domain'])
<a href="{{ route('domain.show', $domain->name) }}"
   class="block rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 hover:shadow-sm transition">
    <div class="font-semibold text-slate-900 truncate">{{ $domain->name }}</div>
    <div class="mt-2 flex items-center justify-between">
        @if ($domain->price)
            <span class="text-emerald-700 font-medium">
                {{ $domain->currency }} {{ number_format((float) $domain->price, 0) }}
            </span>
        @else
            <span class="text-slate-500 text-sm">Make offer</span>
        @endif
        @if ($domain->category)
            <span class="text-xs text-slate-500">{{ $domain->category->name }}</span>
        @endif
    </div>
</a>
