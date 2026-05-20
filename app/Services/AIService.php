<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AIService
{
    protected $apiKey;
    protected $baseUrl;
    protected $model = 'llama-3.3-70b-versatile';

    public function __construct()
    {
        $this->apiKey = config('services.groq.key');
        $this->baseUrl = config('services.groq.base_url', 'https://api.groq.com/openai/v1');
    }

    /**
     * Analyze sentiment of a journal entry.
     */
    public function analyzeSentiment(string $content)
    {
        $prompt = "Analyze the sentiment of the following journal entry. Return a JSON object with 'label' (Positive, Negative, or Neutral), 'score' (0.0 to 1.0 where 1.0 is very positive), and 'keywords' (array of 3-5 key emotions or topics found). Entry: \"$content\"";

        try {
            $response = $this->makeRequest($prompt, true);
            return json_decode($response, true);
        } catch (\Exception $e) {
            Log::error("Groq Sentiment Analysis Error: " . $e->getMessage());
            return [
                'label' => 'Neutral',
                'score' => 0.5,
                'keywords' => []
            ];
        }
    }

    /**
     * Get emotional support response (Chatbot).
     */
    public function getEmotionalSupport(array $messages)
    {
        $systemMessage = [
            'role' => 'system',
            'content' => 'You are a compassionate mental health assistant. Provide supportive, non-judgmental, and empathetic guidance. If you detect signs of crisis, provide emergency resources.'
        ];

        $payload = array_merge([$systemMessage], $messages);

        try {
            return $this->makeChatRequest($payload);
        } catch (\Exception $e) {
            Log::error("Groq Chat Error: " . $e->getMessage());
            return "I'm sorry, I'm having trouble connecting right now. Please know that I'm here for you.";
        }
    }

    /**
     * Internal method to make a completion request.
     */
    protected function makeRequest(string $prompt, bool $jsonMode = false)
    {
        $data = [
            'model' => $this->model,
            'messages' => [
                ['role' => 'user', 'content' => $prompt]
            ],
        ];

        if ($jsonMode) {
            $data['response_format'] = ['type' => 'json_object'];
        }

        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->apiKey,
        ])->post($this->baseUrl . '/chat/completions', $data);

        if ($response->failed()) {
            throw new \Exception($response->body());
        }

        return $response->json('choices.0.message.content');
    }

    /**
     * Internal method for multi-turn chat.
     */
    protected function makeChatRequest(array $messages)
    {
        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $this->apiKey,
        ])->post($this->baseUrl . '/chat/completions', [
            'model' => $this->model,
            'messages' => $messages
        ]);

        if ($response->failed()) {
            throw new \Exception($response->body());
        }

        return $response->json('choices.0.message.content');
    }
}
