"use client"

import { StarIcon } from "lucide-react"
import React, { useRef, useState } from "react"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";

export default function MagicLinkLoginForm() {
    const [isPending, setIsPending] = useState(false);
    const ref = useRef<HTMLDetailsElement>(null)

    async function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
        evt.preventDefault();
        const formData = new FormData(evt.target as HTMLFormElement);
        const email = String(formData.get("email"));
        if (!email) return toast.error("Please enter your email");
        await signIn.magicLink({
            email,
            name: email.split("@")[0],
            callbackURL: ("/profile"),
            fetchOptions: {
                onRequest: () => {
                    setIsPending(true);
                },
                onResponse: () => {
                    setIsPending(false)
                },
                onError: (ctx) => {
                    toast.error(ctx.error.message)
                },
                onSuccess: () => {
                    toast.success("Check your EMails for the Magic Link!");
                    if (ref.current) ref.current.open = false;
                    (evt.target as HTMLFormElement).reset();
                }
            }
        })
    }
    return (
        <details ref={ref} className="max-w-sm rounded-md border border-purple-600, overflow-hidden">
            <summary 
            className="flex gap-2 intems-center px-3 py-2 cursor-pointer bg-purple-600 text-white hover:bg-purple-600/75 transition">
                Try Magic-Link <StarIcon size={20} className="mt-0.5 hover:fill-white" />
            </summary>
            <form onSubmit={handleSubmit} className="px-2 py-1">
                <Label htmlFor="email" className="sr-only">Email</Label>
                <div className="flex gap-2 items-center">
                    <Input type="email" name="email" id="email" placeholder="Enter Your Email" />
                    <Button size={"sm"} disabled={isPending}>Send</Button>
                </div>
            </form>
        </details>
    )
}