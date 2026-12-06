import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function PortalGuard({
  navigate,
  allowed,
  children,
}: {
  navigate: (to: string) => void;
  allowed: ("student" | "trainer" | "admin")[];
  children: ReactNode;
}) {
  const { session, profile, loading } = useAuth();

  useEffect(() => {
    if (!loading && !session) navigate("/signin");
  }, [loading, session, navigate]);

  if (loading) {
    return <p className="py-24 text-center text-muted-foreground">Checking your account...</p>;
  }
  if (!session) {
    return <p className="py-24 text-center text-muted-foreground">Redirecting to log in...</p>;
  }
  if (!profile || !allowed.includes(profile.role)) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Access restricted</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your account does not have permission to view this area. If you believe this is a mistake, contact support.
        </p>
        <Button className="mt-6" onClick={() => navigate("/")}>Back to home</Button>
      </div>
    );
  }
  return <>{children}</>;
}
