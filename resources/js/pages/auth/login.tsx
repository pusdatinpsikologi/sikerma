import HeaderDesktop from "@/components/header-desktop";
import MobileNavigation from "@/components/mobile-navigation";
import { Button } from "@/components/ui/button";
import type { SharedInterface } from "@/types";
import { usePage } from "@inertiajs/react";

export default function Login() {
	const { sso_error } = usePage<SharedInterface>().props;

	const loginWithSSO = () => {
		window.location.href = "/auth/redirect";
	};

	const loginWithGoogle = () => {
		window.location.href = "/auth/redirect?idp_hint=google";
	};

	return (
		<>
			<div>
				<HeaderDesktop isAuthenticated={false} />

				{/* mobile view */}
				<div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
					<img src="/sikerma-logo.svg" alt="Sikerma Logo" className="w-32" />
				</div>

				<div className="hidden lg:block">
					<div className="absolute inset-x-0 top-40 z-30 flex items-center justify-center">
						<div className="z-10 w-[478px] rounded-[40px] lg:bg-white lg:shadow-login-card">
							<div className="space-y-7 px-[70px] pt-[70px]">
								<p className="font-quicksand text-xl font-bold">Login</p>
								<div className="space-y-8">
									<Button
										type="button"
										className="text-meteorite pointer-events-auto mt-4 w-full bg-yellow-ui font-semibold hover:bg-yellow-400"
										onClick={loginWithSSO}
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
											onClick={loginWithGoogle}
										>
											<img
												src="/google-icon.svg"
												alt="google"
												className="h-6 w-6"
											/>
											Google
										</Button>
										{sso_error && (
											<div className="pt-2 text-center font-inter text-xs text-red-600">
												{sso_error}
											</div>
										)}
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
					</div>
				</div>

				{/*  ============== DEKSTOP VIEW ============== */}
				<div className="absolute top-40 left-0 z-20 hidden lg:block">
					<img src="/hand-white.svg" alt="white hand" className="w-[85%]" />
				</div>

				<div className="absolute right-0 max-sm:hidden opacity-60 grayscale">
					<img
						src="/people.avif"
						alt="crowds"
						fetchPriority="high"
						decoding="sync"
						width="800"
						height="500"
						className="h-[500px] w-full mask-b-from-72 mask-l-from-70% object-cover object-right"
					/>
				</div>

				<img
					src="/rectangle-login.avif"
					alt="rectangle login"
					width="100%"
					fetchPriority="high"
					decoding="async"
					className="h-[500px] max-sm:hidden"
				/>

				{/*  ============== MOBILE VIEW ============== */}

				<div>
					<div className="absolute top-44 -left-9 z-20 lg:hidden">
						<img src="/small-hand.svg" alt="white hand" className="w-[80%]" />
					</div>

					<div className="absolute inset-x-0 lg:hidden opacity-60 grayscale">
						<img
							src="/small-people.avif"
							alt="crowds"
							fetchPriority="high"
							decoding="sync"
							width="800"
							height="300"
							className="h-[300px] w-full mask-b-from-80% object-cover object-center"
						/>
					</div>

					<img
						src="/blue-ellipse.png "
						alt="blue ellipse "
						width="100%"
						className="h-[300px] lg:hidden"
					/>
				</div>

				<div className="fixed bottom-4 z-20 w-full space-y-7 px-[30px] pb-14 lg:hidden">
					<p className="m-2 font-quicksand text-xl font-bold">Login</p>
					<div className="space-y-4">
						<Button
							type="button"
							className="text-meteorite pointer-events-auto mt-4 w-full bg-yellow-ui font-semibold hover:bg-yellow-400"
							onClick={loginWithSSO}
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
								onClick={loginWithGoogle}
							>
								<img src="/google-icon.svg" alt="google" className="h-6 w-6" />
								Google
							</Button>
							{sso_error && (
								<div className="pt-2 text-center font-inter text-xs text-red-600">
									{sso_error}
								</div>
							)}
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

			<MobileNavigation />
		</>
	);
}
