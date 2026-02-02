<?php

namespace App\Listeners;

use App\Events\InviteStaffEvent;
use App\Notifications\InviteStaffNotification;

class InviteStaffListener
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
        $event->user->notify(new InviteStaffNotification());
    }
}
