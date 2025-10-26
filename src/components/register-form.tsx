"use client"

import React, { useState } from 'react'
import { toast } from 'sonner';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';
import { signUpEmailAction } from '@/actions/sign-up-email.action';

export const RegisterForm = () => {
    const [isPending, setIsPending] = useState(false);
    const router = useRouter();

    async function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
        evt.preventDefault();
        setIsPending(true);
        const formData = new FormData(evt.currentTarget);
        const { error } = await signUpEmailAction(formData);

        if (error) {
            toast.error(error)
            setIsPending(false);
        } else {
            toast.success("Registration success, Verify your ymail")
            router.push("/auth/register/success")
        }
    }
  return (
    <form onSubmit={handleSubmit} className='max-w-sm w-full space-y-4'>
        <div className="space-y-2">
            <Label htmlFor='name'>Name</Label>
            <Input name='name' id='name'></Input>
        </div>

        <div className="space-y-2">
            <Label htmlFor='email'>Email</Label>
            <Input type='email' name='email' id='email'></Input>
        </div>

        <div className="space-y-2">
            <Label htmlFor='password'>Password</Label>
            <Input type='password' name='password' id='password'></Input>
        </div>
        <Button title='register' type='submit' className="w-full" disabled={isPending}>
            Register
        </Button>
    </form>
  )
}
