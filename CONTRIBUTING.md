# Contributing to DomainMarket

Thanks for your interest! This project is small enough that one good PR can meaningfully move it forward.

## Project philosophy

Before you propose a change, please read these. They explain *why* certain things are the way they are.

1. **Self-hostable on a $5 VPS.** No required SaaS, no paid APIs, no GPU dependencies. Anything that breaks this needs a damn good reason.
2. **No AI in the hot path.** AI is fine as an *optional* add-on (e.g., a description generator), never as a runtime dependency. The related-domain engine works on tags + TLD + category similarity by design.
3. **SEO-first.** Server-rendered Blade. If a feature only works with JS hydration, it needs a no-JS fallback.
4. **Boring tech wins.** Laravel, Blade, Livewire, Filament, Tailwind. We don't add Inertia, React, or a separate API layer unless there's a concrete user need.
5. **Migrations are forward-only in production.** Don't ship destructive `down()` paths that lose data.

## Ground rules

- One PR per concern. Don't bundle a refactor with a feature.
- Match the existing code style (Laravel Pint, PSR-12).
- Tests for new features that touch business logic (offers, search, related-domain ranking).
- Update the README's roadmap when you ship a roadmap item.
- Don't break the seeder. `php artisan migrate:fresh --seed` must work on a clean clone.

## Local setup

```bash
git clone https://github.com/kwkuh/domain-marketplace.git
cd domain-marketplace
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
npm run build
php artisan serve
```

## Running tests & linting

```bash
php artisan test               # PHPUnit / Pest
./vendor/bin/pint              # code style
```

## Submitting a PR

1. Fork the repo, create a branch off `main`.
2. Make your change. Keep commits focused.
3. Run tests + Pint.
4. Open a PR with a clear description of *what* and *why*. Screenshots if it touches the UI.
5. Be patient — this is a side project, not a job.

## What we'll politely decline

- Adding a required external API (paid or free-but-flaky).
- Switching to a JS framework on the front end.
- Adding "AI-powered" features that require API keys to function.
- Adding commission to the core (it's planned for an *optional* multi-vendor mode in v1.0).
- Removing the option to self-host.

## Code of Conduct

Be kind. Disagree on technical merits, not personalities. Harassment, dismissiveness, or bad-faith engagement gets you blocked.
