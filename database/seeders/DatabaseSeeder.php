<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Domain;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin',
                'username' => 'admin',
                'bio' => 'Domain investor since 2014. Brandable .com and .ai specialist.',
                'password' => Hash::make('password'),
            ],
        );

        $cats = collect([
            ['Startup', 'Brandable names for venture-funded startups.'],
            ['Finance', 'Domains for fintech, banking, and investment products.'],
            ['Tech', 'Generic tech and SaaS-friendly names.'],
            ['Crypto', 'Web3, blockchain, and DeFi-ready domains.'],
            ['Geo', 'City and region-specific domains.'],
            ['Ecommerce', 'Shop, store, and retail-oriented domains.'],
            ['Brandable', 'Short, memorable, invented words.'],
            ['AI', 'AI, ML, and agent product names.'],
        ])->map(fn ($r) => Category::firstOrCreate(['name' => $r[0]], ['description' => $r[1]]));

        $tags = collect(['short', 'premium', 'oneword', 'numeric', 'brandable', 'ai', 'web3'])
            ->map(fn ($n) => Tag::firstOrCreate(['name' => $n]));

        $samples = [
            ['startuphub.com', 2500, 'Startup', ['brandable', 'premium']],
            ['cloudfront.ai', 9000, 'AI', ['ai', 'premium']],
            ['fintrek.io', 1800, 'Finance', ['brandable']],
            ['cryptolane.xyz', 600, 'Crypto', ['web3']],
            ['shopkit.co', 1200, 'Ecommerce', ['brandable']],
            ['jakarta.dev', 750, 'Geo', ['short']],
            ['nodebase.com', 4200, 'Tech', ['premium', 'oneword']],
            ['payful.app', 950, 'Finance', ['brandable']],
            ['agentic.ai', 12000, 'AI', ['ai', 'premium']],
            ['lobsterclaw.io', 350, 'Brandable', ['brandable']],
        ];

        foreach ($samples as [$name, $price, $catName, $tagNames]) {
            $d = Domain::updateOrCreate(
                ['name' => $name],
                [
                    'user_id' => $admin->id,
                    'category_id' => $cats->firstWhere('name', $catName)?->id,
                    'price' => $price,
                    'currency' => 'USD',
                    'sale_type' => 'bin',
                    'status' => 'active',
                    'is_featured' => $price >= 2000,
                    'description' => "Premium {$catName} domain. Short, memorable, and brandable.",
                    'tld' => substr(strrchr($name, '.'), 1),
                ]
            );
            $tagIds = $tags->whereIn('name', $tagNames)->pluck('id');
            $d->tags()->sync($tagIds);
        }
    }
}
