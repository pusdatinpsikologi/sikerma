import BottomNav from '@/components/bottom-nav';
import { Button } from '@/components/ui/button';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    return (
        <div>
            <div className="relative">
                <div className="absolute top-0 z-20 lg:left-10">
                    <img
                        src="/fpsi-logo.svg"
                        alt="Fpsi Logo"
                        className="w-20 lg:w-36"
                    />
                </div>

                <div className="absolute top-10 right-16 z-20 hidden lg:block">
                    <img
                        src="/sikerma-logo.svg"
                        alt="Sikerma Logo"
                        className="w-28"
                    />
                </div>

                {/* mobile view */}
                <div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
                    <img
                        src="/sikerma-logo.svg"
                        alt="Sikerma Logo"
                        className="w-32"
                    />
                </div>

                {/* <div className="absolute inset-x-0 top-40 flex items-center justify-center">
                    <div className="z-10 w-[478px] rounded-[40px] lg:bg-white lg:shadow-login-card">
                        <div className="space-y-7 px-[70px] pt-[70px]">
                            <p className="font-quicksand text-xl font-bold">
                                Login
                            </p>
                            <div className="space-y-8">
                                <Button
                                    type="button"
                                    className="text-meteorite pointer-events-auto mt-4 w-full bg-yellow-ui font-semibold hover:bg-yellow-400"
                                    // onClick={loginWithSSO}
                                >
                                    Login dengan SSO
                                </Button>
                                <div className="space-y-1">
                                    <div className="pb-2 text-center font-inter text-sm">
                                        atau Login dengan
                                    </div>
                                    <Button
                                        type="button"
                                        className="pointer-events-auto w-full border bg-white text-black hover:bg-[#E5E7EB]/30 active:bg-[#E5E7EB]"
                                        // onClick={loginWithGoogle}
                                    >
                                        <img
                                            src="/google-icon.svg"
                                            alt="google"
                                            className="h-6 w-6"
                                        />
                                        Google
                                    </Button>
                                </div>
                            </div>
                            <div className="pt-10">
                                <img
                                    src="/avatar-login.svg"
                                    alt="Avatar Login"
                                    className="opacity-[80%]"
                                />
                            </div>
                        </div>
                    </div>
                </div> */}

                {/* <AuthLayout
                    title="Log in to your account"
                    description="Enter your email and password below to log in"
                >
                    <Head title="Log in" />

                    <Form
                        {...AuthenticatedSessionController.store.form()}
                        resetOnSuccess={['password']}
                        className="flex flex-col gap-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">
                                            Email address
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="email@example.com"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="grid gap-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="password">
                                                Password
                                            </Label>
                                            {canResetPassword && (
                                                <TextLink
                                                    href={request()}
                                                    className="ml-auto text-sm"
                                                    tabIndex={5}
                                                >
                                                    Forgot password?
                                                </TextLink>
                                            )}
                                        </div>
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="Password"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <Checkbox
                                            id="remember"
                                            name="remember"
                                            tabIndex={3}
                                        />
                                        <Label htmlFor="remember">
                                            Remember me
                                        </Label>
                                    </div>

                                    <Button
                                        type="submit"
                                        className="mt-4 w-full"
                                        tabIndex={4}
                                        disabled={processing}
                                        data-test="login-button"
                                    >
                                        {processing && (
                                            <LoaderCircle className="h-4 w-4 animate-spin" />
                                        )}
                                        Log in
                                    </Button>
                                </div>

                                <div className="text-center text-sm text-muted-foreground">
                                    Don't have an account?{' '}
                                    <TextLink href={register()} tabIndex={5}>
                                        Sign up
                                    </TextLink>
                                </div>
                            </>
                        )}
                    </Form>

                    {status && (
                        <div className="mb-4 text-center text-sm font-medium text-green-600">
                            {status}
                        </div>
                    )}
                </AuthLayout> */}

                {/*  ============== DEKSTOP VIEW ============== */}
                <div className="absolute top-[30%] left-0 z-20 hidden lg:block">
                    <img
                        src="/hand-white.svg"
                        alt="white hand"
                        className="w-[85%]"
                    />
                </div>

                <div className="absolute right-0 hidden lg:block">
                    <img
                        src="/people.png"
                        alt="crowds"
                        className="h-[500px] w-full mask-b-from-72 mask-l-from-70% object-cover object-right mix-blend-luminosity"
                    />
                </div>

                <img
                    src="/rectangle-login.png "
                    alt="rectangle login"
                    width="100%"
                    className="hidden h-[500px] lg:block"
                />

                {/*  ============== MOBILE VIEW ============== */}

                <div>
                    <div className="absolute top-[60%] -left-10 z-20 lg:hidden">
                        <img
                            src="/small-hand.svg"
                            alt="white hand"
                            className="w-[80%]"
                        />
                    </div>

                    <div className="absolute inset-x-0 lg:hidden">
                        <img
                            src="/small-people.png"
                            alt="crowds"
                            className="h-[300px] w-full mask-b-from-80% object-cover object-center mix-blend-luminosity"
                        />
                    </div>

                    <img
                        src="/blue-ellipse.png "
                        alt="blue ellipse "
                        width="100%"
                        className="h-[300px] lg:hidden"
                    />
                </div>

                <div className="absolute z-20 w-full space-y-7 px-[30px] pb-14 lg:hidden">
                    <p className="m-2 font-quicksand text-xl font-bold">
                        Login
                    </p>
                    <div className="space-y-4">
                        <Button
                            type="button"
                            className="text-meteorite pointer-events-auto mt-4 w-full bg-yellow-ui font-semibold hover:bg-yellow-400"
                            // onClick={loginWithSSO}
                        >
                            Login dengan SSO
                        </Button>
                        <div className="space-y-1">
                            <div className="pb-2 text-center font-inter text-sm">
                                atau Login dengan
                            </div>
                            <Button
                                type="button"
                                className="pointer-events-auto w-full border bg-white text-black hover:bg-[#E5E7EB]/30 active:bg-[#E5E7EB]"
                                // onClick={loginWithGoogle}
                            >
                                <img
                                    src="/google-icon.svg"
                                    alt="google"
                                    className="h-6 w-6"
                                />
                                Google
                            </Button>
                        </div>
                    </div>
                    <div className="flex w-full items-center justify-center pt-5">
                        <img
                            src="/avatar-login.svg"
                            alt="Avatar Login"
                            className="w-[364px] opacity-[80%]"
                        />
                    </div>
                </div>
            </div>

            <BottomNav />
        </div>
    );
}
