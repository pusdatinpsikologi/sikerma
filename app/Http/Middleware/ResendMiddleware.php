<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;

class ResendMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle($job, $next)
    {
        $key = 'resend-emails';

        $executed = RateLimiter::attempt(
            $key,
            $perSecond = 1, // Change to 1 for safety with database cache
            function () use ($job, $next) {
                usleep(100000); // 0.1 second (100ms)
                return $next($job);
            },
            $decaySeconds = 1
        );

        if (!$executed) {
            Log::info('Resend throttle: rate limit hit, releasing job', [
                'available_in' => RateLimiter::availableIn($key),
                'job_attempts' => $job->attempts()
            ]);

            // Release job for 1 second
            $job->release(1);
            return;
        }
    }
}
