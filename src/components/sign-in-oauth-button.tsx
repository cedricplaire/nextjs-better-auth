"use client"

import { Button } from "@/components/ui/button"
import { signIn } from "@/lib/auth-client"
import { useState } from "react"
import { toast } from "sonner"

interface SignInOAuthButtonProps {
    provider: "google" | "github"
    signUp?: boolean
}

export default function SignInOAuthButton({provider, signUp}: SignInOAuthButtonProps) {
    const [isPending, setIsPending] = useState(false);

    async function handleClick() {
        await signIn.social({
            provider,
            callbackURL: "/profile",
            errorCallbackURL: "/auth/login/error",
            fetchOptions: {
                onRequest: () => {
                    setIsPending(true)
                },
                onResponse: () => {
                    setIsPending(false)
                },
                onError: (ctx) => {
                    toast.error(ctx.error.message)
                },
                onSuccess: () => {}
            }
        })
    };

    const action = signUp ? "Up" : "In";
    const providerName = provider === "google" ? "Google" : "Github";
    return (
        <Button disabled={isPending} onClick={handleClick} size={"sm"} className="w-full justify-center flex p-4">
            Sign {action} with {providerName}
        </Button>
    )
}