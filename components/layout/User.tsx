"use client";
import { useState } from "react";
import { useAuth } from "@appwrite.io/react";
import { UserRound, LogOut, Mail, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const User = () => {
  const { user, isLoading, signOut } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  if (isLoading) return null;

  if (!user) {
    return (
      <Link
        href="/login"
        className="flex items-center gap-2 rounded-xl bg-[var(--color-forest)] px-4 py-2.5 text-sm font-medium text-white transition !text-white hover:bg-[var(--color-forest)]/90"
      >
        <UserRound size={18} />
        ورود به حساب
      </Link>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-xl border border-[var(--color-beige)] bg-[var(--color-white)] px-3 py-2 text-[var(--color-forest)] transition hover:border-[var(--color-gold)]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-cream)]">
          <UserRound size={19} />
        </span>

        <span className="max-w-28 truncate text-sm font-semibold">
          {user.name}
        </span>

        <ChevronDown
          size={16}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <>
          <button
            aria-label="بستن منو"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />

          <div className="absolute left-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-[var(--color-beige)] bg-[var(--color-white)] shadow-[0_12px_35px_rgba(32,59,43,0.12)]">
            <div className="border-b border-[var(--color-beige)] bg-[var(--color-cream)] p-4">
              <p className="font-bold text-[var(--color-forest)]">
                {user.name}
              </p>

              <div className="mt-2 flex items-center gap-2 text-xs text-[var(--color-brown)]/70">
                <Mail size={14} />
                <span dir="ltr" className="truncate">
                  {user.email}
                </span>
              </div>
            </div>

            <div className="p-2">
              <button
                type="button"
                disabled={signOut.isPending}
                onClick={() =>
                  signOut.signOut({
                    onSuccess: () => {
                      setOpen(false);
                      router.refresh();
                    },
                  })
                }
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              >
                <LogOut size={18} />
                {signOut.isPending ? "در حال خروج..." : "خروج از حساب"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default User;
