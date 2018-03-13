<?php

namespace App\Console;

use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;

use Log;

class Kernel extends ConsoleKernel
{
    /**
     * The Artisan commands provided by your application.
     *
     * @var array
     */
    protected $commands = [
        // Test
        Commands\SendEmails::class, 
        // Reports
        Commands\Reports\RegisteredProgram::class,

        // Notifications
        Commands\Notifications\MentorAlerts::class,
        
        // Innpulsa
        Commands\Innpulsa\ReportNotAbsolute::class,
        Commands\Innpulsa\ReportReto3::class,
        Commands\Innpulsa\ReportMonitoreo::class,

        // RedCoomeva
        Commands\Redcoomeva\SyncMembership::class
    ];

    /**
     * Define the application's command schedule.
     *
     * @param  \Illuminate\Console\Scheduling\Schedule  $schedule
     * @return void
     */
    protected function schedule(Schedule $schedule)
    {

        $schedule->command('emails:send')->everyMinute();

		// $schedule->command('innpulsa:notabsolute')->dailyAt('10:00');
		// $schedule->command('innpulsa:notabsolute')->everyMinute();
    	// $schedule->call(function () {
			// Log::error("CALL: Hola mundo desde crond ".date('Y-m-d H:m:s'));
        // })->everyMinute();
    }
}
