<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DomainController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OfferController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\SellerController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/search', SearchController::class)->name('search');
Route::get('/category/{category:slug}', [CategoryController::class, 'show'])->name('category.show');
Route::get('/seller/{username}', [SellerController::class, 'show'])->name('seller.show');
Route::get('/domain/{name}', [DomainController::class, 'show'])
    ->where('name', '[A-Za-z0-9\-\.]+')
    ->name('domain.show');
Route::post('/domain/{name}/offer', [OfferController::class, 'store'])
    ->where('name', '[A-Za-z0-9\-\.]+')
    ->name('domain.offer');
