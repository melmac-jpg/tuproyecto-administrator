<?php

namespace App\Classes;

use Spatie\Activitylog\ActivitylogServiceProvider;

use App\RegistroSesion;

class ActivityLogger extends \Spatie\Activitylog\ActivityLogger
{
    /**
     * @param string $description
     *
     * @return null|mixed
     */
    public function log(string $description)
    {
        if (! $this->logEnabled) {
            return;
        }

        $activity = ActivitylogServiceProvider::getActivityModelInstance();

        if ($this->performedOn) {
            $activity->subject()->associate($this->performedOn);
        }

        if ($this->causedBy) {
            $activity->causer()->associate($this->causedBy);
        }

        $activity->properties = $this->properties;

        $activity->description = $this->replacePlaceholders($description, $activity);

        $activity->log_name = $this->logName;

        $activity->codigo_institucion = session('institution')->codigo_institucion;

        $activity->save();

        return $activity;
    }
}
