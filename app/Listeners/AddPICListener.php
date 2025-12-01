<?php

namespace App\Listeners;

use App\Events\addPICEvent;
use App\Notifications\AddPICNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class AddPICListener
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
            $user->notify(new AddPICNotification());
        }
    }
}
