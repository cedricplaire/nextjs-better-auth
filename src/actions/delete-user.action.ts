"use server"

import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import prisma from "@/lib/prisma"
import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { revalidatePath } from "next/cache";

export async function deleteUserAction({userId}: {userId: string}) {
    const headersList = await headers();
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session) throw new Error("Unauthorized");

    if (session.user.role != "ADMIN" || session.user.id === userId) {
        throw new Error("FORBIDEN")
    };

    try {
        await prisma.user.delete({
            where: {
                id: userId,
                role: "USER"
            }
        })
        if (session.user.id === userId) {
            await auth.api.signOut({
                headers: headersList,
            })
            redirect("/auth/sign-in");
        }

        revalidatePath("/admin/dashboard")
        return { error: null };
    } catch(err) {
        if (isRedirectError(err)) {
            throw err
        }

        if (err instanceof Error) {
            return { error: err.message}
        }
        return { error: "Internal server error."}
    }
}