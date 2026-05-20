<?php

namespace App\Http\Controllers;

use App\Models\Assessment;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class AssessmentController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $assessments = $user->assessments()->latest()->get();
        $moodLogs = $user->moodLogs()->latest()->take(7)->get();
        $recentJournal = $user->journalEntries()->latest()->first();

        return Inertia::render('Dashboard', [
            'assessments' => $assessments,
            'moodLogs' => $moodLogs,
            'recentJournal' => $recentJournal,
        ]);
    }

    public function create()
    {
        return Inertia::render('Assessment/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'energy_level' => 'required|integer|min:1|max:10',
            'sleep_quality' => 'required|integer|min:1|max:10',
            'mood' => 'required|string',
            'stress_level' => 'required|integer|min:1|max:10',
            'physical_symptoms' => 'nullable|array',
        ]);

        $score = ($validated['energy_level'] + $validated['sleep_quality'] + (11 - $validated['stress_level'])) / 3;
        
        $healthState = 'Balanced';
        $guidance = 'You are in a stable state. Maintain your current routine and ensure you get enough rest.';

        if ($score < 4) {
            $healthState = 'Exhausted';
            $guidance = 'Your energy levels are low. We recommend immediate rest, hydration, and perhaps a consultation with a professional if this persists.';
        } elseif ($score > 7.5) {
            $healthState = 'Energetic';
            $guidance = 'You are performing at your peak! Keep up the good work, stay hydrated, and maintain your active lifestyle.';
        }

        $assessment = Auth::user()->assessments()->create([
            'energy_level' => $validated['energy_level'],
            'sleep_quality' => $validated['sleep_quality'],
            'mood' => $validated['mood'],
            'stress_level' => $validated['stress_level'],
            'physical_symptoms' => $validated['physical_symptoms'],
            'calculated_score' => round($score * 10),
            'health_state' => $healthState,
            'guidance_content' => $guidance,
        ]);

        return redirect()->route('dashboard')->with('message', 'Assessment completed successfully!');
    }
}
