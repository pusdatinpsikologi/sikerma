import CustomCard from "@/components/custom-card";
import CustomTag from "@/components/custom-tag";
import MobileNavigation from "@/components/mobile-navigation";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { useKeycloakAutoRefresh } from "@/hooks/use-refresh-token";
import type { SharedInterface } from "@/types";
import { router, usePage } from "@inertiajs/react";
import parse from "html-react-parser";

export default function MobileLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const { component } = usePage();
	const { notifications, auth } = usePage<SharedInterface>().props;
	const unread_notification = notifications?.detail?.filter(
		(detail) => detail.read_at === null,
	);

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
				src="/doc-icon.svg"
				alt="Doc Icon"
				className="my-auto h-[19px] w-[19px]"
			/>
		);
	};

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
			return "bg-[#FFFFED] shadow-card";
		}
	};

	useKeycloakAutoRefresh(auth.token);

	return (
		<div className="relative lg:hidden">
			<div className="absolute top-5 right-10 z-20">
				<div className="flex gap-3">
					<button
						className="border-grey-bone"
						onClick={() => router.visit("/faq")}
						type="button"
					>
						<div className="border-[#CADAE6] border bg-white rounded-[9px] p-2">
							<img src="/faq-icon.svg" alt="Bell Icon" className="w-4" />
						</div>
					</button>
					<Sheet>
						<SheetTrigger asChild>
							<div className="border-grey-bone">
								<div className="relative">
									{unread_notification && unread_notification?.length > 0 && (
										<div className="w-2.5 h-2.5 bg-[#EB0000] rounded-full absolute -right-0.5 -top-0" />
									)}
									<div className="border-[#CADAE6] border bg-white rounded-[9px] p-2">
										<img src="/bell-icon.svg" alt="Bell Icon" className="w-4" />
									</div>
								</div>
							</div>
						</SheetTrigger>
						<SheetContent className="sm:max-w-[500px] p-4 overflow-y-auto">
							<SheetHeader>
								<div className="flex gap-3">
									<SheetTitle className="font-bold text-xl my-auto">
										Notifikasi
									</SheetTitle>

									<CustomTag classNames="bg-[#EB0000] w-[130px] p-2">
										<p className="text-[13px] text-center">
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
										<div className="flex gap-3">
											{getIconBasedOnNotificationType(detail.type)}

											<p className="text-sm text-left font-medium">
												{parse(detail.title)}
											</p>
											{detail.read_at === null && (
												<div className="w-2.5 h-2.5 bg-[#EB0000] rounded-full my-auto" />
											)}
										</div>
										<p className="text-sm text-meteorite text-left text-[13px]">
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
				</div>
			</div>
			<div className="absolute">
				<img
					src="/sikerma-bg-top.png"
					alt="Sikerma Background Top"
					width="100%"
					className="h-auto lg:hidden"
				/>
			</div>
			<div className="absolute top-[85px] right-0">
				<img
					src="/sikerma-bg-bottom.png"
					alt="Sikerma Background Top"
					width="100%"
					className="h-auto lg:hidden"
				/>
			</div>
			{children}
			{/* only show mobile navigation on index page */}
			{(component.includes("index") ||
				component.includes("dashboard") ||
				component.includes("actor") ||
				component.includes("faq")) && <MobileNavigation />}
		</div>
	);
}
