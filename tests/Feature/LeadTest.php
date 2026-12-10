<?php

use App\Models\Lead;
use App\Notifications\NewDispatchLead;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Support\Facades\Notification;

beforeEach(function () {
    $this->seed(DatabaseSeeder::class);
    Notification::fake();
});
function leadPayload(): array
{
    return ['name' => 'Test Driver', 'phone' => '+12125550100', 'equipment' => 'Reefer', 'contact_pref' => 'Text', 'source_page' => '/contact', 'utm_source' => 'test', 'utm_campaign' => 'dispatch', 'website' => ''];
}
it('stores a lead and sends a dispatch notification', function () {
    $this->from('/contact')->post('/leads', leadPayload())->assertStatus(303)->assertSessionHas('success', true);
    $this->assertDatabaseHas('leads', ['phone' => '+12125550100', 'utm_source' => 'test', 'source_page' => '/contact', 'status' => 'new']);
    Notification::assertSentOnDemand(NewDispatchLead::class, function ($notification, $channels, $notifiable) {
        return $notifiable->routes['mail'] === 'dispatch@truckloadpilot.com' && $notification->lead->equipment === 'Reefer';
    });
});
it('ignores honeypot submissions', function () {
    $this->post('/leads', [...leadPayload(), 'website' => 'spam'])->assertSessionHas('success', true);
    expect(Lead::count())->toBe(0);
    Notification::assertNothingSent();
});
it('rejects invalid leads', function () {
    $this->post('/leads', [...leadPayload(), 'phone' => 'bad', 'source_page' => 'https://spam.test', 'equipment' => 'spaceship'])->assertSessionHasErrors(['phone', 'source_page', 'equipment']);
    expect(Lead::count())->toBe(0);
});
it('rate limits submissions', function () {
    for ($i = 0; $i < 5; $i++) {
        $this->post('/leads', leadPayload())->assertStatus(303);
    }
    $this->post('/leads', leadPayload())->assertStatus(429);
    expect(Lead::count())->toBe(5);
});
