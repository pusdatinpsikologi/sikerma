<?php

namespace App\Listeners;

use App\Events\InviteStaffEvent;
use App\Notifications\InviteStaffNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\RateLimiter;

class InviteStaffListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(InviteStaffEvent $event): void
    {
        RateLimiter::attempt('resend-mail:invite-staff' . $event->user->id, 2, function () use ($event) {
            $event->user->notify(new InviteStaffNotification());
        }, 1);
    }
}
