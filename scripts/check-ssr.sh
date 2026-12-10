#!/usr/bin/env bash
set -euo pipefail
base="${1:-http://127.0.0.1:8097}"
for path in / /reefer-dispatch /loads/dallas-tx /blog/minimum-rate-per-mile /contact; do
  curl --fail --silent --show-error "$base$path" | php -r '
  $html=stream_get_contents(STDIN);$doc=new DOMDocument();@$doc->loadHTML($html);$xp=new DOMXPath($doc);
  if($xp->query("//h1")->length!==1 || strlen($xp->evaluate("string(//main)"))<200) exit(1);
  $json=$xp->evaluate("string(//script[@type=\"application/ld+json\"])");json_decode($json,true,512,JSON_THROW_ON_ERROR);
  echo "SSR OK: ".$xp->evaluate("string(//h1)").PHP_EOL;'
done
