import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomHeader from '@/components/custom-header';
import CustomTag from '@/components/custom-tag';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import { formatDate } from '@/lib/utils';
import type { SharedInterface } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Document, Page } from 'react-pdf';

export default function CooperativeContractDetailInReview() {
    const { cooperative_contract_review } = usePage<SharedInterface>().props;
    const document = cooperative_contract_review.documents[0];
    const documents = cooperative_contract_review.documents;
    const [documentPreview, setDocumentPreview] = useState<{
        id: string;
        url: string;
        file_name: string;
        version_name: string;
    }>({
        id: document.app_id,
        url: document.url,
        file_name: document.file_name,
        version_name: document.version_name,
    });
    const [open, setOpen] = useState(false);
    const [numPages, setNumPages] = useState<number>(0);
    const [pageNumber, setPageNumber] = useState<number>(1);

    function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
        setNumPages(numPages);
    }
    const setToFinalDocument = () => {
        router.post(
            '/cooperative-contract/{id}/review',
            {
                cooperative_contract_id: cooperative_contract_review.app_id,
                document_id: documentPreview.id,
                notes: 'OK',
            },
            { preserveScroll: false },
        );
    };

    return (
        <div>
            <MobileLayout>
                <div className="relative lg:hidden">
                    <div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-3 font-inter">
                        <CustomHeader
                            name="Review Kontrak"
                            path="/cooperative-contract?tab=kontrak"
                        />

                        <div className="space-y-4 px-5">
                            <CustomTag classNames="bg-green-light text-dallas-green">
                                <p>
                                    Tenggat Finalisasi:{' '}
                                    <span className="font-bold">
                                        {formatDate(
                                            cooperative_contract_review.finalization_deadline,
                                            { dateStyle: 'medium' },
                                        )}
                                    </span>
                                </p>
                            </CustomTag>
                            <CustomCard className="space-y-4 bg-green-pale shadow-green-card">
                                <div className="flex flex-wrap justify-between">
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            No. Kontrak
                                        </p>
                                        <p className="text-sm">
                                            {cooperative_contract_review.code}
                                        </p>
                                    </div>
                                    <div className="my-auto">
                                        <Link
                                            href={`/cooperative-contract/${cooperative_contract_review.app_id}/preview`}
                                            prefetch="click"
                                        >
                                            <CustomButton
                                                text="Detail Kontrak"
                                                variant={'outline_ui'}
                                                useRightIcon
                                                className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover"
                                            />
                                        </Link>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-soft-gray">
                                        Kontrak Kerja Sama
                                    </p>
                                    <p className="text-lg font-medium text-dallas-green-hover">
                                        {
                                            cooperative_contract_review.cooperation_name
                                        }
                                    </p>
                                </div>
                                <div className="grid grid-cols-2">
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Inisiator
                                        </p>
                                        <p className="text-sm">
                                            {
                                                cooperative_contract_review.initiator_name
                                            }
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Email
                                        </p>
                                        <p className="text-sm">
                                            {
                                                cooperative_contract_review.initiator_email
                                            }
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-soft-gray">
                                        Mitra
                                    </p>
                                    <p className="text-sm">
                                        {
                                            cooperative_contract_review.initiator_email
                                        }
                                    </p>
                                </div>
                            </CustomCard>
                        </div>

                        <div className="w-full space-y-5 bg-white px-5">
                            <p className="font-quicksand font-bold text-meteorite">
                                Dokumen Kontrak
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <CustomCard className="w-[31%] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <button
                                            type="button"
                                            className="flex flex-col items-center justify-center gap-2"
                                        >
                                            <img
                                                src="/upload-icon.svg"
                                                alt="Upload Icon"
                                                className="h-8 w-8"
                                            />
                                            <p className="text-xs text-meteorite">
                                                Pilih/Unggah
                                            </p>
                                        </button>
                                    </div>
                                </CustomCard>
                                <CustomCard className="w-[31%] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <a
                                            download
                                            href={`/cooperative-contract/download?file_name=${document.file_name}`}
                                            className="flex flex-col items-center justify-center gap-2"
                                        >
                                            <img
                                                src="/download-icon.svg"
                                                alt="Download Icon"
                                                className="h-8 w-8"
                                            />
                                            <p className="text-xs text-meteorite">
                                                Download
                                            </p>
                                        </a>
                                    </div>
                                </CustomCard>
                                <CustomCard className="w-[31%] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <Dialog
                                            open={open}
                                            onOpenChange={setOpen}
                                        >
                                            <DialogTrigger asChild>
                                                <button
                                                    type="button"
                                                    className="flex flex-col items-center justify-center gap-2"
                                                >
                                                    <img
                                                        src="/final-icon.svg"
                                                        alt="Final Icon"
                                                        className="h-8 w-8"
                                                    />
                                                    <p className="text-xs text-meteorite">
                                                        Versi Final
                                                    </p>
                                                </button>
                                            </DialogTrigger>
                                            <DialogContent className="w-[350px] rounded-2xl border-none p-0 sm:max-w-[350px] [&>button]:hidden">
                                                <DialogHeader className="hidden">
                                                    <DialogTitle />
                                                    <DialogDescription />
                                                </DialogHeader>
                                                <div className="flex flex-col items-center justify-center gap-4 px-[23px] py-[17px] font-inter">
                                                    <img
                                                        src="/circle-check.svg"
                                                        alt="Circle Check Icon"
                                                    />
                                                    <div className="space-y-4 text-center">
                                                        <p className="font-medium">
                                                            Finalisasi Dokumen
                                                        </p>
                                                        <p className="text-sm">
                                                            Pastikan Anda
                                                            memilih versi
                                                            dokumen kontrak
                                                            final yang telah
                                                            selesai
                                                            ditandatangani oleh
                                                            kedua pihak
                                                        </p>
                                                        <div className="text-center font-medium text-meteorite">
                                                            <p>
                                                                {
                                                                    documentPreview.file_name
                                                                }
                                                            </p>
                                                            <p>
                                                                (
                                                                {
                                                                    documentPreview.version_name
                                                                }
                                                                )
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex w-full items-center justify-center gap-4 pt-4">
                                                        <CustomButton
                                                            text="Tidak"
                                                            variant={
                                                                'primary_ui'
                                                            }
                                                            onClick={() =>
                                                                setOpen(false)
                                                            }
                                                            className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                                        />
                                                        <CustomButton
                                                            text="Ya, Finalisasi"
                                                            variant={
                                                                'primary_ui'
                                                            }
                                                            onClick={
                                                                setToFinalDocument
                                                            }
                                                            className="bg-dallas-green-hover text-white hover:bg-dallas-green-hover"
                                                        />
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </CustomCard>
                            </div>
                        </div>

                        <div className="w-full overflow-x-auto overflow-y-hidden">
                            <div className="relative inline-block pt-2 shadow-pdf">
                                <CustomTag classNames="bg-black absolute top-8 left-8 z-20 bg-light-gray w-fit py-[6px] px-[13px]">
                                    <p className="text-sm font-semibold">
                                        {document.version_name} :{' '}
                                        <span>{document.created_at}</span>
                                    </p>
                                </CustomTag>
                                <Document
                                    file={documentPreview.url}
                                    onLoadSuccess={onDocumentLoadSuccess}
                                >
                                    <Page pageNumber={pageNumber} />
                                </Document>

                                <div className="sticky bottom-14 left-14 z-20 flex w-fit items-center justify-center gap-3 rounded-full bg-white p-5 py-2 shadow-card">
                                    <button
                                        type="button"
                                        disabled={pageNumber <= 1}
                                        onClick={() =>
                                            setPageNumber((n) => n - 1)
                                        }
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </button>

                                    <span className="text-sm">
                                        {pageNumber} of {numPages}
                                    </span>

                                    <button
                                        type="button"
                                        disabled={pageNumber >= numPages}
                                        onClick={() =>
                                            setPageNumber((n) => n + 1)
                                        }
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-center bg-white px-2 pb-4">
                            <CustomButton
                                text="Batalkan Kontrak"
                                className="w-[200px] bg-warm-red-hover text-white hover:bg-warm-red-hover"
                                variant={'primary_ui'}
                            />
                        </div>
                    </div>
                </div>
            </MobileLayout>

            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Dashboard
                    </p>
                </div>
            </DesktopLayout>
        </div>
    );
}
