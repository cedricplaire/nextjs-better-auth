import ReturnButton from "@/components/return-button"

interface PageProps {
    searchParams: Promise<{error: string}>
}

export default async function Page({searchParams}: PageProps) {
    const sp = await searchParams;
  return (
    <div className="px-8 py-16 container mx-auto max-w-5xl space-y-8">
      <div className="space-y-4">
        <ReturnButton href="/auth/login" label="Login" />
        <h1 className="text-3-xl font-bold">Login Error</h1>
      </div>
      <p className="text-destructive">
        {sp.error === "account_not_linked"
        ? "This account is already linked to another signIn method"
    : "Oop's Something went wrong, please try again."}
      </p>
    </div>
  )
}