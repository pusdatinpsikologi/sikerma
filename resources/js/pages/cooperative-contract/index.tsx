import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomFilter from "@/components/custom-filter";
import CustomTab from "@/components/custom-tab";
import CustomTabGroup from "@/components/custom-tab-group";
import CustomTag from "@/components/custom-tag";
import Search from "@/components/search";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useDebounce } from "@/hooks/use-debounce";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate } from "@/lib/utils";
import type { CooperativeContractList, SharedInterface } from "@/types";
import { Link, router, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function CooperativeContract() {
	const {
		proposal_submissions,
		cooperative_contracts,
		auth,
		contractTab,
		total_proposal,
		ongoing_proposal,
		completed_proposal,
		rejected_proposal,
	} = usePage<SharedInterface>().props;
	const user_role = auth.user.roles[0].name;
	const [filterName, setFilterName] = useState<string>("");
	const [searchQuery, setSearchQuery] = useState<string>("");

	const debounceSeach = useDebounce((query: string) => {
		router.get(
			`/cooperative-contract?tab=${contractTab}`,
			{ search: query || undefined, filter: filterName || undefined },
			{ preserveState: true, preserveScroll: true, replace: true },
		);
	}, 300);

	const createProposal = () => {
		router.visit("/proposal-submission/add");
	};

	const getTagColorForProposal = (status: string) => {
		if (status === "Disetujui") {
			return "bg-lime-green";
		}
		if (status === "Menunggu Persetujuan" || status === "Revisi") {
			return "bg-tight-blue";
		}
		if (status === "Ditolak" || status === "Dibatalkan") {
			return "bg-warm-red";
		}
		return "bg-smoke-gray";
	};

	const getTagColorForContract = (status: string) => {
		if (status === "Review" || status === "Final") {
			return "bg-tight-blue";
		}
		if (status === "Aktif") {
			return "bg-lime-green";
		}
		if (status === "Berakhir") {
			return "bg-warm-red";
		}
		return "bg-smoke-gray";
	};

	const getLatesStatusContract = (contract: CooperativeContractList) => {
		if (contract.latest_status === "Review") {
			return `/cooperative-contract/${contract.app_id}/in-review`;
		}
		if (contract.latest_status === "Final") {
			return `/cooperative-contract/${contract.app_id}/in-finalize`;
		}
		return `/cooperative-contract/${contract.app_id}/preview`;
	};

	const getDownloadURL = () => {
		if (contractTab === "kontrak") {
			return "/download-contract";
		}
		return "/download-proposal";
	};

	const hasLongTitle = cooperative_contracts.some(
		(contract) => contract.cooperation_name.length > 50,
	);

	return (
		<div>
			<MobileLayout>
				<div className="relative z-20 flex items-center justify-center lg:hidden">
					<div className="absolute inset-x-0 top-16 gap-4 space-y-10 pb-32">
						<div className="flex flex-col items-center justify-center space-y-4">
							<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
								Kerja Sama
							</p>

							<Search
								defaultValue={searchQuery}
								placeholder="Cari Kerja Sama"
								onChange={(e) => {
									setSearchQuery(e.target.value);
									debounceSeach(e.target.value);
								}}
							/>
						</div>

						{contractTab === "pengajuan" && (
							<div className="flex w-full flex-wrap justify-between px-5 mb-3">
								<div className="my-auto">
									<p className="text-left font-quicksand font-bold">
										Pengajuan
									</p>
								</div>
								<div className="flex gap-2">
									<CustomFilter
										placeholder="Semua Status"
										items={[
											{
												id: "Semua Status",
												value: "Semua Status",
												name: "Semua Status",
											},
											{
												id: "Menunggu Persetujuan",
												value: "Menunggu Persetujuan",
												name: "Menunggu Persetujuan",
											},
											{
												id: "Revisi",
												value: "Revisi",
												name: "Revisi",
											},
											{
												id: "Disetujui",
												value: "Disetujui",
												name: "Disetujui",
											},
											{
												id: "Ditolak",
												value: "Ditolak",
												name: "Ditolak",
											},
											{
												id: "Dibatalkan",
												value: "Dibatalkan",
												name: "Dibatalkan",
											},
										]}
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/cooperative-contract",
												{
													tab: contractTab,
													filter: e,
													search: searchQuery || undefined,
												},
												{
													preserveScroll: true,
													preserveState: true,
													replace: true,
												},
											);
										}}
									/>
									{user_role === "approver" && (
										<a href="/download-proposal" className="my-auto" download>
											<button type="button">
												<img
													src="/download-icon-black.svg"
													alt="Download Icon"
													className="h-4 w-4"
												/>
											</button>
										</a>
									)}
								</div>
							</div>
						)}

						{proposal_submissions?.length === 0 &&
							contractTab === "pengajuan" && (
								<div className="flex flex-col items-center justify-center gap-6 px-8 font-inter">
									<div>
										<img
											src="/empty-proposal.svg"
											alt="Empty Proposal"
											className="w-[243px]"
										/>
										<p className="text-center text-soft-gray">
											Belum ada pengajuan <br /> Kerja Sama
										</p>
									</div>
									{(user_role === "approver" ||
										user_role === "inisiator_eksekutor") && (
										<CustomButton
											text="Buat Pengajuan Baru"
											variant={"primary_ui"}
											type="button"
											onClick={createProposal}
											className="w-fit bg-yellow-ui px-10 py-5 font-semibold text-meteorite hover:bg-yellow-ui"
										/>
									)}
								</div>
							)}

						{proposal_submissions.length > 0 && contractTab === "pengajuan" && (
							<div className="flex flex-col items-start gap-4 px-5">
								{proposal_submissions.map((proposal) => (
									<Link
										href={`/proposal-submission/${proposal.app_id}`}
										key={proposal.app_id}
										className="w-full"
									>
										<CustomCard className="flex w-full flex-col gap-2.5 font-inter">
											<div className="grid grid-cols-4">
												<div className="text-[11px]">
													<p className="opacity-50">Submit:</p>
													<p className="text-soft-gray font-semibold">
														{formatDate(proposal.created_at, {
															dateStyle: "medium",
														})}
													</p>
												</div>
												<div className="text-[11px]">
													<p className="opacity-50">Tenggat:</p>
													<p className="text-soft-gray font-semibold">
														{formatDate(proposal.submission_response_deadline, {
															dateStyle: "medium",
														})}
													</p>
												</div>
												<div className="text-[11px]">
													<p className="text-[11px] opacity-50">Kategori:</p>
													<p className="text-soft-gray font-semibold truncate">
														{proposal.cooperation_area}
													</p>
												</div>
												<div className="text-[11px]">
													<p className="text-[11px] opacity-50">Inisiator:</p>
													<p className="text-soft-gray font-semibold truncate">
														{proposal.initiator}
													</p>
												</div>
											</div>
											<p className="text-lg font-medium line-clamp-2">
												{proposal.cooperation_name}
											</p>

											<div className="flex flex-wrap gap-2">
												{/* Status: Menunggu Persetujuan */}
												{proposal.latest_status === "Menunggu Persetujuan" && (
													<CustomTag
														classNames={`pr-8 uppercase ${getTagColorForProposal(
															"Menunggu Persetujuan",
														)}`}
													>
														<div className="py-1">
															<p className="text-xs font-bold uppercase">
																menunggu
															</p>
														</div>
													</CustomTag>
												)}

												{proposal.latest_status === "Dibatalkan" && (
													<CustomTag
														classNames={`pr-8  ${getTagColorForProposal(
															"Dibatalkan",
														)}`}
													>
														<div className="py-1">
															<p className="text-xs font-bold uppercase">
																dibatalkan
															</p>
														</div>
													</CustomTag>
												)}

												{/* Status: Revisi */}
												<CustomTag
													classNames={`pr-3 ${getTagColorForProposal(
														"Revisi",
													)} ${proposal.latest_status === "Revisi" ? "block" : "hidden"} `}
												>
													<div className="flex justify-between gap-4">
														<div className="my-auto">
															<p className="text-xs font-bold uppercase">
																revisi
															</p>
														</div>
														<p className="rounded-[30px] bg-white px-[7px] py-1 text-xs font-semibold text-tight-blue">
															Ke-
															{proposal.approval_revision_count}
														</p>
													</div>
												</CustomTag>
												{/* Status: Disetujui or Ditolak */}
												<CustomTag
													classNames={`pr-8 uppercase ${getTagColorForProposal(
														proposal.latest_status,
													)} ${proposal.latest_status === "Disetujui" || proposal.latest_status === "Ditolak" ? "block" : "hidden"}`}
												>
													<div className="py-1">
														<p className="text-xs font-bold uppercase">
															{proposal.latest_status}
														</p>
													</div>
												</CustomTag>
											</div>
										</CustomCard>
									</Link>
								))}

								<div className="flex w-full items-center justify-center">
									<Link href="/proposal-submission/add">
										{(user_role === "approver" ||
											user_role === "inisiator_eksekutor") && (
											<CustomButton
												text="Buat Pengajuan Baru"
												variant={"primary_ui"}
												type="button"
												onClick={createProposal}
												className="bg-yellow-ui px-10 py-5 font-semibold text-meteorite hover:bg-yellow-ui"
											/>
										)}
									</Link>
								</div>
							</div>
						)}

						{contractTab === "kontrak" && (
							<div className="flex w-full flex-wrap justify-between px-5 mb-3">
								<div className="my-auto">
									<p className="text-left font-quicksand font-bold">Kontrak</p>
								</div>
								<div className="flex gap-2">
									<Select
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/cooperative-contract",
												{
													tab: contractTab,
													filter: e,
													search: searchQuery || undefined,
												},
												{
													preserveScroll: true,
													preserveState: true,
													replace: true,
												},
											);
										}}
									>
										<SelectTrigger
											className="w-[140px] border-0 bg-transparent shadow-none outline-0 focus:ring-0"
											about="use-default-icon"
										>
											<SelectValue
												placeholder="Semua Status"
												className="text-black data-[placeholder]:font-inter data-[placeholder]:text-slate-divide-900"
											/>
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<SelectItem value="Semua Status">
													Semua Status
												</SelectItem>
												<SelectItem value="Review">Review</SelectItem>
												<SelectItem value="Final">Proses Finalisasi</SelectItem>
												<SelectItem value="Aktif">Aktif</SelectItem>
												<SelectItem value="Dibatalkan">Dibatalkan</SelectItem>
											</SelectGroup>
										</SelectContent>
									</Select>

									{user_role === "approver" && (
										<a href="/download-contract" className="my-auto" download>
											<button type="button">
												<img
													src="/download-icon-black.svg"
													alt="Download Icon"
													className="h-4 w-4"
												/>
											</button>
										</a>
									)}
								</div>
							</div>
						)}

						{contractTab === "kontrak" &&
							cooperative_contracts?.length === 0 && (
								<div className="flex flex-col items-center justify-center gap-6 font-inter">
									<div>
										<img
											src="/empty-contract.svg"
											alt="Empty Contract"
											className="w-[220px]"
										/>
										<p className="text-center text-soft-gray">
											Belum ada kontrak <br /> Kerja Sama
										</p>
									</div>
								</div>
							)}

						{contractTab === "kontrak" && cooperative_contracts?.length > 0 && (
							<div className="flex flex-col items-start gap-4 px-5">
								{cooperative_contracts.map((contract) => (
									<Link
										href={getLatesStatusContract(contract)}
										key={contract.app_id}
										className="w-full flex"
										prefetch="click"
									>
										<CustomCard className="flex w-full h-full flex-col font-inter bg-transparent">
											<div className="flex gap-10 mb-5">
												<div>
													<p className="text-[11px] opacity-50">
														ID Pengajuan:
													</p>
													<p className="text-xs font-semibold">
														{contract.code}
													</p>
												</div>
												<div>
													<p className="text-[11px] opacity-50">No Kontrak:</p>
													<p className="text-xs font-semibold">
														{contract.reference_number ?? "-"}
													</p>
												</div>
											</div>

											<p
												className={`text-lg font-medium line-clamp-2 mb-5 ${
													hasLongTitle && "min-h-[56px]"
												}`}
											>
												{contract.cooperation_name}
											</p>

											<div className="flex flex-wrap gap-2 mb-5">
												<CustomTag
													classNames={`pr-8 w-[116px] ${getTagColorForContract(
														contract.latest_status,
													)}`}
												>
													<p className="text-[13px] font-bold text-white uppercase">
														{contract.latest_status}
													</p>
												</CustomTag>
											</div>

											<div className="flex justify-between border-t border-t-gray-smooth pt-2 mt-auto">
												<p className="text-[11px] opacity-50">
													Tenggat:{" "}
													{formatDate(contract.finalization_deadline, {
														dateStyle: "medium",
													})}
												</p>
												<p className="text-[11px] opacity-50">
													Diperbaharui:{" "}
													{formatDate(contract.updated_at, {
														dateStyle: "medium",
													})}
												</p>
											</div>
										</CustomCard>
									</Link>
								))}
							</div>
						)}

						<CustomTabGroup
							tabs={[
								{
									id: "pengajuan",
									value: "pengajuan",
									name: "Pengajuan",
								},
								{
									id: "kontrak",
									value: "kontrak",
									name: "Kontrak",
								},
							]}
							defaultValue={contractTab}
							onValueChange={(e) => {
								setFilterName("");
								setSearchQuery("");
								router.get(
									"/cooperative-contract",
									{ tab: e },
									{
										preserveScroll: true,
										preserveState: true,
										replace: true,
									},
								);
							}}
						/>
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="space-y-10 overflow-auto px-[190px] pt-10 pb-56">
					<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
						Kerja Sama
					</p>
					<div className="flex justify-between">
						<div className="flex w-full gap-16">
							<Search
								placeholder="Cari Kerja Sama"
								className="my-auto w-[280px]"
								defaultValue={searchQuery}
								onChange={(e) => {
									setSearchQuery(e.target.value);
									debounceSeach(e.target.value);
								}}
							/>
							<CustomTab
								tabs={[
									{
										id: "pengajuan",
										value: "pengajuan",
										name: "Pengajuan",
									},
									{
										id: "kontrak",
										value: "kontrak",
										name: "Kontrak",
									},
								]}
								defaultValue={contractTab}
								onValueChange={(e) => {
									setFilterName("");
									setSearchQuery("");
									router.get(
										"/cooperative-contract",
										{ tab: e },
										{
											preserveScroll: true,
											preserveState: true,
											replace: true,
										},
									);
								}}
								className="w-full"
								classNameTrigger="cursor-pointer"
							/>

							<div className="flex gap-4 w-full justify-end">
								{contractTab === "pengajuan" && (
									<CustomFilter
										placeholder="Semua Status"
										items={[
											{
												id: "Semua Status",
												value: "Semua Status",
												name: "Semua Status",
											},
											{
												id: "Menunggu Persetujuan",
												value: "Menunggu Persetujuan",
												name: "Menunggu Persetujuan",
											},
											{
												id: "Revisi",
												value: "Revisi",
												name: "Revisi",
											},
											{
												id: "Disetujui",
												value: "Disetujui",
												name: "Disetujui",
											},
											{
												id: "Ditolak",
												value: "Ditolak",
												name: "Ditolak",
											},
											{
												id: "Dibatalkan",
												value: "Dibatalkan",
												name: "Dibatalkan",
											},
										]}
										className="my-auto w-1/2"
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/cooperative-contract",
												{
													tab: contractTab,
													filter: e,
													search: searchQuery || undefined,
												},
												{
													preserveScroll: true,
													preserveState: true,
													replace: true,
												},
											);
										}}
									/>
								)}

								{contractTab === "kontrak" && (
									<CustomFilter
										placeholder="Semua Status"
										items={[
											{
												id: "Semua Status",
												value: "Semua Status",
												name: "Semua Status",
											},
											{
												id: "Review",
												value: "Review",
												name: "Review",
											},
											{
												id: "Proses Finalisasi",
												value: "Final",
												name: "Proses Finalisasi",
											},
											{
												id: "Aktif",
												value: "Aktif",
												name: "Aktif",
											},
											{
												id: "Berakhir",
												value: "Berakhir",
												name: "Berakhir",
											},
											{
												id: "Dibatalkan",
												value: "Dibatalkan",
												name: "Dibatalkan",
											},
										]}
										className="my-auto w-1/2"
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/cooperative-contract",
												{
													tab: contractTab,
													filter: e,
													search: searchQuery || undefined,
												},
												{
													preserveScroll: true,
													preserveState: true,
													replace: true,
												},
											);
										}}
									/>
								)}

								{user_role === "approver" && (
									<a href={getDownloadURL()} className="my-auto">
										<button
											type="button"
											className="text-sm flex gap-2 cursor-pointer bg-blue-ui-lite py-2 px-5 rounded-[136px]"
										>
											<img
												src="/download-icon-black.svg"
												alt="Download Icon"
												className="h-4 w-4"
											/>
											<span className="text-slate-divide-900">Download</span>
										</button>
									</a>
								)}
							</div>
						</div>
					</div>

					{proposal_submissions?.length === 0 &&
						contractTab === "pengajuan" && (
							<div className="flex flex-col items-center justify-center gap-6 px-8 font-inter pt-20">
								<div>
									<img
										src="/empty-proposal.svg"
										alt="Empty Proposal"
										className="w-[243px]"
									/>
									<p className="text-center text-soft-gray">
										Belum ada pengajuan <br /> Kerja Sama
									</p>
								</div>
								{(user_role === "approver" ||
									user_role === "inisiator_eksekutor") && (
									<CustomButton
										text="Buat Pengajuan Baru"
										variant={"primary_ui"}
										type="button"
										onClick={createProposal}
										className="w-fit bg-yellow-ui px-10 py-5 font-semibold text-meteorite hover:bg-yellow-ui"
									/>
								)}
							</div>
						)}

					{/* ======================================= PROPOSAL CARD ======================================= */}
					<div
						className={`${contractTab === "pengajuan" && proposal_submissions.length > 0 ? "block space-y-6" : "hidden"}`}
					>
						<div className="grid grid-cols-5  border-t-[1px] pt-4">
							<div className="flex gap-3">
								<p className="font-semibold text-[25px] my-auto">
									{total_proposal}
								</p>
								<span className="text-[13px]">
									Total <br />
									Kerjasama
								</span>
							</div>
							<div className="flex gap-3">
								<p className="font-semibold text-[25px] my-auto">
									{ongoing_proposal}
								</p>
								<span className="text-[13px]">
									Menunggu <br />
									Persetujuan
								</span>
							</div>
							<div className="flex gap-3">
								<p className="font-semibold text-[25px] my-auto">
									{completed_proposal}
								</p>
								<span className="text-[13px] my-auto">Disetujui</span>
							</div>
							<div className="flex gap-3">
								<p className="font-semibold text-[25px] my-auto">
									{rejected_proposal}
								</p>
								<span className="text-[13px] my-auto">Ditolak</span>
							</div>

							{(user_role === "approver" ||
								user_role === "inisiator_eksekutor") && (
								<CustomButton
									text="Buat Pengajuan Baru"
									variant={"primary_ui"}
									type="button"
									onClick={createProposal}
									className="w-fit bg-yellow-ui px-10 py-5 font-semibold text-meteorite hover:bg-yellow-ui cursor-pointer"
								/>
							)}
						</div>

						<div className="grid grid-cols-2 gap-[15px]">
							{proposal_submissions?.map((proposal) => (
								<Link
									href={`/proposal-submission/${proposal.app_id}`}
									key={proposal.app_id}
									className="w-full flex"
									prefetch="click"
								>
									<CustomCard className="flex w-full flex-col gap-5 bg-transparent font-inter flex-1">
										<div className="grid grid-cols-4">
											<div className="text-[11px]">
												<p className="opacity-50">Submit:</p>
												<p className="text-soft-gray font-semibold">
													{formatDate(proposal.created_at, {
														dateStyle: "medium",
													})}
												</p>
											</div>
											<div className="text-[11px]">
												<p className="opacity-50">Tenggat:</p>
												<p className="text-soft-gray font-semibold">
													{formatDate(proposal.submission_response_deadline, {
														dateStyle: "medium",
													})}
												</p>
											</div>
											<div className="text-[11px]">
												<p className="text-[11px] opacity-50">Kategori:</p>
												<p className="text-soft-gray font-semibold truncate">
													{proposal.cooperation_area}
												</p>
											</div>
											<div className="text-[11px]">
												<p className="text-[11px] opacity-50">Inisiator:</p>
												<p className="text-soft-gray font-semibold truncate">
													{proposal.initiator}
												</p>
											</div>
										</div>

										<p className="text-lg font-medium line-clamp-2">
											{proposal.cooperation_name}
										</p>

										{/* Add mt-auto here to push tags to bottom */}
										<div className="grid grid-cols-3 gap-2 mt-auto">
											{/* Status: Menunggu Persetujuan */}
											{proposal.latest_status === "Menunggu Persetujuan" && (
												<CustomTag
													classNames={`pr-8  ${getTagColorForProposal(
														"Menunggu Persetujuan",
													)}`}
												>
													<div className="py-1">
														<p className="text-xs font-bold uppercase">
															menunggu
														</p>
													</div>
												</CustomTag>
											)}

											{proposal.latest_status === "Dibatalkan" && (
												<CustomTag
													classNames={`pr-8  ${getTagColorForProposal(
														"Dibatalkan",
													)}`}
												>
													<div className="py-1">
														<p className="text-xs font-bold uppercase">
															dibatalkan
														</p>
													</div>
												</CustomTag>
											)}

											{/* Status: Revisi */}
											<CustomTag
												classNames={`pr-3 ${getTagColorForProposal(
													"Revisi",
												)} ${proposal.latest_status === "Revisi" ? "block" : "hidden"} `}
											>
												<div className="flex justify-between">
													<div className="my-auto">
														<p className="text-xs font-bold uppercase">
															revisi
														</p>
													</div>
													<p className="rounded-[30px] bg-white px-[7px] py-1 text-xs font-semibold text-tight-blue">
														Ke-
														{proposal.approval_revision_count}
													</p>
												</div>
											</CustomTag>

											{/* Status: Disetujui or Ditolak */}
											<CustomTag
												classNames={`pr-8  ${getTagColorForProposal(
													proposal.latest_status,
												)} ${proposal.latest_status === "Disetujui" || proposal.latest_status === "Ditolak" ? "block" : "hidden"}`}
											>
												<div className="py-1">
													<p className="text-xs font-bold uppercase">
														{proposal.latest_status}
													</p>
												</div>
											</CustomTag>
										</div>
									</CustomCard>
								</Link>
							))}
						</div>
					</div>

					{/* ======================================= CONTRACT CARD ======================================= */}
					<div
						className={`${contractTab === "kontrak" ? "block space-y-4" : "hidden"}`}
					>
						<div className="grid grid-cols-2 gap-[15px]">
							{cooperative_contracts.map((contract) => (
								<Link
									href={getLatesStatusContract(contract)}
									key={contract.app_id}
									className="w-full flex"
									prefetch="click"
								>
									<CustomCard className="flex w-full h-full flex-col font-inter bg-transparent">
										<div className="flex gap-10 mb-5">
											<div>
												<p className="text-[11px] opacity-50">ID Pengajuan:</p>
												<p className="text-xs font-semibold">{contract.code}</p>
											</div>
											<div>
												<p className="text-[11px] opacity-50">No Kontrak:</p>
												<p className="text-xs font-semibold">
													{contract.reference_number ?? "-"}
												</p>
											</div>
										</div>

										<p
											className={`text-lg font-medium line-clamp-2 mb-5 ${
												hasLongTitle && "min-h-[56px]"
											}`}
										>
											{contract.cooperation_name}
										</p>

										<div className="flex flex-wrap gap-2 mb-5">
											<CustomTag
												classNames={`pr-8 w-[116px] ${getTagColorForContract(
													contract.latest_status,
												)}`}
											>
												<p className="text-[13px] font-bold text-white uppercase">
													{contract.latest_status}
												</p>
											</CustomTag>
										</div>

										<div className="flex justify-between border-t border-t-gray-smooth pt-2 mt-auto">
											<p className="text-[11px] opacity-50">
												Tenggat:{" "}
												{formatDate(contract.finalization_deadline, {
													dateStyle: "medium",
												})}
											</p>
											<p className="text-[11px] opacity-50">
												Diperbaharui:{" "}
												{formatDate(contract.updated_at, {
													dateStyle: "medium",
												})}
											</p>
										</div>
									</CustomCard>
								</Link>
							))}
						</div>
					</div>
				</div>
			</DesktopLayout>
		</div>
	);
}
