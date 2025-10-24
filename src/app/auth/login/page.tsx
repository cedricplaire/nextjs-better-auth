import { LoginForm } from "@/components/login-form";
import ReturnButton from "@/components/return-button";
import Link from "next/link";


export default function Page() {
    return (
        <div className="px-8 py-16 container mx-auto max-w-5xl space-y-8">
            <div className="space-x-8">
                <ReturnButton href="/" label="Home" />
                <h1 className="text-3-xl font-bold">Sign In</h1>
            </div>

            <LoginForm />
            <p className="text-muted-foreground text-sm">
                Don&apos;t have an account ?{" "}
                <Link href={"/auth/register"} className="hover:text-foreground">
                    Register
                </Link>
            </p>
        </div>
    )
}