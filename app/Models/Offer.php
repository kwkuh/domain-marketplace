<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Offer extends Model
{
    protected $fillable = [
        'domain_id', 'user_id', 'buyer_name', 'buyer_email',
        'amount', 'currency', 'message', 'status', 'counter_amount', 'ip',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'counter_amount' => 'decimal:2',
    ];

    public function domain(): BelongsTo
    {
        return $this->belongsTo(Domain::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
