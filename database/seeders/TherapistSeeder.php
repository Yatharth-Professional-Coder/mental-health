<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

use App\Models\Therapist;

class TherapistSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $therapists = [
            [
                'name' => 'Dr. Sarah Mitchell',
                'specialization' => 'Clinical Psychology',
                'bio' => 'Specializing in cognitive behavioral therapy and anxiety management with over 10 years of experience.',
                'hourly_rate' => 120.00,
                'experience_years' => 12,
                'rating' => 4.9,
                'image_url' => 'https://images.unsplash.com/photo-1559839734-2b71f153678e?auto=format&fit=crop&q=80&w=200&h=200',
            ],
            [
                'name' => 'James Wilson',
                'specialization' => 'Stress & Burnout',
                'bio' => 'Helping professionals navigate high-stress environments and recover from workplace burnout.',
                'hourly_rate' => 95.00,
                'experience_years' => 8,
                'rating' => 4.8,
                'image_url' => 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
            ],
            [
                'name' => 'Elena Rodriguez',
                'specialization' => 'Relationship Counseling',
                'bio' => 'Expert in communication dynamics and emotional intelligence within personal relationships.',
                'hourly_rate' => 110.00,
                'experience_years' => 15,
                'rating' => 5.0,
                'image_url' => 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200',
            ],
        ];

        foreach ($therapists as $therapist) {
            Therapist::create($therapist);
        }
    }
}
