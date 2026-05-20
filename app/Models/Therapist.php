<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Therapist extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'specialization',
        'bio',
        'hourly_rate',
        'experience_years',
        'rating',
        'image_url',
    ];

    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }
}
