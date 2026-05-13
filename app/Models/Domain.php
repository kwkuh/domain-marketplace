<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Domain extends Model
{
    protected $fillable = [
        'user_id', 'category_id', 'name', 'tld', 'price', 'currency',
        'sale_type', 'status', 'description', 'is_featured', 'verified', 'expires_at',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_featured' => 'bool',
        'verified' => 'bool',
        'expires_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::saving(function (Domain $d) {
            $d->name = Str::lower($d->name);
            if (empty($d->tld) && str_contains($d->name, '.')) {
                $d->tld = Str::after($d->name, '.');
            }
        });
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class);
    }

    public function offers(): HasMany
    {
        return $this->hasMany(Offer::class);
    }

    public function getRouteKeyName(): string
    {
        return 'name';
    }

    public function scopeActive(Builder $q): Builder
    {
        return $q->where('status', 'active');
    }

    public function scopeFeatured(Builder $q): Builder
    {
        return $q->where('is_featured', true);
    }

    public function sld(): string
    {
        return Str::before($this->name, '.');
    }

    public function related(int $limit = 6)
    {
        $tagIds = $this->tags()->pluck('tags.id');

        return static::active()
            ->where('id', '!=', $this->id)
            ->where(function ($q) use ($tagIds) {
                $q->where('category_id', $this->category_id)
                    ->orWhere('tld', $this->tld);
                if ($tagIds->isNotEmpty()) {
                    $q->orWhereHas('tags', fn ($t) => $t->whereIn('tags.id', $tagIds));
                }
            })
            ->limit($limit)
            ->get();
    }
}
