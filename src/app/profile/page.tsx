import React from "react";
import ReturnButton from "@/components/return-button";
import { SignOutButton } from "@/components/sign-out-button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function Page() {
  
    const session = await auth.api.getSession({
        headers: await headers()
    });
    if (!session) {
        return <p className="text-destructive">Unhautorized</p>
    }

  return (
    <div className="px-8 py-16 container mx-auto max-w-5xl space-y-8">
      <div className="space-x-8">
        <ReturnButton href="/" label="Home" />
        <h1 className="text-3-xl font-bold">Register</h1>
      </div>

        <SignOutButton />

      <pre className="text-sm overflow-clip">
        {JSON.stringify(session, null, 2)}
      </pre>
    </div>
  );
}
