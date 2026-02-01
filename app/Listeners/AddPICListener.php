<?php

namespace App\Listeners;

use App\Events\addPICEvent;
use App\Notifications\AddPICNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\RateLimiter;

class AddPICListener implements ShouldQueue
{
    /**
     * Create the event listener.
     */
    public function __construct() {}

    /**
     * Handle the event.
     */
    public function handle(addPICEvent $event): void
    {
        $user = $event->user;
        if ($user) {
            RateLimiter::attempt('resend-mail' . $user->id, 2, function () use ($user) {
                $user->notify(new AddPICNotification());
            }, 1);
        }
    }
}
