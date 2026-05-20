<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\JournalEntry;
use Inertia\Inertia;

class JournalController extends Controller
{
    public function index()
    {
        return Inertia::render('Journal/Index', [
            'entries' => JournalEntry::where('user_id', auth()->id())->latest()->get()
        ]);
    }

    public function store(Request $request, \App\Services\AIService $aiService)
    {
        $validated = $request->validate([
            'content' => 'required|string|min:10'
        ]);

        $analysis = $aiService->analyzeSentiment($validated['content']);
        
        $request->user()->journalEntries()->create([
            'content' => $validated['content'],
            'sentiment_label' => $analysis['label'] ?? 'Neutral',
            'sentiment_score' => $analysis['score'] ?? 0.5,
            'keywords' => $analysis['keywords'] ?? []
        ]);

        return redirect()->back()->with('success', 'Journal entry saved and analyzed!');
    }
}
