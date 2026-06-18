"use client";

import OrbBackground from "@/components/orb-background";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function AuthPage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4">
      <OrbBackground />
      <div className="relative z-10 w-full max-w-sm bg-background border border-secondary/30 rounded-2xl p-8 shadow-xl">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              Connect your Google account
            </h1>
            <p className="text-sm text-muted-foreground">
              Connect Gmail and Google Calendar to get started
            </p>
          </div>

          <Button variant="outline" className="w-full h-11 gap-2 font-normal">
            <Image
              src="/logo/google-calendar.svg"
              alt="Google"
              width={20}
              height={20}
            />
            Continue with Google
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By connecting, you agree to our{" "}
            <Link href="#" className="text-foreground hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="#" className="text-foreground hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
