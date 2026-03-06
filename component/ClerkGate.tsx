import { useAuth } from "@clerk/clerk-expo";
import React from "react";

export function ClerkGate({ children }: { children: React.ReactNode }) {
  const { isLoaded } = useAuth();

  if (!isLoaded) {
    // 你可以放一個全局的 loading 畫面
    return null;
  }

  return <>{children}</>;
}
