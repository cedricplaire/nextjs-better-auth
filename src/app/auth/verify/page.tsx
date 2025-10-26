import ReturnButton from "@/components/return-button"
import { SendVerificationEmailForm } from "@/components/send-verification-email-form";
import { redirect } from "next/navigation";

interface PageProps {
    searchParams: Promise<{error: string}>
}

export default async function Page({searchParams}: PageProps) {
    const error = (await searchParams).error;
    if (!error) redirect("/profile");
  return (
    <div className="px-8 py-16 container mx-auto max-w-5xl space-y-8">
      <div className="space-y-4">
        <ReturnButton href="/auth/login" label="Login" />
        <h1 className="text-3-xl font-bold">Verify Email</h1>
      </div>
      <p className="text-destructive">
        {error === "token_expired" || error === "invalid_token"
        ? "Your token is invalid or expired. Please request a new one"
        : error === "email_not_verified" 
        ? "Please verify your email. or request a new verification below"
        : "Oop's Something went wrong, please try again."}
      </p>
      <SendVerificationEmailForm />
    </div>
  )
}