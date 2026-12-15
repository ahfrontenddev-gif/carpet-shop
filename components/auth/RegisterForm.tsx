"use client";

import { useState } from "react";
import { useAuth } from "@appwrite.io/react";
import { useRouter } from "next/navigation";
import { UserRound, Mail, Lock, ArrowLeft } from "lucide-react";

export default function RegisterForm() {
  const { signUp, error } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    signUp.emailPassword({
      name,
      email,
      password,
      onSuccess: () => {
        router.refresh();
        router.push("/");
      },
    });
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[var(--color-cream)] px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[var(--color-beige)] bg-[var(--color-white)] shadow-[0_15px_50px_rgba(32,59,43,0.08)]">

        <div className="relative overflow-hidden bg-[var(--color-forest)] px-8 py-9 text-center text-[var(--color-white)]">
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative">
            <span className="mb-4 inline-flex rounded-2xl bg-white/10 p-3 text-[var(--color-gold)]">
              <UserRound size={28} />
            </span>

            <h1 className="text-2xl font-bold">ایجاد حساب کاربری</h1>
            <p className="mt-3 text-sm leading-7 text-white/70">
              به قالی‌خانه خوش آمدید؛ برای تجربه خریدی آسان ثبت‌نام کنید.
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="space-y-5 p-7 sm:p-8"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--color-brown)]">
              نام و نام خانوادگی
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-[var(--color-beige)] bg-[var(--color-cream)] px-4 transition focus-within:border-[var(--color-gold)]">
              <UserRound size={19} className="shrink-0 text-[var(--color-gold)]" />
              <input
                type="text"
                placeholder="نام خود را وارد کنید"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-transparent py-3.5 text-sm text-[var(--color-brown)] outline-none placeholder:text-[var(--color-brown)]/40"
              />
            </div>
          </div>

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
                className="w-full bg-transparent py-3.5 text-left text-sm text-[var(--color-brown)] outline-none placeholder:text-right placeholder:text-[var(--color-brown)]/40"
                dir="ltr"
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
                placeholder="حداقل ۸ کاراکتر"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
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
            disabled={signUp.isPending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] py-4 text-sm font-bold text-white transition hover:bg-[var(--color-forest)]/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {signUp.isPending ? "در حال ثبت‌نام..." : "ایجاد حساب کاربری"}
            {!signUp.isPending && <ArrowLeft size={18} />}
          </button>

          <p className="text-center text-sm text-[var(--color-brown)]/70">
            قبلاً حساب ساخته‌اید؟
            <a
              href="/login"
              className="mr-2 font-bold text-[var(--color-forest)] transition hover:text-[var(--color-gold)]"
            >
              ورود به حساب
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
