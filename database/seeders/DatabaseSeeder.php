<?php

namespace Database\Seeders;

use App\Models\Market;
use App\Models\Post;
use App\Models\Service;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        foreach (['phone' => env('DISPATCH_PHONE', '(000) 000-0000'), 'phone_uri' => env('DISPATCH_PHONE_URI', '+10000000000'), 'whatsapp' => env('DISPATCH_WHATSAPP', '10000000000'), 'email' => env('DISPATCH_EMAIL', 'dispatch@truckloadpilot.com'), 'commission_rate' => '8', 'hours' => '24 hours, 7 days a week', 'opening_hours' => 'Mo-Su 00:00-23:59', 'office_hours' => 'Mon–Fri, 8am–6pm CT', 'google_verification' => '', 'bing_verification' => ''] as $k => $v) {
            Setting::firstOrCreate(['key' => $k], ['value' => $v]);
        }
        $content = fn ($key) => json_decode(file_get_contents(database_path("content/$key.json")), true);
        $service = Service::firstOrCreate(['slug' => 'reefer'], ['equipment' => 'Reefer', 'title' => 'Reefer Dispatch Service', 'h1' => 'Reefer dispatch service for owner-operators', 'answer_sentence' => 'Reefer dispatch is a service that finds refrigerated loads, negotiates rates and confirms temperatures and appointments for your truck.', 'meta_title' => 'Reefer Dispatch for Owner-Operators | TruckLoad Pilot', 'meta_description' => 'Refrigerated load search, rate negotiation and appointment checks. Flat commission, no contract. Call a real reefer dispatcher 24/7.', 'body' => $content('service')]);
        $market = Market::firstOrCreate(['slug' => 'dallas-tx'], ['city' => 'Dallas', 'state' => 'TX', 'title' => 'Truck loads from Dallas, TX', 'h1' => 'Truck loads from Dallas, TX', 'intro' => 'TruckLoad Pilot is a truck dispatch service for owner-operators out of Dallas–Fort Worth, one of the largest freight hubs in the U.S. Tell us you’re empty in DFW and a dispatcher will send load options.', 'highways' => ['I-35', 'I-20', 'I-30', 'I-45'], 'freight_types' => ['Retail and e-commerce', 'Consumer goods', 'Food and beverage', 'Building materials', 'Manufactured parts'], 'body' => $content('market'), 'meta_title' => 'Truck Loads from Dallas, TX | TruckLoad Pilot', 'meta_description' => 'Empty in Dallas–Fort Worth? Get load options from a real dispatcher. DFW freight, local highways and outbound lanes for owner-operators.']);
        $post = Post::firstOrCreate(['slug' => 'minimum-rate-per-mile'], ['title' => 'How to calculate your minimum rate per mile', 'excerpt' => 'Minimum rate per mile is your fixed and variable costs divided by total miles, plus your profit target. Include deadhead when you set your floor.', 'body' => $content('post'), 'author_name' => 'TruckLoad Pilot dispatch team', 'author_role' => 'Dispatch operations', 'howto_steps' => [['name' => 'Add up your fixed costs', 'text' => 'Total monthly truck payments, insurance, permits and subscriptions.'], ['name' => 'Add up your variable costs', 'text' => 'Add fuel, tires, maintenance and tolls.'], ['name' => 'Divide by total miles', 'text' => 'Divide total costs by loaded and empty miles.'], ['name' => 'Add your profit margin', 'text' => 'Add your target profit per mile to your cost per mile.']], 'published_at' => '2026-12-10 00:00:00', 'meta_title' => 'Calculate Your Minimum Rate Per Mile | TruckLoad Pilot', 'meta_description' => 'Work out your minimum rate per mile using fixed costs, variable costs and deadhead. A practical owner-operator guide with a worked example.']);
        $home = Setting::firstOrCreate(['key' => 'home_content'], ['value' => json_encode($content('home'))]);
        Setting::firstOrCreate(['key' => 'contact_content'], ['value' => json_encode($content('contact'))]);
        foreach ([[$service, $content('service')], [$market, $content('market')], [$home, $content('home')]] as [$model,$data]) {
            foreach ($data['faqs'] ?? [] as $i => $faq) {
                $model->faqs()->firstOrCreate(['question' => $faq['q']], ['answer' => $faq['a'], 'sort' => $i]);
            }
        }
    }
}
