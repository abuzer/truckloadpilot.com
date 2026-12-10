<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Market extends Model
{
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return ['is_published' => 'boolean', 'body' => 'array', 'highways' => 'array', 'freight_types' => 'array', 'nearby_market_ids' => 'array'];
    }

    public function faqs()
    {
        return $this->morphMany(Faq::class, 'faqable')->orderBy('sort');
    }
}
