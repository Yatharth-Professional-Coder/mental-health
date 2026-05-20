<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\MoodLog;
use Inertia\Inertia;

class MoodController extends Controller
{
    public function index()
    {
        return Inertia::render('Mood/Index', [
            'moodLogs' => MoodLog::where('user_id', auth()->id())->latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'mood' => 'required|string',
            'intensity' => 'required|integer|min:1|max:10',
            'note' => 'nullable|string'
        ]);

        $request->user()->moodLogs()->create($validated);

        return redirect()->back()->with('success', 'Mood logged successfully!');
    }
}
