<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Assessment extends Model
{
    protected $fillable = [
        'user_id',
        'energy_level',
        'sleep_quality',
        'mood',
        'physical_symptoms',
        'stress_level',
        'calculated_score',
        'health_state',
        'guidance_content',
    ];

    protected $casts = [
        'physical_symptoms' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
