"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { TrashIcon } from "lucide-react"
import { deleteUserAction } from "@/actions/delete-user.action"
import { toast } from "sonner"

interface DeleteUserButtonProps {
    userId: string
}

export const DeleteUserButton = ( {userId}: DeleteUserButtonProps) => {
    const [isPending, setIsPending] = useState(false);
    async function handleClick() {
        setIsPending(true)
        const {error} = await deleteUserAction({userId})
        if (error) {
            toast.error(error)
        } else {
            toast.success("User deleted successfuly.")
        }
        setIsPending(false)
    }
    return <Button
        size="icon"
        variant="destructive"
        className="size-7 rounded-sm"
        disabled={isPending}
        onClick={handleClick}
    >
        <span className="sr-only text-center">Delete User</span>
        <TrashIcon />
    </Button>;
}

export const PlaceholderDeleteUserButton = () => {
  return (
    <Button
      size="icon"
      variant="destructive"
      className="size-7 rounded-sm"
      disabled
    >
        <TrashIcon />
      <span className="sr-only text-center">Delete User</span>
    </Button>
  );
};