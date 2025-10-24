import React from "react";
import ReturnButton from "@/components/return-button";
import { SignOutButton } from "@/components/sign-out-button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function Page() {
  
    const session = await auth.api.getSession({
        headers: await headers()
    });
    if (!session) redirect("/auth/login");

  return (
    <div className="px-8 py-16 container mx-auto max-w-5xl space-y-8">
      <div className="space-x-8">
        <ReturnButton href="/" label="Home" />
        <h1 className="text-3-xl font-bold">Register</h1>
      </div>
      <div className="flex items-center gap-2">
        {session.user.role === "ADMIN" && (
        <Button size="sm" asChild>
          <Link href={"/admin/dashboard"}>Admin Dashboard</Link>
        </Button>
        )}
      </div>
        <SignOutButton />

      <pre className="text-sm overflow-clip">
        {JSON.stringify(session, null, 2)}
      </pre>
    </div>
  );
}
