<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use App\Notifications\NewDispatchLead;
use App\Support\SiteContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class LeadController extends Controller
{
    public function store(Request $request)
    {
        if ($request->filled('website')) {
            return back()->with('success', true);
        }
        $data = $request->validate(['name' => 'nullable|string|max:120', 'phone' => ['required', 'string', 'max:40', 'regex:/^\\+?[0-9() .-]{7,40}$/'], 'email' => 'nullable|email|max:254', 'mc_number' => 'nullable|string|max:40', 'home_base' => 'nullable|string|max:180', 'empty_city' => 'nullable|string|max:180', 'equipment' => 'required|in:Dry van,Reefer,Flatbed,Power only,Box truck,Hotshot,Other', 'trucks' => 'nullable|in:1,2–5,6–25,25+', 'contact_pref' => 'required|in:Call,Text,WhatsApp', 'source_page' => 'required|string|max:255|starts_with:/', 'utm_source' => 'nullable|string|max:255', 'utm_medium' => 'nullable|string|max:255', 'utm_campaign' => 'nullable|string|max:255', 'utm_term' => 'nullable|string|max:255', 'utm_content' => 'nullable|string|max:255']);
        $lead = Lead::create($data);
        Notification::route('mail', SiteContent::settings()['email'])->notify((new NewDispatchLead($lead))->afterCommit());

        return back(303)->with('success', true);
    }
}
