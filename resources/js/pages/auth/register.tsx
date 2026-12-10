import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle, UserPlus } from 'lucide-react';
import { type FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

interface RegisterForm {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function Register() {
    const { data, setData, post, processing, errors, reset } =
        useForm<RegisterForm>({
            name: '',
            email: '',
            password: '',
            password_confirmation: '',
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout
            title="Create Your Account"
            description="Register to access the printing job order management system."
        >
            <Head title="Create Account" />

            <form className="flex flex-col gap-6" onSubmit={submit}>
                <div className="mb-1 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D6AD60]/10">
                        <UserPlus className="h-5 w-5 text-[#D6AD60]" />
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold text-white">
                            Registration Details
                        </h2>
                        <p className="text-xs text-gray-400">
                            Fill in the information below.
                        </p>
                    </div>
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="name" className="text-gray-200">
                        Full Name
                    </Label>

                    <Input
                        id="name"
                        type="text"
                        required
                        autoFocus
                        tabIndex={1}
                        autoComplete="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        disabled={processing}
                        placeholder="Enter your full name"
                        className="border-white/10 bg-[#101827] text-white placeholder:text-gray-500 focus-visible:ring-[#D6AD60]"
                    />

                    <InputError message={errors.name} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="email" className="text-gray-200">
                        Email Address
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        required
                        tabIndex={2}
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        disabled={processing}
                        placeholder="email@example.com"
                        className="border-white/10 bg-[#101827] text-white placeholder:text-gray-500 focus-visible:ring-[#D6AD60]"
                    />

                    <InputError message={errors.email} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="password" className="text-gray-200">
                        Password
                    </Label>

                    <Input
                        id="password"
                        type="password"
                        required
                        tabIndex={3}
                        autoComplete="new-password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        disabled={processing}
                        placeholder="Create a password"
                        className="border-white/10 bg-[#101827] text-white placeholder:text-gray-500 focus-visible:ring-[#D6AD60]"
                    />

                    <InputError message={errors.password} />
                </div>

                <div className="grid gap-2">
                    <Label
                        htmlFor="password_confirmation"
                        className="text-gray-200"
                    >
                        Confirm Password
                    </Label>

                    <Input
                        id="password_confirmation"
                        type="password"
                        required
                        tabIndex={4}
                        autoComplete="new-password"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData('password_confirmation', e.target.value)
                        }
                        disabled={processing}
                        placeholder="Confirm your password"
                        className="border-white/10 bg-[#101827] text-white placeholder:text-gray-500 focus-visible:ring-[#D6AD60]"
                    />

                    <InputError message={errors.password_confirmation} />
                </div>

                <Button
                    type="submit"
                    tabIndex={5}
                    disabled={processing}
                    className="mt-2 w-full bg-[#D6AD60] font-semibold text-[#101827] hover:bg-[#E5BF79]"
                >
                    {processing ? (
                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <UserPlus className="mr-2 h-4 w-4" />
                    )}

                    {processing ? 'Creating Account...' : 'Create Account'}
                </Button>

                <div className="border-t border-white/10 pt-5 text-center text-sm text-gray-400">
                    Already have an account?{' '}
                    <TextLink
                        href={route('login')}
                        tabIndex={6}
                        className="font-semibold text-[#D6AD60] hover:text-[#E5BF79]"
                    >
                        Log in
                    </TextLink>
                </div>
            </form>
        </AuthLayout>
    );
}
