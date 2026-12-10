<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Service extends Model { protected $guarded = ['id']; protected function casts(): array {return ['body'=>'array'];} public function faqs() { return $this->morphMany(Faq::class, 'faqable')->orderBy('sort'); } }
