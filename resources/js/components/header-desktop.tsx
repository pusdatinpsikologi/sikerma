import { cn } from "@/lib/utils";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "./ui/sheet";
import type { NotificationInterface } from "@/types";
import parse from "html-react-parser";
import CustomCard from "./custom-card";
import { router } from "@inertiajs/react";

export default function HeaderDesktop({
	isAuthenticated,
	classNames,
	isDashboard,
	notifications,
}: {
	isAuthenticated: boolean;
	classNames?: string;
	isDashboard?: boolean;
	notifications?: NotificationInterface[] | undefined;
}) {
	const getBackgroundColorCard = (notification_title: string) => {
		if (notification_title === "Disetujui") {
			return "bg-green-pale shadow-green-card";
		}
		if (
			notification_title === "<b>Usulan Baru</b>" ||
			notification_title === "Revisi"
		) {
			return "bg-blue-pale shadow-blue-card";
		}
		if (notification_title === "<b>Usulan Dibatalkan Pengaju</b>") {
			return "bg-red-pale shadow-red-card";
		}
	};

	const getRedirectPageURL = (notification_title: string) => {
		if (notification_title.includes("Usulan")) {
			return "cooperative-contracts";
		}
	};

	const getTabName = (notification_title: string) => {
		if (notification_title.includes("Usulan")) {
			return "pengajuan";
		}
	};

	const unread_notification = notifications?.filter(
		(notification) => notification.read_at === null,
	);

	return (
		<div className="relative">
			<div className="absolute top-0 z-20 hidden lg:left-5 lg:block">
				<img src="/fpsi-logo.svg" alt="Fpsi Logo" className="w-20 lg:w-28" />
			</div>

			{!isAuthenticated ? (
				<div className="absolute top-10 right-16 z-20 hidden lg:block">
					<img
						src="/sikerma-logo.svg"
						alt="Sikerma Logo Before Login"
						className="w-28"
					/>
				</div>
			) : (
				<div
					className={cn(
						"absolute top-12 right-48 z-20 hidden lg:block",
						classNames,
					)}
				>
					<div className="flex gap-8">
						{isDashboard && (
							<Sheet>
								<SheetTrigger asChild>
									<div className="pr-8 border-r border-grey-bone cursor-pointer">
										<div className="relative">
											{unread_notification &&
												unread_notification?.length > 0 && (
													<div className="w-2.5 h-2.5 bg-[#EB0000] rounded-full absolute -right-0.5 -top-0" />
												)}
											<div className="border-[#CADAE6] border bg-white rounded-[9px] p-2">
												<img
													src="/bell-icon.svg"
													alt="Bell Icon"
													className="w-4"
												/>
											</div>
										</div>
									</div>
								</SheetTrigger>
								<SheetContent className="sm:max-w-[450px] p-4">
									<SheetHeader>
										<SheetTitle className="font-bold text-3xl">
											Notifikasi
										</SheetTitle>
										<SheetDescription hidden />
									</SheetHeader>
									{notifications?.map((notification) => (
										<button
											key={notification.app_id}
											type="button"
											className="space-y-2 focus:outline-none focus:ring-0 focus:ring-offset-0 cursor-pointer"
											onClick={() => {
												if (notification.read_at === null) {
													router.post(`/notif/${notification.app_id}/read`, {
														url: getRedirectPageURL(notification.title),
														tab: getTabName(notification.title),
													});
												}
											}}
										>
											<CustomCard
												className={`flex flex-col gap-2 px-4 py-2 border-none ${getBackgroundColorCard(notification.title)}`}
											>
												<div className="flex gap-5">
													<img
														src="/doc.svg"
														alt="Doc Icon"
														className="my-auto h-[19px] w-[19px]"
													/>
													<p className="text-[17px] font-medium">
														{parse(notification.title)}
													</p>
													{notification.read_at === null && (
														<div className="w-2.5 h-2.5 bg-[#EB0000] rounded-full my-auto" />
													)}
												</div>
												<p className="text-sm text-meteorite text-justify">
													{parse(notification.body)}
												</p>
												<p className="text-right text-light-gray text-sm">
													{notification.created_at_human}
												</p>
											</CustomCard>
										</button>
									))}
								</SheetContent>
							</Sheet>
						)}

						<img
							src="/sikerma-logo-desktop.svg"
							alt="Sikerma Logo After Login"
							className="w-36"
						/>
					</div>
				</div>
			)}
		</div>
	);
}
