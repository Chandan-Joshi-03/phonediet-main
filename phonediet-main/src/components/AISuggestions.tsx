import { useState } from "react";
import { Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface StorageData {
  totalStorage: number;
  usedStorage: number;
  topFolders: Array<{
    name: string;
    size: number;
  }>;
}

interface AISuggestionsProps {
  storageData: StorageData;
}

const AISuggestions = ({ storageData }: AISuggestionsProps) => {
  const [suggestions, setSuggestions] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const fetchSuggestions = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-storage-suggestions', {
        body: { storageData }
      });

      if (error) throw error;

      if (data?.suggestion) {
        setSuggestions(data.suggestion);
      }
    } catch (error: any) {
      console.error('Error fetching AI suggestions:', error);
      toast.error("Failed to get AI suggestions", {
        description: error.message || "Please try again later"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-2 shadow-medium sticky top-24">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Recommendations
        </CardTitle>
        <CardDescription>Get personalized cleaning suggestions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!suggestions && !loading && (
          <div className="text-center py-8">
            <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-sm text-muted-foreground mb-4">
              Let AI analyze your storage and provide smart cleaning tips
            </p>
            <Button 
              onClick={fetchSuggestions}
              className="bg-gradient-primary hover:opacity-90"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Get AI Suggestions
            </Button>
          </div>
        )}

        {loading && (
          <div className="text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              AI is analyzing your storage...
            </p>
          </div>
        )}

        {suggestions && !loading && (
          <div className="space-y-4">
            <div className="prose prose-sm max-w-none">
              <div className="bg-secondary/50 rounded-lg p-4 space-y-2 text-sm leading-relaxed whitespace-pre-wrap">
                {suggestions}
              </div>
            </div>
            <Button 
              onClick={fetchSuggestions}
              variant="outline"
              className="w-full"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Get New Suggestions
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AISuggestions;