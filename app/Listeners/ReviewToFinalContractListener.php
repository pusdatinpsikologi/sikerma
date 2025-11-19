<?php

namespace App\Listeners;

use App\Events\ReviewToFinalContractEvent;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class ReviewToFinalContractListener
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
    public function handle(ReviewToFinalContractEvent $event): void
    {
        // $executor = $event->contract->proposal
    }
}
