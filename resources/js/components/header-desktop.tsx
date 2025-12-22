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
import CustomTag from "./custom-tag";

export default function HeaderDesktop({
	isAuthenticated,
	classNames,
	isDashboard,
	notifications,
}: {
	isAuthenticated: boolean;
	classNames?: string;
	isDashboard?: boolean;
	notifications?: NotificationInterface | undefined;
}) {
	const getBackgroundColorCard = (type: string) => {
		if (type === "Usulan Disetujui") {
			return "bg-green-pale shadow-green-card";
		}
		if (type === "Usulan Baru" || type === "Revisi") {
			return "bg-blue-pale shadow-blue-card";
		}
		if (
			type === "Usulan Dibatalkan Pengaju" ||
			type === "Usulan Masuk Tenggat Waktu"
		) {
			return "bg-red-pale shadow-red-card";
		}

		if (type === "Usulan akan Tenggat Waktu" || type === "Kontrak Deadline") {
			return "bg-yellow-pale shadow-yellow-card";
		}
	};

	const getIconBasedOnNotificationType = (type: string) => {
		if (type === "Usulan akan Tenggat Waktu" || type === "Kontrak Deadline") {
			return (
				<img
					src="/warning-dialog.svg"
					alt="Warning Confirmation Icon"
					className="my-auto h-[27px] w-[27px]"
				/>
			);
		}

		if (type === "Usulan Masuk Tenggat Waktu") {
			return (
				<img
					src="/warning-red.svg"
					alt="Warning Deadline Icon"
					className="my-auto h-[27px] w-[27px]"
				/>
			);
		}

		return (
			<img
				src="/doc.svg"
				alt="Doc Icon"
				className="my-auto h-[19px] w-[19px]"
			/>
		);
	};

	const getRedirectPageURL = (notification_title: string) => {
		if (
			notification_title.includes("Usulan") ||
			notification_title.includes("Kontrak")
		) {
			return "cooperative-contracts";
		}

		if (
			notification_title.includes("Kegiatan") ||
			notification_title.includes("Pembayaran")
		) {
			return "activities";
		}
	};

	const getTabName = (type: string) => {
		if (
			type === "Usulan Baru" ||
			type === "Usulan akan Tenggat Waktu" ||
			type === "Usulan Masuk Tenggat Waktu" ||
			type === "Usulan Dibatalkan Pengaju" ||
			type === "Usulan Dibatalkan Otomatis" ||
			type === "Usulan Telah Direvisi" ||
			type === "Permintaan Revisi Usulan" ||
			type === "Usulan Disetujui" ||
			type === "Usulan Ditolak"
		) {
			return "pengajuan";
		}
		if (type.includes("Kontrak")) {
			return "kontrak";
		}
		if (type.includes("Jatuh Tempo")) {
			return "pembayaran";
		}
	};

	const unread_notification = notifications?.detail?.filter(
		(detail) => detail.read_at === null,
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
								<SheetContent className="sm:max-w-[500px] p-4 overflow-y-auto">
									<SheetHeader>
										<div className="flex gap-3">
											<SheetTitle className="font-bold text-3xl">
												Notifikasi
											</SheetTitle>

											<CustomTag classNames="bg-[#EB0000] w-fit p-2">
												<p className="text-[13px]">
													{notifications?.unread_notification} belum dibaca
												</p>
											</CustomTag>
										</div>
										<SheetDescription hidden />
									</SheetHeader>
									{notifications?.detail?.map((detail) => (
										<button
											key={detail.app_id}
											type="button"
											className="space-y-2 focus:outline-none focus:ring-0 focus:ring-offset-0 cursor-pointer"
											onClick={() => {
												if (detail.read_at === null) {
													router.post(`/notif/${detail.app_id}/read`, {
														url: getRedirectPageURL(detail.title),
														tab: getTabName(detail.type),
													});
												}
											}}
										>
											<CustomCard
												className={`flex flex-col gap-2 px-4 py-2 border-none ${getBackgroundColorCard(detail.type)} `}
											>
												<div className="flex gap-5">
													{getIconBasedOnNotificationType(detail.type)}

													<p className="text-[17px] font-medium">
														{parse(detail.title)}
													</p>
													{detail.read_at === null && (
														<div className="w-2.5 h-2.5 bg-[#EB0000] rounded-full my-auto" />
													)}
												</div>
												<p className="text-sm text-meteorite text-left">
													{parse(detail.body)}
												</p>
												<p className="text-right text-light-gray text-sm">
													{detail.created_at_human}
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
