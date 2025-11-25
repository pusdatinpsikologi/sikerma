import CustomBreadcrumbDesktop from '@/components/custom-breadcrumb-desktop';
import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomFilePreview from '@/components/custom-file-preview';
import CustomTag from '@/components/custom-tag';
import FormSection from '@/components/form-section';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import {
    formatCurrency,
    formatDate,
    getTagColorByRating,
    setCategory,
} from '@/lib/utils';
import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';
import { Star } from 'lucide-react';

export default function ActivityEvaluationResult() {
    const { activity_evaluation_result } = usePage<SharedInterface>().props;
    console.log(activity_evaluation_result);
    return (
        <div>
            <MobileLayout>
                <div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
                    <div className="flex flex-col gap-10">
                        <div>
                            <img
                                src="/sikerma-logo-colorful.svg"
                                alt="Sikerma Logo"
                                className="w-32"
                            />
                        </div>
                        <div>Dashboard</div>
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-8 px-[180px] py-10 pb-44">
                    <div>
                        <CustomBreadcrumbDesktop
                            text="Daftar Evaluasi"
                            className="text-blue-process"
                            href="/activity-evaluation"
                        />
                        <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                            {activity_evaluation_result.name}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-[15px]">
                        {/* ====================================== LEFT SECTION ======================================= */}
                        <div className="space-y-[15px]">
                            <CustomCard className="h-[200px] max-h-[200px] space-y-3">
                                <CustomTag
                                    classNames={`uppercase flex justify-between pr-[15px] ${getTagColorByRating(
                                        activity_evaluation_result.final_result,
                                    )}`}
                                >
                                    <div>
                                        <p className="text-xs font-semibold">
                                            {setCategory(
                                                activity_evaluation_result.final_result,
                                            )}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <img
                                            src="/white-star.svg"
                                            alt="White Star Icon"
                                            className="h-4 w-4"
                                        />
                                        <p className="text-xs font-semibold">
                                            {
                                                activity_evaluation_result.final_result
                                            }
                                        </p>
                                        <div className="my-auto">
                                            <img
                                                src="/chevron-right-white.svg"
                                                alt="Chevron Right White Icon"
                                                className="h-3 w-3"
                                            />
                                        </div>
                                    </div>
                                </CustomTag>
                                <CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Mitra:
                                        </p>
                                        <p className="text-lg font-semibold">
                                            {
                                                activity_evaluation_result.partner_name
                                            }
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Pelaksana:
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {
                                                    activity_evaluation_result.implementer
                                                }
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                ID Kegiatan:
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {
                                                    activity_evaluation_result.code
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </CustomCard>
                            </CustomCard>
                            <CustomCard className="h-[474px] max-h-[474px] space-y-8 overflow-auto">
                                <div className="space-y-6">
                                    <FormSection
                                        name="Laporan Kegiatan"
                                        className="px-0"
                                    />
                                    {activity_evaluation_result.documents.map(
                                        (activity) => (
                                            <CustomFilePreview
                                                key={activity.app_id}
                                            >
                                                <div className="flex flex-col">
                                                    <p className="text-xs text-soft-gray">
                                                        Dokumen Laporan:
                                                    </p>
                                                    <p>{activity.file_name}</p>
                                                </div>
                                            </CustomFilePreview>
                                        ),
                                    )}
                                </div>
                                <div className="space-y-6">
                                    <FormSection
                                        name="Hasil Pelaksanaan"
                                        className="px-0"
                                    />
                                    <p>
                                        {
                                            activity_evaluation_result.implementation_results
                                        }
                                    </p>
                                </div>
                            </CustomCard>
                            <CustomCard className="h-[474px] max-h-[474px] space-y-4 overflow-auto">
                                <FormSection name="Mitra" className="px-0" />

                                <div className="space-y-2">
                                    <p className="text-sm text-soft-gray">
                                        Nama Mitra
                                    </p>
                                    <p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
                                        {
                                            activity_evaluation_result.partner_name
                                        }
                                    </p>
                                </div>
                                <div className="flex flex-col gap-4">
                                    {activity_evaluation_result.pic?.map(
                                        (pic, index) => (
                                            <div
                                                key={pic.app_id}
                                                className={`space-y-6 ${activity_evaluation_result.pic.length - 1 === index ? '' : 'border-b pb-2'}`}
                                            >
                                                <div className="grid grid-cols-2">
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Jenis Mitra
                                                        </p>
                                                        <p className="text-sm font-medium">
                                                            {
                                                                activity_evaluation_result.partner_category
                                                            }
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Email
                                                        </p>
                                                        <p className="w-64 truncate text-sm font-medium">
                                                            {pic.email}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-2">
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Mitra PIC
                                                        </p>
                                                        <p className="text-sm font-medium">
                                                            {pic.name}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Jabatan
                                                        </p>
                                                        <p className="w-64 truncate text-sm font-medium">
                                                            {pic.occupation}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Kontak PIC
                                                    </p>
                                                    <p className="w-44 truncate text-sm font-medium">
                                                        {pic.phone_number}
                                                    </p>
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </CustomCard>
                            <CustomCard className="space-y-4">
                                <FormSection name="Review" className="px-0" />
                                <CustomCard className="grid w-full grid-cols-3 pr-0">
                                    <div>
                                        <p className="my-auto text-sm font-medium text-meteorite">
                                            Ketepatan Penyelesaian
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-center gap-2">
                                        <div id="commpletion-accuracy">
                                            {[1, 2, 3, 4, 5].map((value) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    disabled
                                                    className="focus:outline-none"
                                                >
                                                    <Star
                                                        size={24}
                                                        className={
                                                            value <=
                                                            activity_evaluation_result
                                                                .reviews
                                                                .completion_accuracy
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'fill-gray-300 text-gray-300'
                                                        }
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="my-auto">
                                        <p className="font-poppins text-xs">
                                            {setCategory(
                                                activity_evaluation_result
                                                    .reviews
                                                    .completion_accuracy,
                                            )}
                                        </p>
                                    </div>
                                </CustomCard>
                                <CustomCard className="grid w-full grid-cols-3 pr-0">
                                    <div>
                                        <p className="my-auto text-sm font-medium text-meteorite">
                                            Ketepatan Pembayaran
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-center gap-2">
                                        <div id="payment-accuracy">
                                            {[1, 2, 3, 4, 5].map((value) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    disabled
                                                    className="focus:outline-none"
                                                >
                                                    <Star
                                                        size={24}
                                                        className={
                                                            value <=
                                                            activity_evaluation_result
                                                                .reviews
                                                                .payment_accuracy
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'fill-gray-300 text-gray-300'
                                                        }
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="my-auto">
                                        <p className="font-poppins text-xs">
                                            {setCategory(
                                                activity_evaluation_result
                                                    .reviews.payment_accuracy,
                                            )}
                                        </p>
                                    </div>
                                </CustomCard>
                                <CustomCard className="grid w-full grid-cols-3 pr-0">
                                    <div>
                                        <p className="my-auto text-sm font-medium text-meteorite">
                                            Komunikasi dan Koordinasi
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-center gap-2">
                                        <div id="communication-coordination">
                                            {[1, 2, 3, 4, 5].map((value) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    disabled
                                                    className="focus:outline-none"
                                                >
                                                    <Star
                                                        size={24}
                                                        className={
                                                            value <=
                                                            activity_evaluation_result
                                                                .reviews
                                                                .coordination_communication
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'fill-gray-300 text-gray-300'
                                                        }
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="my-auto">
                                        <p className="font-poppins text-xs">
                                            {setCategory(
                                                activity_evaluation_result
                                                    .reviews
                                                    .coordination_communication,
                                            )}
                                        </p>
                                    </div>
                                </CustomCard>
                                <CustomCard className="grid w-full grid-cols-3 pr-0">
                                    <div>
                                        <p className="my-auto text-sm font-medium text-meteorite">
                                            Kualitas Pengerjaan
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-center gap-2">
                                        <div id="deliverable-quality">
                                            {[1, 2, 3, 4, 5].map((value) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    disabled
                                                    className="focus:outline-none"
                                                >
                                                    <Star
                                                        size={24}
                                                        className={
                                                            value <=
                                                            activity_evaluation_result
                                                                .reviews
                                                                .deliverable_quality
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'fill-gray-300 text-gray-300'
                                                        }
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="my-auto">
                                        <p className="font-poppins text-xs">
                                            {setCategory(
                                                activity_evaluation_result
                                                    .reviews
                                                    .deliverable_quality,
                                            )}
                                        </p>
                                    </div>
                                </CustomCard>
                            </CustomCard>
                        </div>

                        {/* ====================================== RIGHT SECTION ======================================= */}
                        <div className="space-y-[15px]">
                            <CustomCard className="h-[200px] max-h-[200px]">
                                <CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
                                    <div className="flex items-end justify-end gap-2.5">
                                        <div>
                                            <CustomButton
                                                text="Detl Kerja Sama"
                                                variant={'outline_ui'}
                                                className="cursor-pointer"
                                            />
                                        </div>
                                        <div>
                                            <a href="/" download>
                                                <CustomButton
                                                    className="cursor-pointer"
                                                    text="Unduh Laporan"
                                                    variant={'outline_ui'}
                                                />
                                            </a>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Nilai Kerja Sama:
                                        </p>
                                        <p className="text-lg font-semibold">
                                            {formatCurrency(
                                                activity_evaluation_result.cooperative_value,
                                            )}
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Mulai:
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {formatDate(
                                                    activity_evaluation_result.start_date,
                                                    { dateStyle: 'medium' },
                                                )}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Selesai:
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {formatDate(
                                                    activity_evaluation_result.end_date,
                                                    { dateStyle: 'medium' },
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                </CustomCard>
                            </CustomCard>
                            <CustomCard className="h-[474px] max-h-[474px] space-y-6 overflow-auto">
                                <FormSection
                                    name="Pekerjaan"
                                    className="px-0"
                                />
                                {activity_evaluation_result.work_lists.map(
                                    (work) => (
                                        <CustomCard key={work.app_id}>
                                            <Accordion
                                                type="single"
                                                collapsible
                                            >
                                                <AccordionItem value="item-1">
                                                    <AccordionTrigger className="py-2">
                                                        <p className="font-medium">
                                                            {work.name}
                                                        </p>
                                                    </AccordionTrigger>
                                                    <AccordionContent className="space-y-5">
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div>
                                                                <p className="text-xs text-soft-gray">
                                                                    Status
                                                                </p>
                                                                <p className="text-sm text-meteorite">
                                                                    {
                                                                        work.status
                                                                    }
                                                                </p>
                                                            </div>
                                                            <div>
                                                                <p className="text-xs text-soft-gray">
                                                                    Update
                                                                </p>
                                                                <p className="text-sm text-meteorite">
                                                                    {new Date(
                                                                        work.updated_at as string,
                                                                    ).toLocaleDateString(
                                                                        'id-ID',
                                                                        {
                                                                            dateStyle:
                                                                                'medium',
                                                                        },
                                                                    )}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        {work.attachment?.map(
                                                            (attachment) => (
                                                                <CustomFilePreview
                                                                    classNames="w-full"
                                                                    key={
                                                                        attachment.app_id
                                                                    }
                                                                >
                                                                    <p>
                                                                        {
                                                                            attachment.file_name
                                                                        }
                                                                    </p>
                                                                </CustomFilePreview>
                                                            ),
                                                        )}
                                                    </AccordionContent>
                                                </AccordionItem>
                                            </Accordion>
                                        </CustomCard>
                                    ),
                                )}
                            </CustomCard>
                            <CustomCard className="h-[474px] max-h-[474px] space-y-8 overflow-auto">
                                <div className="space-y-6">
                                    <FormSection
                                        name="Evaluator"
                                        className="px-0"
                                    />
                                    <div className="space-y-4">
                                        <div className="flex justify-between">
                                            <p className="my-auto font-quicksand font-bold text-blue-process">
                                                Mengetahui
                                            </p>
                                        </div>
                                        {activity_evaluation_result.evaluator.reviewer.map(
                                            (reviewer) => (
                                                <div
                                                    className="flex flex-wrap gap-2"
                                                    key={reviewer.app_id}
                                                >
                                                    <div className="w-full space-y-4">
                                                        <div className="flex flex-col">
                                                            <p className="text-xs text-soft-gray">
                                                                Nama
                                                            </p>
                                                            <p className="text-sm font-medium text-meteorite">
                                                                {reviewer.name}
                                                            </p>
                                                        </div>
                                                        <div className="grid grid-cols-2">
                                                            <div className="flex flex-col">
                                                                <p className="text-xs text-soft-gray">
                                                                    Jabatan
                                                                </p>
                                                                <p className="text-sm font-medium text-meteorite">
                                                                    {
                                                                        reviewer.occupation
                                                                    }
                                                                </p>
                                                            </div>
                                                            <div className="flex flex-col">
                                                                <p className="text-xs text-soft-gray">
                                                                    NUP
                                                                </p>
                                                                <p className="text-sm font-medium text-meteorite">
                                                                    {
                                                                        reviewer.nup
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                    <hr className="border border-light-gray" />
                                    <div className="space-y-4">
                                        <div className="flex justify-between">
                                            <p className="my-auto font-quicksand font-bold text-blue-process">
                                                Menyetujui
                                            </p>
                                        </div>
                                        {activity_evaluation_result.evaluator.approver.map(
                                            (approver, index) => (
                                                <div
                                                    className={`flex flex-wrap gap-2 ${index === activity_evaluation_result.evaluator.approver.length - 1 ? '' : 'border-b pb-4'} `}
                                                    key={approver.app_id}
                                                >
                                                    <div className="w-full space-y-4">
                                                        <div className="flex flex-col">
                                                            <p className="text-xs text-soft-gray">
                                                                Nama
                                                            </p>
                                                            <p className="text-sm font-medium text-meteorite">
                                                                {approver.name}
                                                            </p>
                                                        </div>
                                                        <div className="grid grid-cols-2">
                                                            <div className="flex flex-col">
                                                                <p className="text-xs text-soft-gray">
                                                                    Jabatan
                                                                </p>
                                                                <p className="text-sm font-medium text-meteorite">
                                                                    {
                                                                        approver.occupation
                                                                    }
                                                                </p>
                                                            </div>
                                                            <div className="flex flex-col">
                                                                <p className="text-xs text-soft-gray">
                                                                    NUP
                                                                </p>
                                                                <p className="text-sm font-medium text-meteorite">
                                                                    {
                                                                        approver.nup
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>
                            </CustomCard>
                            <CustomCard className="space-y-4">
                                <FormSection name="Lainnya" className="px-0" />

                                <div className="space-y-8 p-5">
                                    <div className="space-y-2">
                                        <p className="text-soft-gray">
                                            Catatan
                                        </p>
                                        <p>
                                            {activity_evaluation_result.notes}
                                        </p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-soft-gray">Saran</p>
                                        <p>
                                            {
                                                activity_evaluation_result.suggestions
                                            }
                                        </p>
                                    </div>
                                </div>
                            </CustomCard>
                        </div>
                    </div>
                </div>
            </DesktopLayout>
        </div>
    );
}
