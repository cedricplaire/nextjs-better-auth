import React from "react";
import ReturnButton from "@/components/return-button";
import { SignOutButton } from "@/components/sign-out-button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { ChangePasswordForm } from "@/components/change-password-form"
import { UpdateUserForm } from "@/components/update-user-form";

export default async function Page() {
  const headersList = await headers();

  const session = await auth.api.getSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");

  const FULL_POST_ACCES = await auth.api.userHasPermission({
    headers: headersList,
    body: {
      userId: session.user.id,
      permission: {
        posts: ["update", "delete"],
      },
    },
  });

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
      <div className="text-2xl font-bold">Permissions</div>
      <div className="space-x-4">
        <Button size="sm">MANAGE OWN POSTS</Button>
        <Button size="sm" disabled={!FULL_POST_ACCES.success}>
          MANAGE ALL POSTS
        </Button>
      </div>

      {session.user.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt="user image"
          src={session?.user?.image}
          className="size-32 border border-primary rounded-md object-cover"
        />
      ) : (
        <div className="size-32 border border-md rounded-md bg-primary text-primary-foreground flex items-center justify-center">
          <span className="uppercase text-lg font-bold">
            {session.user?.name.slice(0, 2)}
          </span>
        </div>
      )}
      <div className="flex flex-row mx-auto p-2 gap-2 space-y-4 space-x-4 rounded-b-md border border-t-8 border-blue-600">
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">Created At:</Label>
          <span className="uppercase text-sm font-bold">
            {session.session?.createdAt.toLocaleString()}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">Updated At:</Label>
          <span className="uppercase text-sm font-bold">
            {session.session?.updatedAt.toLocaleString()}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">Expire At:</Label>
          <span className="uppercase text-sm font-bold">
            {session.session?.expiresAt.toLocaleString()}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">IP Address:</Label>
          <span className="uppercase text-sm font-bold">
            {session.session?.ipAddress}
          </span>
        </div>
      </div>
      <div className="flex flex-row mx-auto gap-2 space-y-4 space-x-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">Session ID:</Label>
          <span className="uppercase text-sm font-bold">
            {session.session?.id}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">User ID:</Label>
          <span className="uppercase text-sm font-bold">
            {session.session.userId}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">Token:</Label>
          <span className="uppercase text-sm font-bold">
            {session.session?.token}
          </span>
        </div>
      </div>
      <div className="flex flex-row mx-auto gap-2 space-y-4 space-x-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">User-Agent:</Label>
          <span className="uppercase text-sm font-bold">
            {session.session?.userAgent}
          </span>
        </div>
      </div>
      <pre className="text-sm overflow-clip">
        {JSON.stringify(session, null, 2)}
      </pre>
      <div className="space-y-4 p-4 rounded-b-md border border-t-8 border-blue-600">
        <h2 className="text-2xl font-bold">Update User</h2>
        <UpdateUserForm
          name={session.user.name}
          image={session.user.image ?? ""}
        />
      </div>
      <div className="space-y-4 p-4 rounded-b-md border border-t-8 border-red-600">
        <h2 className="text-2xl font-bold">Change Password</h2>
        <ChangePasswordForm />
      </div>
    </div>
  );
}
