"use client";

import Link from "next/link";
import { Facebook, X } from "lucide-react";
import { createContext, useContext, useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AuthView = "signin" | "register";

type AuthModalContextValue = {
  openSignIn: () => void;
  openRegister: () => void;
};

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (!context) {
    throw new Error("useAuthModal must be used within AuthModalProvider");
  }
  return context;
}

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<AuthView | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<"AGENT" | "HUNTER">("HUNTER");
  const [message, setMessage] = useState<string | null>(null);
  const { registerEmail, signInEmail, signInWithGoogle, signInWithFacebook } =
    useAppState();

  const reset = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setName("");
    setPhone("");
    setRole("HUNTER");
    setMessage(null);
  };

  const close = () => {
    setView(null);
    reset();
  };

  const switchView = (next: AuthView) => {
    setView(next);
    setMessage(null);
  };

  const value: AuthModalContextValue = {
    openSignIn: () => {
      reset();
      setView("signin");
    },
    openRegister: () => {
      reset();
      setView("register");
    },
  };

  return (
    <AuthModalContext.Provider value={value}>
      {children}
      {view ? (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-xl border bg-white p-6 shadow-xl">
            <button
              aria-label="Close modal"
              className="absolute right-2 top-2 rounded-md p-1 text-red-700 font-extrabold hover:bg-muted"
              onClick={close}
              type="button"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-semibold">
              {view === "signin"
                ? "Sign In to FindMyFlat"
                : "Create Your Account"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {view === "signin"
                ? "Continue with Google or use your email and password."
                : "Register with Google or input a valid email and password."}
            </p>

            <div className="mt-4 grid gap-3">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={async () => {
                  const result = await signInWithGoogle(role);
                  if (!result.ok) {
                    setMessage(result.message ?? "Google sign-in failed.");
                    return;
                  }
                  close();
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border text-xs font-semibold">
                    G
                  </span>
                  Continue with Google
                </span>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={async () => {
                  const result = await signInWithFacebook(role);
                  if (!result.ok) {
                    setMessage(result.message ?? "Facebook sign-in failed.");
                    return;
                  }
                  close();
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <Facebook className="h-4 w-4" />
                  Continue with Facebook
                </span>
              </Button>

              <form
                className="grid gap-3"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (view === "register") {
                    if (password !== confirmPassword) {
                      setMessage("Passwords do not match.");
                      return;
                    }
                    const result = await registerEmail({
                      name: name || email.split("@")[0],
                      email,
                      phone,
                      password,
                      role,
                    });
                    if (!result.ok) {
                      setMessage(result.message ?? "Registration failed.");
                      return;
                    }
                    close();
                    return;
                  }
                  const result = await signInEmail(email, password);
                  if (!result.ok) {
                    setMessage(result.message ?? "Sign-in failed.");
                    return;
                  }
                  close();
                }}
              >
                {view === "register" ? (
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="Full name"
                    required
                  />
                ) : null}
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Email address"
                  required
                />
                {view === "register" ? (
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    placeholder="Phone number"
                    required
                  />
                ) : null}
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Password"
                  minLength={8}
                  required
                />
                {view === "register" ? (
                  <>
                    <Input
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      type="password"
                      placeholder="Confirm password"
                      minLength={8}
                      required
                    />
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                      <button
                        type="button"
                        className={`rounded-md border p-2 text-left text-sm ${role === "HUNTER" ? "border-accent bg-accent/10" : "border-border"}`}
                        onClick={() => setRole("HUNTER")}
                      >
                        <p className="font-medium">Visitor/Hunter</p>
                        <p className="text-xs text-muted-foreground">
                          Browse, save, review listings
                        </p>
                      </button>
                      <button
                        type="button"
                        className={`rounded-md border p-2 text-left text-sm ${role === "AGENT" ? "border-accent bg-accent/10" : "border-border"}`}
                        onClick={() => setRole("AGENT")}
                      >
                        <p className="font-medium">Agent/Landlord</p>
                        <p className="text-xs text-muted-foreground">
                          Post and manage property listings
                        </p>
                      </button>
                    </div>
                  </>
                ) : null}
                <Button type="submit" className="w-full">
                  {view === "signin" ? "Sign In" : "Register"}
                </Button>
              </form>
            </div>

            {view === "signin" ? (
              <p className="mt-4 text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  className="font-medium text-accent hover:underline"
                  onClick={() => switchView("register")}
                >
                  Registration
                </button>
              </p>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">
                Already have an account?{" "}
                <button
                  type="button"
                  className="font-medium text-accent hover:underline"
                  onClick={() => switchView("signin")}
                >
                  Sign In
                </button>
              </p>
            )}
            {view === "signin" ? (
              <Link
                href="/auth/reset"
                className="mt-1 inline-block text-xs font-medium text-accent hover:underline"
              >
                Forgot password?
                <br />
              </Link>
            ) : null}

            <Link
              href="/terms"
              className="mt-3 inline-block text-xs text-muted-foreground hover:underline"
            >
              By continuing you agree to the Policy and Rules
            </Link>
            {view === "register" ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Agent accounts require phone OTP verification before posting
                listings (demo OTP: 123456).
              </p>
            ) : null}
            {message ? (
              <p className="mt-2 text-xs text-destructive">{message}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </AuthModalContext.Provider>
  );
}
