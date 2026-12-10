<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Post extends Model { protected $guarded = ['id']; protected function casts(): array {return ['body'=>'array', 'howto_steps'=>'array', 'published_at'=>'datetime'];} public function faqs() { return $this->morphMany(Faq::class, 'faqable')->orderBy('sort'); } public function author(){return $this->belongsTo(User::class);} }
