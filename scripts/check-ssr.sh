#!/usr/bin/env bash
set -euo pipefail
base="${1:-http://127.0.0.1:8097}"
page_file="$(mktemp)"
sitemap_file="$(mktemp)"
paths_file="$(mktemp)"
trap 'rm -f "$page_file" "$sitemap_file" "$paths_file"' EXIT
curl --fail --silent --show-error --max-time 20 "${base%/}/sitemap.xml" -o "$sitemap_file"
php -r '
$doc=new DOMDocument();
if(!@$doc->load($argv[1])){fwrite(STDERR,"Cannot parse sitemap.\n");exit(1);}
$paths=[];
foreach($doc->getElementsByTagName("loc") as $loc){$path=parse_url($loc->textContent,PHP_URL_PATH)?:"/";if(str_starts_with($path,"/"))$paths[$path]=true;}
if(!$paths){fwrite(STDERR,"Sitemap contains no public URLs.\n");exit(1);}
echo implode(PHP_EOL,array_keys($paths)).PHP_EOL;' "$sitemap_file" > "$paths_file"
while IFS= read -r path; do
  if ! curl --fail --silent --show-error --max-time 20 "${base%/}$path" -o "$page_file"; then
    printf 'SSR check failed: %s%s could not be fetched. HTML was not parsed.\n' "${base%/}" "$path" >&2
    exit 1
  fi
  php -r '
  $html=file_get_contents($argv[1]);
  if(trim($html)===""){fwrite(STDERR,"SSR check failed: response body is empty.\n");exit(1);}
  $doc=new DOMDocument();@$doc->loadHTML($html);$xp=new DOMXPath($doc);
  if($xp->query("//h1")->length!==1 || strlen($xp->evaluate("string(//main)"))<200){fwrite(STDERR,"SSR check failed: rendered H1 or body copy is missing.\n");exit(1);}
  try {
    $json=$xp->evaluate("string(//script[@type=\"application/ld+json\"])");
    $schema=json_decode($json,true,512,JSON_THROW_ON_ERROR);
    if(empty($schema["@graph"])) throw new RuntimeException("JSON-LD graph is missing");
  } catch(Throwable $e){fwrite(STDERR,"SSR check failed: ".$e->getMessage()."\n");exit(1);}
  echo "SSR OK: ".$xp->evaluate("string(//h1)").PHP_EOL;' "$page_file"
done < "$paths_file"
