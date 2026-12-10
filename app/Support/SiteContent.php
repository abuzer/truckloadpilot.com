<?php
namespace App\Support;
use App\Models\Setting;
class SiteContent {
 public static function settings(): array {return Setting::whereNotIn('key',['home_content','contact_content'])->pluck('value','key')->all();}
 public static function resolve(mixed $value,array $settings):mixed {
  if(is_array($value)) return array_map(fn($v)=>self::resolve($v,$settings),$value);
  if(!is_string($value)) return $value;
  foreach($settings as $key=>$setting) $value=str_replace('{{'.$key.'}}',$setting,$value);
  return $value;
 }
 public static function settingContent(string $key):array {return json_decode(Setting::where('key',$key.'_content')->value('value')??'{}',true);}
}
