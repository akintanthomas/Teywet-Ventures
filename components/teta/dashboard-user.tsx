"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";

export function DashboardUser() {
  const router = useRouter();
  const [name, setName] = useState("");

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.replace("/teta/login");
        return;
      }
      setName(
        data.user.user_metadata?.full_name ||
          data.user.email ||
          "Student"
      );
    });
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    router.replace("/teta/login");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium">{name}</span>
      <button
        onClick={signOut}
        className="rounded-md border px-3 py-1.5 text-sm"
      >
        Sign out
      </button>
    </div>
  );
}
