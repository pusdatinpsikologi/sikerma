<?php

use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\HandleKeycloakRefreshToken;
use App\Jobs\CanceledProposalAutomatically;
use App\Jobs\ChangeActivityStatusToLate;
use App\Jobs\ChangeActivityStatusToOngoing;
use App\Jobs\ChangeContractStatusToEnded;
use App\Jobs\SendActivityDeadline;
use App\Jobs\SendActivityDeadlineAfter;
use App\Jobs\SendActivityDeadlineAfterForAppNotif;
use App\Jobs\SendContractDeadline;
use App\Jobs\SendContractDeadlineAfter;
use App\Jobs\SendContractDeadlineAfterForAppNotif;
use App\Jobs\SendContractEnded;
use App\Jobs\SendPaymentDeadline;
use App\Jobs\SendPaymentDeadlineAfter;
use App\Jobs\SendPaymentDeadlineAfterForAppNotif;
use App\Jobs\SendProposalDeadline;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        $middleware->web(append: [
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->alias([
            'keycloak-refresh-token' => HandleKeycloakRefreshToken::class,
        ]);
    })
    ->withSchedule(function (Schedule $schedule) {

        // DAILY
        // send email notification for proposal deadline H-3, H-2, H-1, H
        $schedule->job(new SendProposalDeadline())->daily();

        // // send email notification for proposal deadline H++
        $schedule->job(new CanceledProposalAutomatically())->daily();

        // // send email notification for contract deadline H-3, H-2, H-1, H
        $schedule->job(new SendContractDeadline())->daily();

        // // send email notification for contract deadline H++
        $schedule->job(new SendContractDeadlineAfter())->daily();

        // // send email notification for contract ended H-3, H-2, H-1
        $schedule->job(new SendContractEnded())->daily();

        // // change contract status to be ended
        $schedule->job(new ChangeContractStatusToEnded())->daily();

        // // send email notification for activity deadline H-3, H-2, H-1, H
        $schedule->job(new SendActivityDeadline())->daily();

        // // send email nofication for activity deadline H++
        $schedule->job(new SendActivityDeadlineAfter())->daily();

        // //  change activity status to be ongoing
        $schedule->job(new ChangeActivityStatusToOngoing())->daily();

        // // change activity status to be late
        $schedule->job(new ChangeActivityStatusToLate())->daily();

        // send email notification for payment deadline H-3, H-2, H-1, H
        $schedule->job(new SendPaymentDeadline())->daily();

        // send email notification for payment deadline H++
        $schedule->job(new SendPaymentDeadlineAfter())->daily();


        // WEEKLY
        // send email notification for contract deadline H++ weekly
        $schedule->job(new SendContractDeadlineAfterForAppNotif())->weekly();

        // send email notification for activity deadline H++ weekly
        $schedule->job(new SendActivityDeadlineAfterForAppNotif())->weekly();

        // send email notification for payment deadline H++ weekly
        $schedule->job(new SendPaymentDeadlineAfterForAppNotif())->weekly();
    })
    ->withExceptions(function (Exceptions $exceptions) {})->create();
