import { Link } from "react-router-dom";
import { Smartphone, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Navigation */}
      <nav className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Smartphone className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              PhoneDiet
            </span>
          </Link>
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Card className="border-2 shadow-medium">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-bold">Privacy Policy</CardTitle>
            <p className="text-muted-foreground mt-2">Last updated: November 2024</p>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-bold mb-3">Your Privacy Matters</h2>
              <p className="text-muted-foreground">
                At PhoneDiet, we take your privacy seriously. This policy explains how we handle your data when you use our phone cleaning application.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-2">Data We DON'T Collect</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>We never upload your photos, videos, or personal files to our servers</li>
                <li>We don't track your location</li>
                <li>We don't sell your data to third parties</li>
                <li>We don't require you to create an account with personal information</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-2">How PhoneDiet Works</h3>
              <p className="text-muted-foreground mb-2">
                PhoneDiet performs all cleaning operations locally on your device:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>File scanning happens entirely on your phone</li>
                <li>Duplicate detection uses local algorithms</li>
                <li>No files are ever transmitted to external servers</li>
                <li>You maintain complete control over what gets deleted</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-2">Analytics Data</h3>
              <p className="text-muted-foreground">
                We collect minimal, anonymized analytics to improve the app:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-2">
                <li>App usage statistics (e.g., which features are most popular)</li>
                <li>Device type and OS version for compatibility</li>
                <li>Crash reports to fix bugs</li>
                <li>Storage freed up (anonymous totals only)</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-2">Permissions We Require</h3>
              <p className="text-muted-foreground mb-2">
                PhoneDiet needs certain permissions to function:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Storage Access:</strong> To scan and clean files on your device</li>
                <li><strong>Photos/Media:</strong> To detect duplicate images and videos</li>
                <li><strong>Notifications:</strong> To alert you when cleaning is complete</li>
              </ul>
              <p className="text-muted-foreground mt-2">
                These permissions are used solely for the app's functionality and never for data collection.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-2">Security</h3>
              <p className="text-muted-foreground">
                We implement industry-standard security measures to protect your data. Since we don't store your files or personal information on our servers, the risk of data breaches is minimal.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-2">Changes to This Policy</h3>
              <p className="text-muted-foreground">
                We may update this privacy policy from time to time. We'll notify you of any significant changes through the app or our website.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-2">Contact Us</h3>
              <p className="text-muted-foreground">
                If you have questions about this privacy policy or how we handle your data, please{" "}
                <Link to="/contact" className="text-primary hover:underline font-medium">
                  contact us
                </Link>.
              </p>
            </section>

            <div className="pt-6 border-t">
              <p className="text-sm text-muted-foreground italic">
                By using PhoneDiet, you agree to this privacy policy. If you don't agree with any part of this policy, please discontinue use of the app.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Privacy;