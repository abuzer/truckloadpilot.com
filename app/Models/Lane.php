<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Lane extends Model { protected $guarded = ['id']; protected function casts(): array {return ['highways'=>'array'];}  public function fromMarket(){return $this->belongsTo(Market::class,'from_market_id');} public function toMarket(){return $this->belongsTo(Market::class,'to_market_id');} }
