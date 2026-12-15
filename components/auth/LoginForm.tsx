"use client";

import { useState } from "react";
import { useAuth } from "@appwrite.io/react";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowLeft, LogIn } from "lucide-react";
import Link from "next/link";

export default function LoginForm() {
  const router = useRouter();
  const { signIn, error } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    signIn.emailPassword({
      email,
      password,
      onSuccess: () => {
        router.push("/");
        router.refresh();
      },
    });
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[var(--color-cream)] px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[var(--color-beige)] bg-[var(--color-white)] shadow-[0_15px_50px_rgba(32,59,43,0.08)]">

        <div className="relative overflow-hidden bg-[var(--color-forest)] px-8 py-9 text-center text-[var(--color-white)]">
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative">
            <span className="mb-4 inline-flex rounded-2xl bg-white/10 p-3 text-[var(--color-gold)]">
              <LogIn size={28} />
            </span>

            <h1 className="text-2xl font-bold">ورود به حساب کاربری</h1>
            <p className="mt-3 text-sm leading-7 text-white/70">
              خوشحالیم دوباره شما را در قالی‌خانه می‌بینیم.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-7 sm:p-8">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--color-brown)]">
              ایمیل
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--color-beige)] bg-[var(--color-cream)] px-4 transition focus-within:border-[var(--color-gold)]">
              <Mail size={19} className="shrink-0 text-[var(--color-gold)]" />

              <input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                dir="ltr"
                className="w-full bg-transparent py-3.5 text-left text-sm text-[var(--color-brown)] outline-none placeholder:text-right placeholder:text-[var(--color-brown)]/40"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--color-brown)]">
              رمز عبور
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--color-beige)] bg-[var(--color-cream)] px-4 transition focus-within:border-[var(--color-gold)]">
              <Lock size={19} className="shrink-0 text-[var(--color-gold)]" />

              <input
                type="password"
                placeholder="رمز عبور خود را وارد کنید"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent py-3.5 text-sm text-[var(--color-brown)] outline-none placeholder:text-[var(--color-brown)]/40"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm leading-6 text-red-600">
              {error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={signIn.isPending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] py-4 text-sm font-bold text-white transition hover:bg-[var(--color-forest)]/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {signIn.isPending ? "در حال ورود..." : "ورود به حساب"}
            {!signIn.isPending && <ArrowLeft size={18} />}
          </button>

          <p className="text-center text-sm text-[var(--color-brown)]/70">
            هنوز حساب کاربری ندارید؟
            <Link
              href="/register"
              className="mr-2 font-bold text-[var(--color-forest)] transition hover:text-[var(--color-gold)]"
            >
              ثبت‌نام کنید
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
