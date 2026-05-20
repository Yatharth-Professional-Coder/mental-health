<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Therapist;
use Inertia\Inertia;

class TherapistController extends Controller
{
    public function index()
    {
        return Inertia::render('Therapists/Index', [
            'therapists' => Therapist::all()
        ]);
    }

    public function show(Therapist $therapist)
    {
        return Inertia::render('Therapists/Show', [
            'therapist' => $therapist
        ]);
    }
}
