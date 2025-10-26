import ReturnButton from "@/components/return-button"

export default function Page() {
  return (
    <div className="px-8 py-16 container mx-auto max-w-5xl space-y-8">
      <div className="space-y-4">
        <ReturnButton href="/auth/login" label="Login" />
        <h1 className="text-3-xl font-bold">Success</h1>
      </div>
      <p className="text-muted-foreground">
        Registration Success! Please check your email for the verification link
      </p>
    </div>
  )
}