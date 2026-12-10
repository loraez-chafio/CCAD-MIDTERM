
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface LoginForm {
    email: string;
    password: string;
    remember: boolean;
}

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } =
        useForm<LoginForm>({
            email: '',
            password: '',
            remember: false,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Log in">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <main
                className="min-h-screen bg-white text-[#17253B]"
                style={{ fontFamily: "'Inter', sans-serif" }}
            >
                <div className="grid min-h-screen lg:grid-cols-2">

                    {/* LEFT SIDE - PRINTING IMAGE */}
                    <section className="relative flex min-h-[300px] flex-col justify-center overflow-hidden bg-[#17253B] p-8 sm:p-12 lg:min-h-screen lg:p-16">

                        <img
                            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=85"
                            alt="Professional printing and production workspace"
                            className="absolute inset-0 h-full w-full object-cover opacity-40"
                        />

                        {/* Dark overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#101C2D]/90 via-[#17253B]/75 to-[#17253B]/95" />

                        {/* Decorative gold accent */}
                        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#C4A66A]/20" />
                        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#C4A66A]/20" />

                        {/* Main Text */}
                        <div className="relative z-10 my-12 max-w-lg">
                            <div className="mb-6 h-1 w-14 rounded-full bg-[#C4A66A]" />

                            <h1
                                className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl"
                                style={{ fontFamily: "'Manrope', sans-serif" }}
                            >
                                Precision in
                                <br />
                                Every <span className="text-[#C4A66A]">Print.</span>
                            </h1>

                            <p className="mt-6 max-w-md text-sm leading-7 text-white/70 sm:text-base">
                                Manage printing jobs, monitor production,
                                organize client information, and keep your
                                business running efficiently.
                            </p>
                        </div>
                    </section>

                    {/* RIGHT SIDE - LOGIN FORM */}
                    <section className="flex min-h-screen items-center justify-center bg-[#F8F9FB] px-6 py-12 sm:px-12 lg:px-16">

                        <div className="w-full max-w-md">

                            {/* Heading */}
                            <div className="mb-9">
                                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#B39352]">
                                    Welcome Back
                                </p>

                                <h2
                                    className="text-3xl font-extrabold tracking-tight text-[#17253B] sm:text-4xl"
                                    style={{ fontFamily: "'Manrope', sans-serif" }}
                                >
                                    Sign in to your account
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-gray-500">
                                    Enter your credentials to access your
                                    printing management dashboard.
                                </p>
                            </div>

                            {/* Status message */}
                            {status && (
                                <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                                    {status}
                                </div>
                            )}

                            {/* Login Form */}
                            <form onSubmit={submit} className="space-y-6">

                                {/* Email */}
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="email"
                                        className="text-sm font-semibold text-[#26364B]"
                                    >
                                        Email Address
                                    </Label>

                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        placeholder="name@example.com"
                                        className="h-12 rounded-lg border-gray-200 bg-white px-4 text-sm shadow-sm transition focus-visible:border-[#B39352] focus-visible:ring-[#B39352]/20"
                                    />

                                    <InputError message={errors.email} />
                                </div>

                                {/* Password */}
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label
                                            htmlFor="password"
                                            className="text-sm font-semibold text-[#26364B]"
                                        >
                                            Password
                                        </Label>

                                        {canResetPassword && (
                                            <TextLink
                                                href={route('password.request')}
                                                className="text-xs font-semibold text-[#A58646] transition hover:text-[#17253B]"
                                                tabIndex={5}
                                            >
                                                Forgot password?
                                            </TextLink>
                                        )}
                                    </div>

                                    <Input
                                        id="password"
                                        type="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        placeholder="Enter your password"
                                        className="h-12 rounded-lg border-gray-200 bg-white px-4 text-sm shadow-sm transition focus-visible:border-[#B39352] focus-visible:ring-[#B39352]/20"
                                    />

                                    <InputError message={errors.password} />
                                </div>

                                {/* Remember Me */}
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id="remember"
                                        name="remember"
                                        tabIndex={3}
                                        checked={data.remember}
                                        onCheckedChange={(checked) =>
                                            setData('remember', checked === true)
                                        }
                                    />

                                    <Label
                                        htmlFor="remember"
                                        className="cursor-pointer text-sm font-medium text-gray-600"
                                    >
                                        Remember me
                                    </Label>
                                </div>

                                {/* Submit */}
                                <Button
                                    type="submit"
                                    tabIndex={4}
                                    disabled={processing}
                                    className="h-12 w-full rounded-lg bg-[#17253B] text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#243A57] hover:shadow-lg disabled:opacity-70"
                                >
                                    {processing ? (
                                        <>
                                            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                            Signing in...
                                        </>
                                    ) : (
                                        'Sign In'
                                    )}
                                </Button>
                            </form>

                            {/* Register */}
                            <div className="mt-8 text-center text-sm text-gray-500">
                                Don't have an account?{' '}
                                <TextLink
                                    href={route('register')}
                                    tabIndex={6}
                                    className="font-semibold text-[#A58646] transition hover:text-[#17253B]"
                                >
                                    Create an account
                                </TextLink>
                            </div>

                            <div className="mt-12 border-t border-gray-200 pt-6 text-center">
                                <p className="text-xs leading-5 text-gray-400">
                                    Commercial Printing Press Job Order
                                    <br />
                                    Billing System
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}
