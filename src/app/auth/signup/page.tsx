"use client";

import Link from "next/link";
import { Eye, EyeOff, IdCard } from "lucide-react";
import { useState } from "react";

import { useAppState } from "@/components/app-state-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { states } from "@/lib/mock-data";

type SignupForm = {
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  accountType: "HUNTER" | "AGENT";
  state: string;
  address: string;
  password: string;
  confirmPassword: string;
};

type FormErrors = Partial<Record<keyof SignupForm | "idFile", string>>;

const initialForm: SignupForm = {
  fullName: "",
  email: "",
  phone: "",
  whatsapp: "",
  accountType: "HUNTER",
  state: "",
  address: "",
  password: "",
  confirmPassword: ""
};

export default function AgentSignupPage() {
  const { registerEmail } = useAppState();
  const [form, setForm] = useState(initialForm);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const update = (key: keyof SignupForm, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (form.fullName.trim().length < 3) nextErrors.fullName = "Enter full name (at least 3 characters).";
    if (!form.email.includes("@")) nextErrors.email = "Enter a valid email address.";
    if (form.phone.trim().length < 10) nextErrors.phone = "Enter a valid phone number.";
    if (form.whatsapp.trim().length < 10) nextErrors.whatsapp = "Enter a valid WhatsApp number.";
    if (!form.state) nextErrors.state = "Select your state.";
    if (form.address.trim().length < 8) nextErrors.address = "Enter your full address.";
    if (form.password.length < 8) nextErrors.password = "Password must be at least 8 characters.";
    if (form.confirmPassword !== form.password) nextErrors.confirmPassword = "Passwords do not match.";
    if (!idFile) nextErrors.idFile = "Upload a valid government-issued ID.";

    return nextErrors;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    const result = await registerEmail({
      name: form.fullName,
      email: form.email,
      phone: form.phone,
      password: form.password,
      role: form.accountType
    });
    setSubmitted(result.ok);
    setMessage(result.message ?? (result.ok ? "Account created successfully." : "Registration failed."));
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex min-h-[70vh] items-center justify-center py-10">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Create Agent Account</CardTitle>
          <CardDescription>Register as a verified agent to publish listings on FindMyFlat.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3" onSubmit={onSubmit}>
            <div className="grid gap-1">
              <Input placeholder="Full name" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} />
              {errors.fullName ? <p className="text-xs text-destructive">{errors.fullName}</p> : null}
            </div>

            <div className="grid gap-1">
              <Input type="email" placeholder="Email address" value={form.email} onChange={(e) => update("email", e.target.value)} />
              {errors.email ? <p className="text-xs text-destructive">{errors.email}</p> : null}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="grid gap-1">
                <Input placeholder="Phone number" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                {errors.phone ? <p className="text-xs text-destructive">{errors.phone}</p> : null}
              </div>
              <div className="grid gap-1">
                <Input placeholder="WhatsApp number" value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} />
                {errors.whatsapp ? <p className="text-xs text-destructive">{errors.whatsapp}</p> : null}
              </div>
            </div>

            <div className="grid gap-2">
              <p className="text-sm font-medium">Account Type</p>
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                <button
                  type="button"
                  className={`rounded-md border p-3 text-left ${form.accountType === "HUNTER" ? "border-accent bg-accent/10" : "border-border"}`}
                  onClick={() => update("accountType", "HUNTER")}
                >
                  <p className="font-medium">Visitor/Hunter</p>
                  <p className="text-xs text-muted-foreground">Search, save and review apartments</p>
                </button>
                <button
                  type="button"
                  className={`rounded-md border p-3 text-left ${form.accountType === "AGENT" ? "border-accent bg-accent/10" : "border-border"}`}
                  onClick={() => update("accountType", "AGENT")}
                >
                  <p className="font-medium">Agent/Landlord</p>
                  <p className="text-xs text-muted-foreground">Post and manage rental listings</p>
                </button>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="grid gap-1">
                <Select value={form.state} onValueChange={(value) => update("state", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="State" />
                  </SelectTrigger>
                  <SelectContent>
                    {states.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.state ? <p className="text-xs text-destructive">{errors.state}</p> : null}
              </div>
              <div className="grid gap-1">
                <Input placeholder="Address" value={form.address} onChange={(e) => update("address", e.target.value)} />
                {errors.address ? <p className="text-xs text-destructive">{errors.address}</p> : null}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="grid gap-1">
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => update("password", e.target.value)}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password ? <p className="text-xs text-destructive">{errors.password}</p> : null}
              </div>
              <div className="grid gap-1">
                <div className="relative">
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    value={form.confirmPassword}
                    onChange={(e) => update("confirmPassword", e.target.value)}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword ? <p className="text-xs text-destructive">{errors.confirmPassword}</p> : null}
              </div>
            </div>

            <div className="grid gap-1">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Government-issued ID (for verification)</span>
                <div className="flex items-center justify-between rounded-md border border-input bg-background px-3 py-2">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <IdCard className="h-4 w-4" />
                    {idFile ? idFile.name : "Choose ID file"}
                  </span>
                  <span className="text-xs font-medium text-accent">Upload</span>
                </div>
                <Input
                  type="file"
                  accept="image/*,.pdf"
                  className="sr-only"
                  onChange={(event) => setIdFile(event.target.files?.[0] ?? null)}
                />
              </label>
              {errors.idFile ? <p className="text-xs text-destructive">{errors.idFile}</p> : null}
            </div>

            <Button className="w-full" type="submit">
              Create Account
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/login" className="font-medium text-accent hover:underline">
                Login
              </Link>
            </p>
            {submitted ? (
              <p className="text-sm text-accent">
                Registration successful.
              </p>
            ) : null}
            {message && !submitted ? <p className="text-sm text-destructive">{message}</p> : null}
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
