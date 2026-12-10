<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LandingPage extends Model
{
    protected $guarded = ['id'];

    protected function casts(): array
    {
        return ['body' => 'array', 'is_published' => 'boolean'];
    }

    public function faqs()
    {
        return $this->morphMany(Faq::class, 'faqable')->orderBy('sort');
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }
}
