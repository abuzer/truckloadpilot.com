<?php
namespace App\Notifications;
use App\Models\Lead;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;
class NewDispatchLead extends Notification implements ShouldQueue {
 use Queueable;
 public int $tries=3;
 public function __construct(public Lead $lead){}
 public function via(object $notifiable):array{return ['mail'];}
 public function toMail(object $notifiable):MailMessage {
  $mail=(new MailMessage)->subject('New dispatch request #'.$this->lead->id)->greeting('New dispatch request');
  foreach($this->lead->only(['name','phone','email','mc_number','home_base','empty_city','equipment','trucks','contact_pref','source_page','utm_source','utm_medium','utm_campaign']) as $key=>$value) if($value) $mail->line(ucwords(str_replace('_',' ',$key)).': '.$value);
  return $mail;
 }
}
