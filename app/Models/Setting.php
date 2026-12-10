<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Setting extends Model { protected $guarded = ['id']; protected function casts(): array {return [];} public function faqs() { return $this->morphMany(Faq::class, 'faqable')->orderBy('sort'); } }
