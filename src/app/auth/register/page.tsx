import { RegisterForm } from "@/components/register-form";
import Link from "next/link"
import ReturnButton from "@/components/return-button";

export default function Page() {
    return (
        <div className="px-8 py-16 container mx-auto max-w-5xl space-y-8">
            <div className="space-x-8">
                <ReturnButton href="/" label="Home" />
                <h1 className="text-3-xl font-bold">Register</h1>
            </div>

            <RegisterForm />
            <p className="text-muted-foreground text-sm">
                Already have an account ?{" "}
                <Link href={"/auth/login"} className="hover:text-foreground">
                    Login
                </Link>
            </p>
        </div>
    )
}