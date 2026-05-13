<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('domains', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('name')->unique();
            $table->string('tld')->index();
            $table->decimal('price', 12, 2)->nullable();
            $table->string('currency', 3)->default('USD');
            $table->enum('sale_type', ['bin', 'make_offer', 'auction'])->default('bin')->index();
            $table->enum('status', ['draft', 'active', 'sold', 'paused'])->default('active')->index();
            $table->text('description')->nullable();
            $table->unsignedInteger('views')->default(0);
            $table->boolean('is_featured')->default(false)->index();
            $table->boolean('verified')->default(false);
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
            $table->index(['status', 'is_featured', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('domains');
    }
};
