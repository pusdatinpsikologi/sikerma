<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class ResendMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle($job, $next)
    {
        // Get current second timestamp
        $currentSecond = now()->format('Y-m-d H:i:s');
        $key = 'resend-throttle:' . $currentSecond;

        // Get current count for this second
        $count = Cache::get($key, 0);

        if ($count >= 2) {
            // Already sent 2 emails this second
            // Release job to next second
            Log::info('Resend throttle: releasing job to next second', [
                'current_count' => $count,
                'job_attempts' => $job->attempts()
            ]);

            $job->release(1); // Release for 1 second
            return;
        }

        Cache::put($key, $count + 1, 2); // Expire after 2 seconds

        // Process the job
        return $next($job);
    }
}
