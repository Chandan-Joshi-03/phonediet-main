import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { storageData } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    // Create a detailed prompt based on storage data
    const prompt = `You are a helpful AI assistant for PhoneDiet, a phone storage cleaning app. 

The user's phone has:
- Total storage: ${storageData.totalStorage} GB
- Used storage: ${storageData.usedStorage} GB
- Free storage: ${storageData.totalStorage - storageData.usedStorage} GB
- Storage usage: ${Math.round((storageData.usedStorage / storageData.totalStorage) * 100)}%

Top storage consumers:
${storageData.topFolders.map((folder: any) => `- ${folder.name}: ${folder.size} GB`).join('\n')}

Please provide 3-4 funny yet helpful cleaning suggestions. Be conversational, witty, and encouraging. Include:
1. A lighthearted observation about their storage situation
2. Specific actionable tips based on their top storage consumers
3. A motivational closing statement

Keep it concise (under 150 words) and fun!`;

    console.log('Calling Lovable AI with storage data:', storageData);

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: 'You are a witty, helpful AI assistant for a phone cleaning app.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Lovable AI error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ 
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again in a moment.' 
          }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ 
            error: 'Payment required',
            message: 'Please add credits to your Lovable workspace.' 
          }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      throw new Error(`AI Gateway error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    const suggestion = data.choices[0].message.content;

    console.log('AI suggestion generated successfully');

    return new Response(
      JSON.stringify({ suggestion }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in ai-storage-suggestions function:', error);
    const errorMessage = error instanceof Error ? error.message : 'An error occurred';
    return new Response(
      JSON.stringify({ 
        error: errorMessage,
        message: 'Failed to generate AI suggestions. Please try again.' 
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});