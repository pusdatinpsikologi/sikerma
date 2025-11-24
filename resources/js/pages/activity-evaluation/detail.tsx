import CustomBreadcrumbDesktop from '@/components/custom-breadcrumb-desktop';
import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomFilePreview from '@/components/custom-file-preview';
import CustomLabelInput from '@/components/custom-label-input';
import CustomTextarea from '@/components/custom-textarea';
import FormSection from '@/components/form-section';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import { formatCurrency, formatDate } from '@/lib/utils';
import type {
    ActivityEvaluationForm,
    Evaluator,
    SharedInterface,
} from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { Star } from 'lucide-react';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function ActivityEvaluationDetail() {
    const { activity_evaluation } = usePage<SharedInterface>().props;
    const [completion_accuracy_category, setCompletionAccuracyCategory] =
        useState<string>('');
    const [payment_accuracy_category, setPaymentAccuracyCategory] =
        useState<string>('');
    const [
        coordination_communication_category,
        setCoordinationCommunicationCategory,
    ] = useState<string>('');
    const [deliverable_quality_category, setDeliverableQualityCategory] =
        useState<string>('');

    const [openApproverForm, setOpenApproverForm] = useState(false);
    const [openReviewerForm, setOpenReviewerForm] = useState(false);
    const [openSaveConfirmation, setOpenSaveConfirmation] = useState(false);
    const [openCancelConfirmation, setOpenCancelConfirmation] = useState(false);

    console.log(activity_evaluation);

    const cooperative_value = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
    }).format(activity_evaluation.cooperative_value);

    const start_date = new Date(
        `${activity_evaluation.start_date}Z`,
    ).toLocaleDateString();
    const end_date = new Date(
        `${activity_evaluation.end_date}Z`,
    ).toLocaleDateString();

    const { data, setData, errors, post } = useForm<ActivityEvaluationForm>({
        app_id: activity_evaluation.evaluation_id,
        implementation_result: '',
        evaluator_approver: [],
        evaluator_reviewer: [],
        commpletion_accuracy: 0,
        payment_accuracy: 0,
        coordination_communication: 0,
        deliverable_quality: 0,
        notes: '',
        suggestion: '',
    });

    const {
        data: evaluator,
        setData: setEvaluator,
        reset: resetEvaluator,
    } = useForm<Evaluator>({
        name: '',
        occupation: '',
        nup: '',
    });

    function handleApproverChange<K extends keyof Omit<Evaluator, 'id'>>(
        id: string,
        field: K,
        value: Evaluator[K],
    ) {
        const updated = data.evaluator_approver.map((doc) =>
            doc.app_id === id ? { ...doc, [field]: value } : doc,
        );
        setData('evaluator_approver', updated);
    }

    const addApprover = () => {
        const newDocument: Evaluator = {
            app_id: uuidv4(),
            name: '',
            occupation: '',
            nup: '',
        };
        setData('evaluator_approver', [
            ...data.evaluator_approver,
            newDocument,
        ]);
    };

    const removeApprover = (id: string) => {
        setData(
            'evaluator_approver',
            data.evaluator_approver.filter((d) => d.app_id !== id),
        );
    };

    function handleReviewerChange<K extends keyof Omit<Evaluator, 'id'>>(
        id: string,
        field: K,
        value: Evaluator[K],
    ) {
        const updated = data.evaluator_reviewer.map((doc) =>
            doc.app_id === id ? { ...doc, [field]: value } : doc,
        );
        setData('evaluator_reviewer', updated);
    }

    const addAReviewer = () => {
        const newDocument: Evaluator = {
            app_id: uuidv4(),
            name: '',
            occupation: '',
            nup: '',
        };
        setData('evaluator_reviewer', [
            ...data.evaluator_reviewer,
            newDocument,
        ]);
    };

    const removeReviewer = (id: string) => {
        setData(
            'evaluator_reviewer',
            data.evaluator_reviewer.filter((d) => d.app_id !== id),
        );
    };

    const setCategory = (value: number) => {
        if (value === 5) {
            return '5/5 Sangat Baik';
        }
        if (value === 4) {
            return '4/5 Baik';
        }
        if (value === 3) {
            return '3/5 Cukup';
        }
        if (value === 2) {
            return '2/5 Kurang Baik';
        }
        if (value === 1) {
            return '1/5 Sangat Kurang';
        }
    };

    function submitReviewer(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        evaluator.app_id = uuidv4();
        setData('evaluator_reviewer', [...data.evaluator_reviewer, evaluator]);
        resetEvaluator();
        setOpenReviewerForm(false);
    }

    function submitApprover(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        evaluator.app_id = uuidv4();
        setData('evaluator_approver', [...data.evaluator_approver, evaluator]);
        resetEvaluator();
        setOpenApproverForm(false);
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/activity-evaluation/{id}', {
            preserveScroll: true,
            onError: (e) => {
                console.log(e);
            },
            only: ['activity'],
        });
    }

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
                            text="Daftar Staff"
                            className="text-blue-process"
                            href="/activity-evaluation"
                        />
                        <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                            {activity_evaluation.name}
                        </p>
                    </div>

                    <form
                        onSubmit={submit}
                        className="space-y-10"
                        id="evaluation-form"
                    >
                        <div className="grid grid-cols-2 gap-[15px]">
                            {/* ====================================== LEFT SECTION ======================================= */}
                            <div className="space-y-[15px]">
                                <CustomCard>
                                    <CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Mitra:
                                            </p>
                                            <p className="text-lg font-semibold">
                                                {
                                                    activity_evaluation.partner_name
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
                                                        activity_evaluation.implementer
                                                    }
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    ID Kegiatan:
                                                </p>
                                                <p className="text-sm font-semibold">
                                                    {activity_evaluation.code}
                                                </p>
                                            </div>
                                        </div>
                                    </CustomCard>
                                </CustomCard>
                                <CustomCard className="h-[474px] max-h-[474px] space-y-8">
                                    <div className="space-y-6">
                                        <FormSection
                                            name="Laporan Kegiatan"
                                            className="px-0"
                                        />
                                        {activity_evaluation.documents.map(
                                            (activity) => (
                                                <CustomFilePreview
                                                    key={activity.app_id}
                                                >
                                                    <div className="flex flex-col">
                                                        <p className="text-xs text-soft-gray">
                                                            Dokumen Laporan:
                                                        </p>
                                                        <p>
                                                            {activity.file_name}
                                                        </p>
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
                                                activity_evaluation.implementation_results
                                            }
                                        </p>
                                    </div>
                                </CustomCard>
                                <CustomCard className="space-y-8">
                                    <div className="space-y-6">
                                        <FormSection
                                            name="Evaluator"
                                            className="px-0"
                                        />
                                        <div className="space-y-4">
                                            <div className="flex justify-between">
                                                <p className="my-auto font-quicksand font-bold">
                                                    Mengetahui
                                                </p>
                                                <CustomButton
                                                    text="+ Evaluator"
                                                    variant={'outline_ui'}
                                                    className="w-fit"
                                                    onClick={() =>
                                                        setOpenReviewerForm(
                                                            true,
                                                        )
                                                    }
                                                />
                                            </div>
                                            {data.evaluator_reviewer.map(
                                                (evaluator) => (
                                                    <CustomCard
                                                        key={evaluator.app_id}
                                                        className="flex gap-4"
                                                    >
                                                        <div className="w-full space-y-4">
                                                            <div className="flex flex-col">
                                                                <p className="text-sm text-soft-gray">
                                                                    Nama
                                                                </p>
                                                                <p className="text-sm font-medium text-meteorite">
                                                                    {
                                                                        evaluator.name
                                                                    }
                                                                </p>
                                                            </div>
                                                            <div className="grid grid-cols-2">
                                                                <div className="flex flex-col">
                                                                    <p className="text-sm text-soft-gray">
                                                                        Jabatan
                                                                    </p>
                                                                    <p className="text-sm font-medium text-meteorite">
                                                                        {
                                                                            evaluator.occupation
                                                                        }
                                                                    </p>
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <p className="text-sm text-soft-gray">
                                                                        NUP
                                                                    </p>
                                                                    <p className="text-sm font-medium text-meteorite">
                                                                        {
                                                                            evaluator.nup
                                                                        }
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </CustomCard>
                                                ),
                                            )}
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex justify-between">
                                                <p className="my-auto font-quicksand font-bold">
                                                    Menyetujui
                                                </p>
                                                <CustomButton
                                                    text="+ Evaluator"
                                                    variant={'outline_ui'}
                                                    className="w-fit"
                                                    onClick={() =>
                                                        setOpenApproverForm(
                                                            true,
                                                        )
                                                    }
                                                />
                                            </div>
                                            {data.evaluator_approver.map(
                                                (evaluator) => (
                                                    <CustomCard
                                                        key={evaluator.app_id}
                                                        className="flex gap-4"
                                                    >
                                                        <div className="w-full space-y-4">
                                                            <div className="flex flex-col">
                                                                <p className="text-sm text-soft-gray">
                                                                    Nama
                                                                </p>
                                                                <p className="text-sm font-medium text-meteorite">
                                                                    {
                                                                        evaluator.name
                                                                    }
                                                                </p>
                                                            </div>
                                                            <div className="grid grid-cols-2">
                                                                <div className="flex flex-col">
                                                                    <p className="text-sm text-soft-gray">
                                                                        Jabatan
                                                                    </p>
                                                                    <p className="text-sm font-medium text-meteorite">
                                                                        {
                                                                            evaluator.occupation
                                                                        }
                                                                    </p>
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <p className="text-sm text-soft-gray">
                                                                        NUP
                                                                    </p>
                                                                    <p className="text-sm font-medium text-meteorite">
                                                                        {
                                                                            evaluator.nup
                                                                        }
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </CustomCard>
                                                ),
                                            )}
                                        </div>

                                        {/* ====================================== REVIEWER FORM ======================================= */}
                                        <Dialog
                                            open={openReviewerForm}
                                            onOpenChange={setOpenReviewerForm}
                                        >
                                            <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                                                <DialogHeader>
                                                    <DialogTitle className="text-center font-medium text-meteorite">
                                                        Evaluator - Mengetahui
                                                    </DialogTitle>
                                                    <DialogDescription hidden />
                                                </DialogHeader>
                                                <form
                                                    onSubmit={submitReviewer}
                                                    id="evaluator-reviewer"
                                                >
                                                    <div className="space-y-8 px-4">
                                                        <CustomLabelInput
                                                            labelID="name"
                                                            inputID="name"
                                                            labelName="Nama"
                                                            onChangeInput={(
                                                                e,
                                                            ) =>
                                                                setEvaluator(
                                                                    'name',
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                        <CustomLabelInput
                                                            labelID="occupation"
                                                            inputID="occupation"
                                                            labelName="Jabatan"
                                                            onChangeInput={(
                                                                e,
                                                            ) =>
                                                                setEvaluator(
                                                                    'occupation',
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                        <CustomLabelInput
                                                            labelID="NUP"
                                                            inputID="NUP"
                                                            labelName="NUP"
                                                            onChangeInput={(
                                                                e,
                                                            ) =>
                                                                setEvaluator(
                                                                    'nup',
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                        <div className="flex w-full gap-2">
                                                            <CustomButton
                                                                text="Batal"
                                                                variant="primary_ui"
                                                                type="button"
                                                                className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                                                onClick={() =>
                                                                    setOpenReviewerForm(
                                                                        false,
                                                                    )
                                                                }
                                                            />
                                                            <CustomButton
                                                                text="Tambahkan"
                                                                variant="primary_ui"
                                                                type="submit"
                                                                form="evaluator-reviewer"
                                                                className="bg-blue-ui text-white hover:bg-blue-ui"
                                                            />
                                                        </div>
                                                    </div>
                                                </form>
                                            </DialogContent>
                                        </Dialog>

                                        {/* ====================================== APPROVER FORM ======================================= */}
                                        <Dialog
                                            open={openApproverForm}
                                            onOpenChange={setOpenApproverForm}
                                        >
                                            <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                                                <DialogHeader>
                                                    <DialogTitle className="text-center font-medium text-meteorite">
                                                        Evaluator - Menyetuji
                                                    </DialogTitle>
                                                    <DialogDescription hidden />
                                                </DialogHeader>
                                                <form
                                                    onSubmit={submitApprover}
                                                    id="evaluator-approver"
                                                >
                                                    <div className="space-y-8 px-4">
                                                        <CustomLabelInput
                                                            labelID="name"
                                                            inputID="name"
                                                            labelName="Nama"
                                                            onChangeInput={(
                                                                e,
                                                            ) =>
                                                                setEvaluator(
                                                                    'name',
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                        <CustomLabelInput
                                                            labelID="occupation"
                                                            inputID="occupation"
                                                            labelName="Jabatan"
                                                            onChangeInput={(
                                                                e,
                                                            ) =>
                                                                setEvaluator(
                                                                    'occupation',
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                        <CustomLabelInput
                                                            labelID="NUP"
                                                            inputID="NUP"
                                                            labelName="NUP"
                                                            onChangeInput={(
                                                                e,
                                                            ) =>
                                                                setEvaluator(
                                                                    'nup',
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                        />
                                                        <div className="flex w-full gap-2">
                                                            <CustomButton
                                                                text="Batal"
                                                                variant="primary_ui"
                                                                type="button"
                                                                className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                                                onClick={() =>
                                                                    setOpenReviewerForm(
                                                                        false,
                                                                    )
                                                                }
                                                            />
                                                            <CustomButton
                                                                text="Tambahkan"
                                                                variant="primary_ui"
                                                                type="submit"
                                                                form="evaluator-approver"
                                                                className="bg-blue-ui text-white hover:bg-blue-ui"
                                                            />
                                                        </div>
                                                    </div>
                                                </form>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </CustomCard>
                            </div>

                            {/* ====================================== RIGHT SECTION ======================================= */}
                            <div className="space-y-[15px]">
                                <CustomCard>
                                    <CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Nilai Kerja Sama:
                                            </p>
                                            <p className="text-lg font-semibold">
                                                {formatCurrency(
                                                    activity_evaluation.cooperative_value,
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
                                                        activity_evaluation.start_date,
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
                                                        activity_evaluation.end_date,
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
                                    {activity_evaluation.work_lists.map(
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
                                                                (
                                                                    attachment,
                                                                ) => (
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
                                <CustomCard className="space-y-8">
                                    <div className="space-y-6">
                                        <FormSection
                                            name="Review"
                                            className="px-0"
                                        />
                                        <div className="space-y-3">
                                            <CustomCard className="flex justify-between gap-2">
                                                <p className="my-auto text-sm font-medium text-meteorite">
                                                    Ketepatan Penyelesaian
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <div id="commpletion-accuracy">
                                                        {[1, 2, 3, 4, 5].map(
                                                            (value) => (
                                                                <button
                                                                    key={value}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setData(
                                                                            'commpletion_accuracy',
                                                                            value,
                                                                        );
                                                                        const category =
                                                                            setCategory(
                                                                                value,
                                                                            );
                                                                        setCompletionAccuracyCategory(
                                                                            category as string,
                                                                        );
                                                                    }}
                                                                    className="focus:outline-none"
                                                                >
                                                                    <Star
                                                                        size={
                                                                            24
                                                                        }
                                                                        className={
                                                                            value <=
                                                                            data.commpletion_accuracy
                                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                                : 'fill-gray-300 text-gray-300'
                                                                        }
                                                                    />
                                                                </button>
                                                            ),
                                                        )}
                                                    </div>
                                                    <p className="my-auto font-poppins text-xs">
                                                        {
                                                            completion_accuracy_category
                                                        }
                                                    </p>
                                                </div>
                                            </CustomCard>
                                            <CustomCard className="flex justify-between gap-2">
                                                <p className="my-auto text-sm font-medium text-meteorite">
                                                    Ketepatan Pembayaran
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <div id="payment-accuracy">
                                                        {[1, 2, 3, 4, 5].map(
                                                            (value) => (
                                                                <button
                                                                    key={value}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setData(
                                                                            'payment_accuracy',
                                                                            value,
                                                                        );
                                                                        const category =
                                                                            setCategory(
                                                                                value,
                                                                            );
                                                                        setPaymentAccuracyCategory(
                                                                            category as string,
                                                                        );
                                                                    }}
                                                                    className="focus:outline-none"
                                                                >
                                                                    <Star
                                                                        size={
                                                                            24
                                                                        }
                                                                        className={
                                                                            value <=
                                                                            data.payment_accuracy
                                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                                : 'fill-gray-300 text-gray-300'
                                                                        }
                                                                    />
                                                                </button>
                                                            ),
                                                        )}
                                                    </div>
                                                    <p className="my-auto font-poppins text-xs">
                                                        {
                                                            payment_accuracy_category
                                                        }
                                                    </p>
                                                </div>
                                            </CustomCard>
                                            <CustomCard className="flex justify-between gap-2">
                                                <p className="my-auto text-sm font-medium text-meteorite">
                                                    Komunikasi dan Koordinasi
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <div id="communication-coordination">
                                                        {[1, 2, 3, 4, 5].map(
                                                            (value) => (
                                                                <button
                                                                    key={value}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setData(
                                                                            'coordination_communication',
                                                                            value,
                                                                        );
                                                                        const category =
                                                                            setCategory(
                                                                                value,
                                                                            );
                                                                        setCoordinationCommunicationCategory(
                                                                            category as string,
                                                                        );
                                                                    }}
                                                                    className="focus:outline-none"
                                                                >
                                                                    <Star
                                                                        size={
                                                                            24
                                                                        }
                                                                        className={
                                                                            value <=
                                                                            data.coordination_communication
                                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                                : 'fill-gray-300 text-gray-300'
                                                                        }
                                                                    />
                                                                </button>
                                                            ),
                                                        )}
                                                    </div>
                                                    <p className="my-auto font-poppins text-xs">
                                                        {
                                                            coordination_communication_category
                                                        }
                                                    </p>
                                                </div>
                                            </CustomCard>
                                            <CustomCard className="flex justify-between gap-2">
                                                <p className="my-auto text-sm font-medium text-meteorite">
                                                    Kualitas Pengerjaan
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <div id="deliverable-quality">
                                                        {[1, 2, 3, 4, 5].map(
                                                            (value) => (
                                                                <button
                                                                    key={value}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setData(
                                                                            'deliverable_quality',
                                                                            value,
                                                                        );
                                                                        const category =
                                                                            setCategory(
                                                                                value,
                                                                            );
                                                                        setDeliverableQualityCategory(
                                                                            category as string,
                                                                        );
                                                                    }}
                                                                    className="focus:outline-none"
                                                                >
                                                                    <Star
                                                                        size={
                                                                            24
                                                                        }
                                                                        className={
                                                                            value <=
                                                                            data.deliverable_quality
                                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                                : 'fill-gray-300 text-gray-300'
                                                                        }
                                                                    />
                                                                </button>
                                                            ),
                                                        )}
                                                    </div>
                                                    <p className="my-auto font-poppins text-xs">
                                                        {
                                                            deliverable_quality_category
                                                        }
                                                    </p>
                                                </div>
                                            </CustomCard>
                                        </div>
                                        <div className="space-y-6 px-4">
                                            <CustomTextarea
                                                labelID="notes"
                                                inputID="notes"
                                                labelName="Catatan"
                                                onChangeInput={(e) =>
                                                    setData(
                                                        'notes',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                            <CustomTextarea
                                                labelID="suggestion"
                                                inputID="suggestion"
                                                labelName="Saran"
                                                onChangeInput={(e) =>
                                                    setData(
                                                        'suggestion',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                </CustomCard>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2.5">
                            <div>
                                <CustomButton
                                    text="Batal"
                                    className="w-[120px] bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                    type="button"
                                    variant={'primary_ui'}
                                />
                            </div>
                            <div>
                                <CustomButton
                                    text="Simpan"
                                    type="button"
                                    onClick={() =>
                                        setOpenSaveConfirmation(true)
                                    }
                                    className="w-[120px]"
                                    variant={'primary_ui'}
                                />
                            </div>
                        </div>
                        <Dialog
                            open={openSaveConfirmation}
                            onOpenChange={setOpenSaveConfirmation}
                        >
                            <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                                <DialogHeader hidden>
                                    <DialogTitle hidden />
                                    <DialogDescription hidden />
                                </DialogHeader>
                                <div className="space-y-8">
                                    <div className="flex flex-col items-center justify-center space-y-4">
                                        <img
                                            src="/circle-check.svg"
                                            alt="Circle Check Icon"
                                        />
                                        <p className="text-center font-medium text-meteorite">
                                            {`Simpan Evaluasi Kegiatan ‘${activity_evaluation.name}’ ?`}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <CustomButton
                                            text="Tidak"
                                            variant="primary_ui"
                                            type="button"
                                            onClick={() =>
                                                setOpenSaveConfirmation(false)
                                            }
                                            className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                        />
                                        <CustomButton
                                            text="Ya, Simpan"
                                            variant="primary_ui"
                                            type="submit"
                                            form="evaluation-form"
                                            className="bg-dallas-green-hover hover:bg-dallas-green-hover"
                                        />
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </form>
                </div>
            </DesktopLayout>
        </div>
        // <div className="flex flex-col items-center justify-center space-y-10 py-20">
        //     <h1 className="text-3xl font-bold">Activity Evaluation Detail</h1>

        //     <div className="text-left">
        //         <h1 className="text-2xl font-bold">
        //             {activity_evaluation.name}
        //         </h1>
        //         <p>{activity_evaluation.code}</p>
        //         <p>Mitra: {activity_evaluation.partner_name}</p>
        //         <p>Area Kerja Sama: {activity_evaluation.cooperative_area}</p>
        //         <p>Aktivitas: {activity_evaluation.cooperative_activity}</p>
        //         <p>Nilai Kerja Sama: {cooperative_value}</p>
        //         <p>Tanggal Mulai: {start_date}</p>
        //         <p>Tanggal Selesai: {end_date}</p>
        //     </div>

        //     <form onSubmit={submit} className="w-1/2 space-y-6">
        //         <div>
        //             <Label htmlFor="implementation-result">
        //                 Hasil Penilaian
        //             </Label>
        //             <Textarea
        //                 id="implementation-result"
        //                 onChange={(e) =>
        //                     setData('implementation_result', e.target.value)
        //                 }
        //             />
        //         </div>
        //         <div className="space-y-4">
        //             <p className="font-bold">Menyetujui</p>
        //             {data.evaluator_approver.map((evaluator, index) => (
        //                 <div key={evaluator.app_id} className="flex gap-4">
        //                     <div className="w-full space-y-4">
        //                         <div className="flex flex-col">
        //                             <Label htmlFor="approver-name">Nama</Label>
        //                             <div>
        //                                 <Input
        //                                     type="text"
        //                                     id="approver-name"
        //                                     onChange={(e) =>
        //                                         handleApproverChange(
        //                                             evaluator.app_id,
        //                                             'name',
        //                                             e.target.value,
        //                                         )
        //                                     }
        //                                 />
        //                             </div>
        //                         </div>
        //                         <div className="flex flex-col">
        //                             <Label htmlFor="approver-occupation">
        //                                 Jabatan
        //                             </Label>
        //                             <div>
        //                                 <Input
        //                                     type="text"
        //                                     id="approver-occupation"
        //                                     onChange={(e) =>
        //                                         handleApproverChange(
        //                                             evaluator.app_id,
        //                                             'occupation',
        //                                             e.target.value,
        //                                         )
        //                                     }
        //                                 />
        //                             </div>
        //                         </div>
        //                         <div className="flex flex-col">
        //                             <Label htmlFor="approver-NUP">NUP</Label>
        //                             <div>
        //                                 <Input
        //                                     type="text"
        //                                     id="approver-NUP"
        //                                     onChange={(e) =>
        //                                         handleApproverChange(
        //                                             evaluator.app_id,
        //                                             'nup',
        //                                             e.target.value,
        //                                         )
        //                                     }
        //                                 />
        //                             </div>
        //                         </div>
        //                     </div>

        //                     {index === 0 ? (
        //                         <button
        //                             type="button"
        //                             onClick={addApprover}
        //                             className="float-right"
        //                         >
        //                             Tambah
        //                         </button>
        //                     ) : (
        //                         <button
        //                             type="button"
        //                             onClick={() =>
        //                                 removeApprover(evaluator.app_id)
        //                             }
        //                             className="my-auto"
        //                         >
        //                             Hapus
        //                         </button>
        //                     )}
        //                 </div>
        //             ))}
        //         </div>
        //         <div className="space-y-4">
        //             <p className="font-bold">Mengetahui</p>
        //             {data.evaluator_reviewer.map((reviewer, index) => (
        //                 <div key={reviewer.app_id} className="flex gap-4">
        //                     <div className="w-full space-y-4">
        //                         <div className="flex flex-col">
        //                             <Label htmlFor="reviewer-name">Nama</Label>
        //                             <div>
        //                                 <Input
        //                                     type="text"
        //                                     id="reviewer-name"
        //                                     onChange={(e) =>
        //                                         handleReviewerChange(
        //                                             reviewer.app_id,
        //                                             'name',
        //                                             e.target.value,
        //                                         )
        //                                     }
        //                                 />
        //                             </div>
        //                         </div>
        //                         <div className="flex flex-col">
        //                             <Label htmlFor="reviewer-occupation">
        //                                 Jabatan
        //                             </Label>
        //                             <div>
        //                                 <Input
        //                                     type="text"
        //                                     id="reviewer-occupation"
        //                                     onChange={(e) =>
        //                                         handleReviewerChange(
        //                                             reviewer.app_id,
        //                                             'occupation',
        //                                             e.target.value,
        //                                         )
        //                                     }
        //                                 />
        //                             </div>
        //                         </div>
        //                         <div className="flex flex-col">
        //                             <Label htmlFor="reviewer-NUP">NUP</Label>
        //                             <div>
        //                                 <Input
        //                                     type="text"
        //                                     id="reviewer-NUP"
        //                                     onChange={(e) =>
        //                                         handleReviewerChange(
        //                                             reviewer.app_id,
        //                                             'nup',
        //                                             e.target.value,
        //                                         )
        //                                     }
        //                                 />
        //                             </div>
        //                         </div>
        //                     </div>

        //                     {index === 0 ? (
        //                         <button
        //                             type="button"
        //                             onClick={addAReviewer}
        //                             className="float-right"
        //                         >
        //                             Tambah
        //                         </button>
        //                     ) : (
        //                         <button
        //                             type="button"
        //                             onClick={() =>
        //                                 removeReviewer(reviewer.app_id)
        //                             }
        //                             className="my-auto"
        //                         >
        //                             Hapus
        //                         </button>
        //                     )}
        //                 </div>
        //             ))}
        //         </div>

        //         <div className="flex gap-10">
        //             <Label htmlFor="commpletion-accuracy" className="my-auto">
        //                 Ketepatan Penyelesaan
        //             </Label>
        //             <div id="commpletion-accuracy">
        //                 {[1, 2, 3, 4, 5].map((value) => (
        //                     <button
        //                         key={value}
        //                         type="button"
        //                         onClick={() => {
        //                             setData('commpletion_accuracy', value);
        //                             const category = setCategory(value);
        //                             setCompletionAccuracyCategory(
        //                                 category as string,
        //                             );
        //                         }}
        //                         className="focus:outline-none"
        //                     >
        //                         <Star
        //                             size={32}
        //                             className={
        //                                 value <= data.commpletion_accuracy
        //                                     ? 'fill-yellow-400 text-yellow-400'
        //                                     : 'fill-gray-300 text-gray-300'
        //                             }
        //                         />
        //                     </button>
        //                 ))}
        //             </div>
        //             <p className="my-auto">{completion_accuracy_category}</p>
        //         </div>
        //         <div className="flex gap-10">
        //             <Label htmlFor="payment-accuracy" className="my-auto">
        //                 Ketepatan Pembayaran
        //             </Label>
        //             <div id="payment-accuracy">
        //                 {[1, 2, 3, 4, 5].map((value) => (
        //                     <button
        //                         key={value}
        //                         type="button"
        //                         onClick={() =>
        //                             setData('payment_accuracy', value)
        //                         }
        //                         className="focus:outline-none"
        //                     >
        //                         <Star
        //                             size={32}
        //                             className={
        //                                 value <= data.payment_accuracy
        //                                     ? 'fill-yellow-400 text-yellow-400'
        //                                     : 'fill-gray-300 text-gray-300'
        //                             }
        //                         />
        //                     </button>
        //                 ))}
        //             </div>
        //             {/* <p className="my-auto">{completion_accuracy_category}</p> */}
        //         </div>
        //         <div className="flex gap-5">
        //             <Label
        //                 htmlFor="coordination-communication"
        //                 className="my-auto"
        //             >
        //                 Komunikas dan Koordinasi
        //             </Label>
        //             <div id="coordination-communication">
        //                 {[1, 2, 3, 4, 5].map((value) => (
        //                     <button
        //                         key={value}
        //                         type="button"
        //                         onClick={() =>
        //                             setData('coordination_communication', value)
        //                         }
        //                         className="focus:outline-none"
        //                     >
        //                         <Star
        //                             size={32}
        //                             className={
        //                                 value <= data.coordination_communication
        //                                     ? 'fill-yellow-400 text-yellow-400'
        //                                     : 'fill-gray-300 text-gray-300'
        //                             }
        //                         />
        //                     </button>
        //                 ))}
        //             </div>
        //             {/* <p className="my-auto">{completion_accuracy_category}</p> */}
        //         </div>
        //         <div className="flex gap-16">
        //             <Label htmlFor="deliverable-quality" className="my-auto">
        //                 Kualitas Deliverable
        //             </Label>
        //             <div id="deliverable-quality">
        //                 {[1, 2, 3, 4, 5].map((value) => (
        //                     <button
        //                         key={value}
        //                         type="button"
        //                         onClick={() =>
        //                             setData('deliverable_quality', value)
        //                         }
        //                         className="focus:outline-none"
        //                     >
        //                         <Star
        //                             size={32}
        //                             className={
        //                                 value <= data.deliverable_quality
        //                                     ? 'fill-yellow-400 text-yellow-400'
        //                                     : 'fill-gray-300 text-gray-300'
        //                             }
        //                         />
        //                     </button>
        //                 ))}
        //             </div>
        //             {/* <p className="my-auto">{completion_accuracy_category}</p> */}
        //         </div>

        //         <div>
        //             <Label htmlFor="notes">Catatan</Label>

        //             <Textarea
        //                 id="notes"
        //                 onChange={(e) => setData('notes', e.target.value)}
        //             />
        //         </div>
        //         <div>
        //             <Label htmlFor="suggestion">Saran</Label>
        //             <Textarea
        //                 id="suggestion"
        //                 onChange={(e) => setData('suggestion', e.target.value)}
        //             />
        //         </div>

        //         <Button type="submit" className="w-full">
        //             Submit
        //         </Button>
        //     </form>
        // </div>
    );
}
