"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { TextInput } from "@/components/ui/form-field";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/contactInfo";

type AuthMode = "login" | "register";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const [notice, setNotice] = useState("");
  const isRegister = mode === "register";
    const router = useRouter();

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );

    if (isRegister) {
      const confirmPassword = String(formData.get("confirmPassword") ?? "");
      if (password !== confirmPassword) {
        setNotice("Passwords do not match.");
        return;
      }
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: String(formData.get("fullName") ?? ""),
            phone: String(formData.get("phone") ?? ""),
            course: String(formData.get("course") ?? ""),
          },
        },
      });
      if (error) {
        setNotice(error.message);
        return;
      }
      setNotice("Account created. Check your email to confirm, then sign in.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setNotice(error.message);
      return;
    }
    router.push("/teta/dashboard");
    router.refresh();
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="grid gap-5">
        {isRegister ? (
          <>
            <TextInput
              label="Full name"
              name="fullName"
              autoComplete="name"
              required
            />
            <TextInput
              label="Phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              defaultValue="+234"
              required
            />
            <TextInput
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
            <TextInput
              label="Course of interest"
              name="course"
              placeholder="Enter a TETA course"
              required
            />
            <TextInput
              label="Create password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </>
        ) : (
          <>
            <TextInput
              label="Email address"
              name="email"
              type="email"
              autoComplete="username"
              required
            />
            <TextInput
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
            <Link
              href={`mailto:${EMAIL}?subject=TETA%20Portal%20Access%20Assistance`}
              className="justify-self-end text-xs font-semibold text-amber-800 underline underline-offset-2"
            >
              Need sign-in assistance?
            </Link>
          </>
        )}

        <button
          type="submit"
          className="mt-1 inline-flex min-h-12 items-center justify-center rounded bg-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          {isRegister ? "Request Student Enrollment" : "Sign In"}
        </button>
      </form>

      {notice ? (
        <p
          role="status"
          className="mt-5 rounded border border-amber/40 bg-amber/10 p-4 text-sm leading-6 text-steel"
        >
          {notice}{" "}
          <a
            href={`mailto:${EMAIL}?subject=TETA%20Student%20Portal`}
            className="font-semibold text-navy underline underline-offset-2"
          >
            Contact TETA.
          </a>
        </p>
      ) : null}

      <div className="mt-5 rounded border border-slate-200 bg-surface p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          {isRegister ? "Admissions support" : "Portal support"}
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Call{" "}
          <a
            href={PHONE_HREF}
            className="font-semibold text-navy underline underline-offset-2"
          >
            {PHONE_DISPLAY}
          </a>
          , or{" "}
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-800 underline underline-offset-2"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        {isRegister ? "Already enrolled?" : "New to TETA?"}{" "}
        <Link
          href={isRegister ? "/teta/login" : "/teta/register"}
          className="font-bold text-amber-800 underline underline-offset-2"
        >
          {isRegister ? "Sign in" : "Request enrollment"}
        </Link>
      </p>
    </div>
  );
}
