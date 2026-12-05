"use client";

import { useEffect, type ReactNode } from "react";
import { AuthProvider, useAuth } from "./AuthContext";
import { ProcessingProvider } from "./ProcessingContext";

function AuthInitializer({ children }: { children: ReactNode }) {
  const { checkAuth } = useAuth();

  useEffect(() => {
    void checkAuth();
  }, [checkAuth]);

  return children;
}

export default function AppProviders({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthProvider>
      <ProcessingProvider>
        <AuthInitializer>{children}</AuthInitializer>
      </ProcessingProvider>
    </AuthProvider>
  );
}
