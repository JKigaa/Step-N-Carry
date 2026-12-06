import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase";

export function DashboardPlaceholderPage({ navigate }: { navigate: (to: string) => void }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-bold">You are signed in</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        The student dashboard, learning interface, trainer portal and admin portal are the next
        stages of the SkillBridge roadmap. Your account works and is ready for them.
      </p>
      <Button
        variant="outline"
        className="mt-6"
        onClick={async () => {
          await supabase.auth.signOut();
          navigate("/");
        }}
      >
        <LogOut className="mr-2 h-4 w-4" /> Log out
      </Button>
    </div>
  );
}
