import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomCurrencyInput from '@/components/custom-currency-input';
import CustomDatepicker from '@/components/custom-datepicker';
import CustomHeader from '@/components/custom-header';
import CustomLabelInput from '@/components/custom-label-input';
import CustomSelectbox from '@/components/custom-selectbox';
import CustomTextarea from '@/components/custom-textarea';
import CustomUploader from '@/components/custom-uploader';
import FormSection from '@/components/form-section';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import MobileLayout from '@/layouts/mobile-layout';
import type {
    CooperativeContractForm,
    PaymentTerms,
    SharedInterface,
} from '@/types';
import { Link, useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function AddCooperativeContract() {
    const { approved_proposal } = usePage<SharedInterface>().props;
    const [open, setOpen] = useState(false);
    const [openFinalizationDeadline, setOpenFinalizationDeadline] =
        useState(false);
    const [openStartContract, setOpenStartContract] = useState(false);
    const [openEndContract, setOpenEndContract] = useState(false);
    const [openConfirmation, setOpenConfirmation] = useState(false);

    const academicActivity = [
        'Penelitian',
        'Praktek Psikolog',
        'Magang',
        'Dosen Tamu',
        'Aktivitas Lainnya',
    ];

    const nonAcademicActivity = [
        'Penelitian Berbayar',
        'Sponsorship',
        'Assessment',
        'Penyewaan',
        'Renovasi',
        'Aktivitas Lainnya',
    ];

    const { data, setData, errors, post, reset } =
        useForm<CooperativeContractForm>({
            app_id: approved_proposal.app_id,
            code: approved_proposal.code,
            initiator_name: approved_proposal.initiator_name,
            cooperation_name: approved_proposal.cooperation_name,
            partner_name: approved_proposal.partner_name,
            cooperation_area: approved_proposal.cooperation_area,
            cooperation_activity: approved_proposal.cooperation_activity,
            finalization_deadline: undefined,
            cooperation_scope: approved_proposal.cooperation_scope,
            cooperation_period_in_numeric:
                approved_proposal.cooperation_period_in_numeric,
            cooperation_period_in_text:
                approved_proposal.cooperation_period_in_text,
            start_contract: undefined,
            end_contract: undefined,
            undersigned_parties_from_university: '',
            university_position: '',
            undersigned_parties_from_partner: '',
            partner_position: '',
            draft_contract: approved_proposal.draft_contract,
            contract_type: approved_proposal.contract_type,
            funding_type: approved_proposal.funding_type,
            cooperation_value: approved_proposal.cooperation_value,
            partners: approved_proposal.partners,
            payment_terms: [
                {
                    app_id: uuidv4(),
                    amount: '',
                    due_date: undefined,
                },
            ],
        });

    const activity_lists = [
        {
            app_id: '1',
            name: 'Penelitian',
            type: 'academic',
        },
        {
            app_id: '2',
            name: 'Praktek Psikolog',
            type: 'academic',
        },
        {
            app_id: '3',
            name: 'Magang',
            type: 'academic',
        },
        {
            app_id: '4',
            name: 'Dosen Tamu',
            type: 'academic',
        },
        {
            app_id: '5',
            name: 'Penelitian Berbayar',
            type: 'non-academic',
        },
        {
            app_id: '6',
            name: 'Sponsorship',
            type: 'non-academic',
        },
        {
            app_id: '7',
            name: 'Assessment',
            type: 'non-academic',
        },
        {
            app_id: '8',
            name: 'Penyewaan',
            type: 'non-academic',
        },
        {
            app_id: '9',
            name: 'Renovasi',
            type: 'non-academic',
        },
        {
            app_id: '10',
            name: 'Aktivitas Lainnya',
            type: 'other',
        },
    ];
    const [activities, setActivities] = useState(activity_lists);

    function setDisabledEndDate(date: Date) {
        if (data.start_contract) {
            return date <= data.start_contract;
        }
    }

    const [openStates, setOpenStates] = useState<Record<string, boolean>>(() =>
        data.payment_terms.reduce<Record<string, boolean>>((acc, d) => {
            acc[d.app_id] = false;
            return acc;
        }, {}),
    );

    const setOpenById = (id: string, val: boolean) =>
        setOpenStates((prev) => ({ ...prev, [id]: val }));

    function handlePaymentTermChange<K extends keyof Omit<PaymentTerms, 'id'>>(
        id: string,
        field: K,
        value: PaymentTerms[K],
    ) {
        const updated = data.payment_terms.map((payment) =>
            payment.app_id === id ? { ...payment, [field]: value } : payment,
        );
        setData('payment_terms', updated);
    }

    const addTermPayment = () => {
        const newPaymentTerm: PaymentTerms = {
            app_id: uuidv4(),
            amount: '',
            due_date: undefined,
        };
        setData('payment_terms', [...data.payment_terms, newPaymentTerm]);
        setOpenStates((prev) => ({ ...prev, [newPaymentTerm.app_id]: false }));
    };

    const removeDocument = (id: string) => {
        setData(
            'payment_terms',
            data.payment_terms.filter((d) => d.app_id !== id),
        );
        setOpenStates((prev) => {
            const copy = { ...prev };
            delete copy[id];
            return copy;
        });
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/cooperative-contract/add', {
            preserveScroll: false,
            onError: (e) => {
                setOpenConfirmation(false);
                console.log(e);
            },
        });
    }

    return (
        <div>
            <MobileLayout>
                <div className="relative z-20 flex items-center justify-center lg:hidden">
                    <div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-10 font-inter">
                        <CustomHeader
                            name="Kontrak Kerja Sama"
                            path={`/proposal-submission/${approved_proposal.app_id}`}
                        />

                        <div className="space-y-[15px] px-5">
                            <CustomCard className="space-y-4 bg-green-pale py-[18px] shadow-green-card">
                                <div className="flex flex-wrap justify-between">
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            ID Pengajuan
                                        </p>
                                        <p className="text-sm">
                                            {approved_proposal.code}
                                        </p>
                                    </div>
                                    <div className="my-auto">
                                        <Link
                                            href={`/proposal-submission/${approved_proposal.app_id}/preview`}
                                            prefetch="click"
                                        >
                                            <CustomButton
                                                text="Lihat Usulan"
                                                variant={'outline_ui'}
                                                useRightIcon
                                                className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover"
                                            />
                                        </Link>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-soft-gray">
                                        Perihal Kerja Sama
                                    </p>
                                    <p className="text-lg font-medium text-dallas-green">
                                        {approved_proposal.cooperation_name}
                                    </p>
                                </div>
                                <div className="grid grid-cols-2">
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Perihal Kerja Sama
                                        </p>
                                        <p className="text-sm">
                                            {approved_proposal.cooperation_area}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Aktifitas
                                        </p>
                                        <p className="text-sm">
                                            {
                                                approved_proposal.cooperation_activity
                                            }
                                        </p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2">
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Inisiator
                                        </p>
                                        <p className="text-sm">
                                            {approved_proposal.initiator_name}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Email
                                        </p>
                                        <p className="w-44 truncate text-sm">
                                            {
                                                approved_proposal.partners?.[0]
                                                    .email
                                            }
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-soft-gray">
                                        Mitra
                                    </p>
                                    <p className="w-44 truncate text-sm">
                                        {
                                            approved_proposal.partners?.[0]
                                                .partner_name
                                        }
                                    </p>
                                </div>
                            </CustomCard>
                        </div>

                        <form
                            onSubmit={submit}
                            className="space-y-10"
                            id="contract-form"
                        >
                            {/* PROPOSAL INFORMATION ========================================================================== */}
                            <div className="space-y-4">
                                <FormSection name="Kontrak" />
                                <div className="space-y-6 px-8">
                                    <CustomLabelInput
                                        labelID="cooperation-name"
                                        labelName="Perihal Kerja Sama"
                                        inputID="cooperation-name"
                                        onChangeInput={(e) =>
                                            setData(
                                                'cooperation_name',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            approved_proposal.cooperation_name
                                        }
                                    >
                                        {errors.cooperation_name && (
                                            <p className="text-xs text-red-500">
                                                silahkan isi
                                            </p>
                                        )}
                                    </CustomLabelInput>
                                    <div className="flex w-full gap-8">
                                        <CustomSelectbox
                                            labelID="cooperation-area"
                                            labelName="Area Kerja Sama"
                                            selectID="cooperation-area"
                                            onValueChange={(e) => {
                                                setData('cooperation_area', e);
                                                if (e === 'Akademik') {
                                                    setActivities(
                                                        activity_lists.filter(
                                                            (activity) =>
                                                                activity.type ===
                                                                    'academic' ||
                                                                activity.type ===
                                                                    'other',
                                                        ),
                                                    );
                                                } else {
                                                    setActivities(
                                                        activity_lists.filter(
                                                            (activity) =>
                                                                activity.type ===
                                                                    'non-academic' ||
                                                                activity.type ===
                                                                    'other',
                                                        ),
                                                    );
                                                }
                                            }}
                                            defaultValue={data.cooperation_area}
                                            items={[
                                                {
                                                    app_id: '1',
                                                    name: 'Non Akademik',
                                                    type: 'cooperation-area',
                                                },
                                                {
                                                    app_id: '2',
                                                    name: 'Akademik',
                                                    type: 'cooperation-area',
                                                },
                                            ]}
                                        />

                                        <CustomSelectbox
                                            labelID="cooperation-activity"
                                            labelName="Aktifitas"
                                            selectID="cooperation-activity"
                                            onValueChange={(e) => {
                                                setData(
                                                    'cooperation_activity',
                                                    e,
                                                );
                                            }}
                                            defaultValue={
                                                data.cooperation_activity
                                            }
                                            items={activities}
                                            disabled={
                                                data.cooperation_area === ''
                                            }
                                        />
                                    </div>

                                    <CustomDatepicker
                                        labelID="finalization-deadline"
                                        labelName="Batas Finalisasi"
                                        open={openFinalizationDeadline}
                                        setOpen={setOpenFinalizationDeadline}
                                        dateID="finalization-deadline"
                                        useDefaultIcon={false}
                                        dateName={
                                            data.finalization_deadline
                                                ? typeof data.finalization_deadline ===
                                                  'string'
                                                    ? data.finalization_deadline
                                                    : (
                                                          data.finalization_deadline as Date
                                                      ).toLocaleDateString()
                                                : 'Pilih Tanggal'
                                        }
                                        selected={
                                            typeof data.finalization_deadline ===
                                            'string'
                                                ? data.finalization_deadline
                                                    ? new Date(
                                                          data.finalization_deadline,
                                                      )
                                                    : undefined
                                                : data.finalization_deadline
                                        }
                                        onSelect={(date) => {
                                            setData(
                                                'finalization_deadline',
                                                date,
                                            );
                                            setOpenFinalizationDeadline(false);
                                        }}
                                    >
                                        {errors.finalization_deadline && (
                                            <p className="text-xs text-red-500">
                                                silahkan isi
                                            </p>
                                        )}
                                    </CustomDatepicker>

                                    <CustomTextarea
                                        labelID="cooperation-scope"
                                        labelName="Ruang Lingkup"
                                        inputID="cooperation-scope"
                                        onChangeInput={(e) =>
                                            setData(
                                                'cooperation_scope',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            approved_proposal.cooperation_scope
                                        }
                                    >
                                        {errors.cooperation_scope && (
                                            <p className="text-xs text-red-500">
                                                silahkan isi
                                            </p>
                                        )}
                                    </CustomTextarea>
                                </div>
                            </div>

                            {/* CONTRACT PERIOD INFORMATION ========================================================================== */}
                            <div className="space-y-4">
                                <FormSection name="Periode Kerja Sama" />
                                <div className="space-y-6 px-8">
                                    <div className="flex gap-4">
                                        <CustomLabelInput
                                            labelID="cooperation-period-numeric"
                                            labelName="Periode"
                                            inputID="cooperation-period-numeric"
                                            onChangeInput={(e) =>
                                                setData(
                                                    'cooperation_period_in_numeric',
                                                    e.target.value,
                                                )
                                            }
                                            defaultValue={
                                                approved_proposal.cooperation_period_in_numeric
                                            }
                                        >
                                            {errors.cooperation_period_in_numeric && (
                                                <p className="text-xs text-red-500">
                                                    silahkan isi
                                                </p>
                                            )}
                                        </CustomLabelInput>

                                        <CustomSelectbox
                                            labelID="cooperation-period-text"
                                            labelName="Periode"
                                            selectID="cooperation-period-text"
                                            items={[
                                                {
                                                    app_id: '1',
                                                    name: 'Bulan',
                                                    type: 'cooperation-period-text',
                                                },
                                                {
                                                    app_id: '2',
                                                    name: 'Tahun',
                                                    type: 'cooperation-period-text',
                                                },
                                            ]}
                                            onValueChange={(e) => {
                                                setData(
                                                    'cooperation_period_in_text',
                                                    e,
                                                );
                                            }}
                                            hidden
                                            className="mt-[13px]"
                                            defaultValue={
                                                approved_proposal.cooperation_period_in_text
                                            }
                                        />
                                    </div>
                                    <CustomDatepicker
                                        labelID="start-contract"
                                        labelName="Mulai Kontrak"
                                        open={openStartContract}
                                        setOpen={setOpenStartContract}
                                        dateID="start-contract"
                                        useDefaultIcon={false}
                                        dateName={
                                            data.start_contract
                                                ? typeof data.start_contract ===
                                                  'string'
                                                    ? data.start_contract
                                                    : (
                                                          data.start_contract as Date
                                                      ).toLocaleDateString()
                                                : 'Pilih Tanggal'
                                        }
                                        selected={
                                            typeof data.start_contract ===
                                            'string'
                                                ? data.start_contract
                                                    ? new Date(
                                                          data.start_contract,
                                                      )
                                                    : undefined
                                                : data.start_contract
                                        }
                                        onSelect={(date) => {
                                            setData('start_contract', date);
                                            setOpenStartContract(false);
                                        }}
                                    >
                                        {errors.start_contract && (
                                            <p className="text-xs text-red-500">
                                                silahkan isi
                                            </p>
                                        )}
                                    </CustomDatepicker>
                                    <CustomDatepicker
                                        labelID="end-contract"
                                        labelName="Selesai Kontrak"
                                        open={openEndContract}
                                        setOpen={setOpenEndContract}
                                        dateID="end-contract"
                                        useDefaultIcon={false}
                                        disabledPopover={
                                            data.start_contract === undefined
                                        }
                                        disabled={(date) =>
                                            setDisabledEndDate(date) as boolean
                                        }
                                        dateName={
                                            data.end_contract
                                                ? typeof data.end_contract ===
                                                  'string'
                                                    ? data.end_contract
                                                    : (
                                                          data.end_contract as Date
                                                      ).toLocaleDateString()
                                                : 'Pilih Tanggal'
                                        }
                                        selected={
                                            typeof data.end_contract ===
                                            'string'
                                                ? data.end_contract
                                                    ? new Date(
                                                          data.end_contract,
                                                      )
                                                    : undefined
                                                : data.end_contract
                                        }
                                        onSelect={(date) => {
                                            setData('end_contract', date);
                                            setOpenEndContract(false);
                                        }}
                                    >
                                        {errors.end_contract && (
                                            <p className="text-xs text-red-500">
                                                silahkan isi
                                            </p>
                                        )}
                                    </CustomDatepicker>
                                </div>
                            </div>

                            {/* PIC INFORMATION ========================================================================== */}
                            <div className="space-y-4">
                                <FormSection name="Penanggung Jawab" />
                                <div className="space-y-6 px-8">
                                    <p className="font-quicksand font-bold text-blue-process">
                                        Civitas UI
                                    </p>
                                    <div className="flex w-full gap-4">
                                        <CustomLabelInput
                                            labelID="civitas-name"
                                            labelName="Yang bertanda tangan"
                                            inputID="civitas-name"
                                            onChangeInput={(e) =>
                                                setData(
                                                    'undersigned_parties_from_university',
                                                    e.target.value,
                                                )
                                            }
                                            defaultValue={
                                                approved_proposal.undersigned_parties_from_university
                                            }
                                        >
                                            {errors.undersigned_parties_from_university && (
                                                <p className="text-xs text-red-500">
                                                    silahkan isi
                                                </p>
                                            )}
                                        </CustomLabelInput>
                                        <CustomLabelInput
                                            labelID="civitas-occupation-name"
                                            labelName="Jabatan"
                                            inputID="civitas-occupation-name"
                                            onChangeInput={(e) =>
                                                setData(
                                                    'university_position',
                                                    e.target.value,
                                                )
                                            }
                                            defaultValue={
                                                approved_proposal.university_position
                                            }
                                            className="w-full"
                                        >
                                            {errors.university_position && (
                                                <p className="text-xs text-red-500">
                                                    silahkan isi
                                                </p>
                                            )}
                                        </CustomLabelInput>
                                    </div>
                                </div>
                                <div className="space-y-6 px-8">
                                    <p className="font-quicksand font-bold text-blue-process">
                                        Mitra
                                    </p>
                                    <div className="flex w-full gap-4">
                                        <CustomLabelInput
                                            labelID="partner-name"
                                            labelName="Yang bertanda tangan"
                                            inputID="partner-name"
                                            onChangeInput={(e) =>
                                                setData(
                                                    'undersigned_parties_from_partner',
                                                    e.target.value,
                                                )
                                            }
                                            defaultValue={
                                                approved_proposal.undersigned_parties_from_partner
                                            }
                                        >
                                            {errors.undersigned_parties_from_partner && (
                                                <p className="text-xs text-red-500">
                                                    silahkan isi
                                                </p>
                                            )}
                                        </CustomLabelInput>
                                        <CustomLabelInput
                                            labelID="partner-occupation"
                                            labelName="Jabatan"
                                            inputID="partner-occupation"
                                            onChangeInput={(e) =>
                                                setData(
                                                    'partner_position',
                                                    e.target.value,
                                                )
                                            }
                                            defaultValue={
                                                approved_proposal.partner_position
                                            }
                                            className="w-full"
                                        >
                                            {errors.partner_position && (
                                                <p className="text-xs text-red-500">
                                                    silahkan isi
                                                </p>
                                            )}
                                        </CustomLabelInput>
                                    </div>
                                </div>
                            </div>

                            {/* FUND INFORMATION ========================================================================== */}
                            <div className="space-y-4">
                                <FormSection name="Pendanaan" />
                                <div className="space-y-6 px-8">
                                    <div className="flex w-full gap-8">
                                        <CustomSelectbox
                                            labelID="contract-type"
                                            labelName="Jenis kontrak"
                                            selectID="contract-type"
                                            onValueChange={(e) => {
                                                setData('contract_type', e);
                                            }}
                                            defaultValue={data.contract_type}
                                            items={[
                                                {
                                                    app_id: '1',
                                                    name: 'MoU',
                                                    type: 'contract-type',
                                                },
                                                {
                                                    app_id: '2',
                                                    name: 'PKS',
                                                    type: 'contract-type',
                                                },
                                            ]}
                                        />
                                        <CustomSelectbox
                                            labelID="fund-type"
                                            labelName="Jenis Pendanaan"
                                            selectID="fund-type"
                                            items={[
                                                {
                                                    app_id: '1',
                                                    name: 'Nominal',
                                                    type: 'fund-type',
                                                },
                                                {
                                                    app_id: '2',
                                                    name: 'Non Nominal',
                                                    type: 'fund-type',
                                                },
                                            ]}
                                            defaultValue={data.funding_type}
                                            onValueChange={(e) => {
                                                setData('funding_type', e);

                                                if (e === 'Non Nominal') {
                                                    setData(
                                                        'cooperation_value',
                                                        '',
                                                    );
                                                    reset('payment_terms');
                                                    setData('payment_terms', [
                                                        {
                                                            app_id: uuidv4(),
                                                            amount: '',
                                                            due_date: undefined,
                                                        },
                                                    ]);
                                                }
                                            }}
                                        />
                                    </div>
                                    {data.funding_type === 'Nominal' && (
                                        <CustomCurrencyInput
                                            labelID="cooperation-value"
                                            labelName="Nilai Kerja Sama"
                                            inputID="cooperation-value"
                                            onValueChange={(e) =>
                                                setData(
                                                    'cooperation_value',
                                                    e as string,
                                                )
                                            }
                                            defaultValue={
                                                data.cooperation_value as string
                                            }
                                        >
                                            {errors.cooperation_value && (
                                                <p className="text-xs text-red-500">
                                                    silahkan isi
                                                </p>
                                            )}
                                        </CustomCurrencyInput>
                                    )}
                                    <CustomUploader
                                        text="Draft Kontrak"
                                        info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
                                        accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                        onChange={(e) => {
                                            const file = e.target?.files?.[0];
                                            const maximumSize = 10485760; // 10MB
                                            if (
                                                file &&
                                                file.size > maximumSize
                                            ) {
                                                e.target.value = '';
                                                return;
                                            }
                                            setData('draft_contract', file);
                                        }}
                                        data={data.draft_contract}
                                    >
                                        {errors.draft_contract && (
                                            <p className="text-xs text-red-500">
                                                silahkan pilih
                                            </p>
                                        )}
                                    </CustomUploader>
                                </div>
                            </div>

                            {/* PAYMENT TERM INFORMATION ========================================================================== */}
                            {data.funding_type === 'Nominal' && (
                                <div className="space-y-4">
                                    <FormSection name="Term Pembayaran" />
                                    <div className="space-y-4 px-4">
                                        {data.payment_terms.map(
                                            (paymentTerm, index) => (
                                                <CustomCard
                                                    key={paymentTerm.app_id}
                                                    className="space-y-4 bg-blue-pale"
                                                >
                                                    <div className="flex justify-between rounded-[80px] bg-purple-lite px-5 py-2.5">
                                                        <p className="font-quicksand text-sm font-bold">
                                                            Termin {index + 1}
                                                        </p>
                                                        <button
                                                            type="button"
                                                            className="font-quicksand text-xs font-bold text-warm-red"
                                                            onClick={() =>
                                                                removeDocument(
                                                                    paymentTerm.app_id,
                                                                )
                                                            }
                                                        >
                                                            Hapus
                                                        </button>
                                                    </div>
                                                    <div className="flex gap-4">
                                                        <CustomCurrencyInput
                                                            labelID={`amount ${index + 1}`}
                                                            labelName="Jumlah"
                                                            inputID={`amount ${index + 1}`}
                                                            onValueChange={(
                                                                e,
                                                            ) => {
                                                                handlePaymentTermChange(
                                                                    paymentTerm.app_id,
                                                                    'amount',
                                                                    e as string,
                                                                );
                                                            }} // val is unformatted string number
                                                            className="w-full pt-2.5"
                                                        >
                                                            {errors[
                                                                `payment_terms.${index}.amount`
                                                            ] && (
                                                                <p className="text-xs text-red-500">
                                                                    silahkan isi
                                                                </p>
                                                            )}
                                                        </CustomCurrencyInput>

                                                        <CustomDatepicker
                                                            labelID={`due-date ${index + 1}`}
                                                            labelName="Jatuh Tempo"
                                                            open={
                                                                !!openStates[
                                                                    paymentTerm
                                                                        .app_id
                                                                ]
                                                            }
                                                            setOpen={(isOpen) =>
                                                                setOpenById(
                                                                    paymentTerm.app_id,
                                                                    isOpen as boolean,
                                                                )
                                                            }
                                                            dateID={`due-date ${index + 1}`}
                                                            useDefaultIcon={
                                                                false
                                                            }
                                                            dateName={
                                                                paymentTerm.due_date
                                                                    ? format(
                                                                          paymentTerm.due_date,
                                                                          'dd/MM/yyyy',
                                                                      )
                                                                    : 'Pilih'
                                                            }
                                                            selected={
                                                                paymentTerm.due_date ??
                                                                undefined
                                                            }
                                                            onSelect={(
                                                                value,
                                                            ) => {
                                                                handlePaymentTermChange(
                                                                    paymentTerm.app_id,
                                                                    'due_date',
                                                                    value ??
                                                                        undefined,
                                                                );
                                                                setOpenById(
                                                                    paymentTerm.app_id,
                                                                    false,
                                                                );
                                                            }}
                                                        >
                                                            {errors[
                                                                `payment_terms.${index}.due_date`
                                                            ] && (
                                                                <p className="text-xs text-red-500">
                                                                    silahkan
                                                                    pilih
                                                                </p>
                                                            )}
                                                        </CustomDatepicker>
                                                    </div>
                                                </CustomCard>
                                            ),
                                        )}

                                        <CustomButton
                                            variant="outline_ui"
                                            text="+ Tambah Termin"
                                            type="button"
                                            onClick={addTermPayment}
                                        />
                                        {errors.payment_terms && (
                                            <p className="text-xs text-red-500">
                                                silahkan isi pembayaran
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="px-4 text-center">
                                <p className="font-inter text-sm text-meteorite">
                                    Pastikan data yang Anda masukan sudah sesuai
                                    sebelum menyimpan kontrak Kerja sama.
                                </p>
                                <div className="flex gap-4 pt-4">
                                    <Link
                                        className="w-full"
                                        preserveScroll={true}
                                        href={`/proposal-submission/${approved_proposal.app_id}`}
                                    >
                                        <CustomButton
                                            text="Batal"
                                            variant="secondary_ui"
                                        />
                                    </Link>
                                    <CustomButton
                                        text="Simpan"
                                        variant="primary_ui"
                                        type="button"
                                        onClick={() =>
                                            setOpenConfirmation(true)
                                        }
                                        className="bg-dallas-green hover:bg-dallas-green"
                                    />
                                </div>
                            </div>
                        </form>
                        <Dialog
                            open={openConfirmation}
                            onOpenChange={setOpenConfirmation}
                        >
                            <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                                <DialogHeader hidden>
                                    <DialogTitle hidden />
                                    <DialogDescription hidden />
                                </DialogHeader>
                                <div className="space-y-8">
                                    <div className="flex flex-col items-center justify-center">
                                        <img
                                            src="/green-confirm.svg"
                                            alt="Green Confirmation Icon"
                                        />
                                        <p className="text-center font-medium text-meteorite">
                                            Simpan Data Kontrak Kerja Sama ini ?
                                        </p>
                                    </div>
                                    <div className="flex w-full gap-2">
                                        <CustomButton
                                            text="Tidak"
                                            variant="primary_ui"
                                            type="button"
                                            onClick={() =>
                                                setOpenConfirmation(false)
                                            }
                                            className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                        />
                                        <CustomButton
                                            text="Ya, Simpan"
                                            variant="primary_ui"
                                            type="submit"
                                            onClick={() => submit}
                                            form="contract-form"
                                            className="bg-dallas-green-hover hover:bg-dallas-green-hover"
                                        />
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </MobileLayout>
            {/* <DesktopLayout>
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-3xl font-bold">
                        Add Cooperative Contract
                    </h1>

                    <form className="space-y-8" onSubmit={submit}>
                        <section className="space-y-4">
                            <p className="font-bold">Kontrak</p>
                            <div className="flex gap-4">
                                <div>
                                    <Label htmlFor="cooperation-area">
                                        Area Kerja Sama
                                    </Label>
                                    <Select
                                        onValueChange={(e) => {
                                            setData(
                                                'approved_proposal.cooperation_area',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal
                                                .cooperation_area
                                        }
                                    >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Pilih" />
                                        </SelectTrigger>
                                        <SelectContent id="cooperation-area">
                                            <SelectGroup>
                                                <SelectItem value="Non Akademik">
                                                    Non Akademik
                                                </SelectItem>
                                                <SelectItem value="Akademik">
                                                    Akademik
                                                </SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label htmlFor="cooperation-activity">
                                        Aktivitas
                                    </Label>
                                    <Select
                                        onValueChange={(e) => {
                                            setData(
                                                'approved_proposal.cooperation_activity',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal
                                                .cooperation_activity
                                        }
                                    >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Pilih" />
                                        </SelectTrigger>
                                        <SelectContent id="cooperation-activity">
                                            <SelectGroup>
                                                {academicActivity.map(
                                                    (activity) => (
                                                        <SelectItem
                                                            value={activity}
                                                            key={activity}
                                                        >
                                                            {activity}
                                                        </SelectItem>
                                                    ),
                                                )}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label
                                        htmlFor="submission-response-deadline"
                                        className="pt-1"
                                    >
                                        Deadline Finalisasi
                                    </Label>
                                    <Popover open={open} onOpenChange={setOpen}>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                id="date"
                                                className="w-48 justify-between font-normal"
                                            >
                                                {data.approved_proposal
                                                    .finalization_deadline
                                                    ? typeof data
                                                          .approved_proposal
                                                          .finalization_deadline ===
                                                      'string'
                                                        ? data.approved_proposal
                                                              .finalization_deadline
                                                        : (
                                                              data
                                                                  .approved_proposal
                                                                  .finalization_deadline as Date
                                                          ).toLocaleDateString()
                                                    : 'Pilih Tanggal'}
                                                <ChevronDownIcon />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent
                                            className="w-auto overflow-hidden p-0"
                                            align="start"
                                        >
                                            <Calendar
                                                mode="single"
                                                selected={
                                                    typeof data
                                                        .approved_proposal
                                                        .finalization_deadline ===
                                                    'string'
                                                        ? data.approved_proposal
                                                              .finalization_deadline
                                                            ? new Date(
                                                                  data.approved_proposal.finalization_deadline,
                                                              )
                                                            : undefined
                                                        : data.approved_proposal
                                                              .finalization_deadline
                                                }
                                                onSelect={(date) => {
                                                    setData(
                                                        'approved_proposal.finalization_deadline',
                                                        date,
                                                    );
                                                    setOpen(false);
                                                }}
                                                captionLayout="dropdown"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="cooperation-name">
                                    Judul Kontrak Kerja Sama
                                </Label>
                                <Input
                                    type="text"
                                    id="cooperation-name"
                                    onChange={(e) =>
                                        setData(
                                            'approved_proposal.cooperation_name',
                                            e.target.value,
                                        )
                                    }
                                    defaultValue={
                                        data.approved_proposal.cooperation_name
                                    }
                                />
                            </div>
                            <div>
                                <Label htmlFor="cooperation-scope">
                                    Ruang Lingkup
                                </Label>
                                <Textarea
                                    id="cooperation-scope"
                                    onChange={(e) =>
                                        setData(
                                            'approved_proposal.cooperation_scope',
                                            e.target.value,
                                        )
                                    }
                                    defaultValue={
                                        data.approved_proposal.cooperation_scope
                                    }
                                />
                            </div>

                            <div className="flex gap-4">
                                <div className="w-full">
                                    <Label htmlFor="cooperation-period-numeric">
                                        Periode Kerja Sama
                                    </Label>
                                    <Input
                                        type="text"
                                        id="cooperation-period-numeric"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.cooperation_period_in_numeric',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .cooperation_period_in_numeric
                                        }
                                    />
                                </div>
                                <div className="w-full pt-6">
                                    <Label
                                        htmlFor="cooperation-period-text"
                                        hidden
                                    >
                                        Periode Kerja Sama
                                    </Label>
                                    <Select
                                        onValueChange={(e) => {
                                            setData(
                                                'approved_proposal.cooperation_period_in_text',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal
                                                .cooperation_period_in_text
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Pilih" />
                                        </SelectTrigger>
                                        <SelectContent id="cooperation-period-text">
                                            <SelectGroup>
                                                <SelectItem value="Bulan">
                                                    Bulan
                                                </SelectItem>
                                                <SelectItem value="Tahun">
                                                    Tahun
                                                </SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex w-full flex-col gap-1">
                                    <Label
                                        htmlFor="start-contract"
                                        className="pt-1"
                                    >
                                        Tanggal Mulai Kontrak
                                    </Label>
                                    <Popover
                                        open={openStartContract}
                                        onOpenChange={setOpenStartContract}
                                    >
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                id="start-contract"
                                                className="w-full justify-between font-normal"
                                            >
                                                {data.approved_proposal
                                                    .start_contract
                                                    ? typeof data
                                                          .approved_proposal
                                                          .start_contract ===
                                                      'string'
                                                        ? data.approved_proposal
                                                              .start_contract
                                                        : (
                                                              data
                                                                  .approved_proposal
                                                                  .start_contract as Date
                                                          ).toLocaleDateString()
                                                    : 'Pilih Tanggal'}
                                                <ChevronDownIcon />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent
                                            className="w-auto overflow-hidden p-0"
                                            align="start"
                                        >
                                            <Calendar
                                                mode="single"
                                                selected={
                                                    typeof data
                                                        .approved_proposal
                                                        .start_contract ===
                                                    'string'
                                                        ? data.approved_proposal
                                                              .start_contract
                                                            ? new Date(
                                                                  data.approved_proposal.start_contract,
                                                              )
                                                            : undefined
                                                        : data.approved_proposal
                                                              .start_contract
                                                }
                                                onSelect={(date) => {
                                                    setData(
                                                        'approved_proposal.start_contract',
                                                        date,
                                                    );
                                                    setOpenStartContract(false);
                                                }}
                                                captionLayout="dropdown"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                                <div className="flex w-full flex-col gap-1">
                                    <Label
                                        htmlFor="end-contract"
                                        className="pt-1"
                                    >
                                        Tanggal Selesai Kontrak
                                    </Label>
                                    <Popover
                                        open={openEndContract}
                                        onOpenChange={setOpenEndContract}
                                    >
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                id="end-contract"
                                                className="w-full justify-between font-normal"
                                            >
                                                {data.approved_proposal
                                                    .end_contract
                                                    ? typeof data
                                                          .approved_proposal
                                                          .end_contract ===
                                                      'string'
                                                        ? data.approved_proposal
                                                              .end_contract
                                                        : (
                                                              data
                                                                  .approved_proposal
                                                                  .end_contract as Date
                                                          ).toLocaleDateString()
                                                    : 'Pilih Tanggal'}
                                                <ChevronDownIcon />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent
                                            className="w-auto overflow-hidden p-0"
                                            align="start"
                                        >
                                            <Calendar
                                                mode="single"
                                                selected={
                                                    typeof data
                                                        .approved_proposal
                                                        .end_contract ===
                                                    'string'
                                                        ? data.approved_proposal
                                                              .end_contract
                                                            ? new Date(
                                                                  data.approved_proposal.end_contract,
                                                              )
                                                            : undefined
                                                        : data.approved_proposal
                                                              .end_contract
                                                }
                                                onSelect={(date) => {
                                                    setData(
                                                        'approved_proposal.end_contract',
                                                        date,
                                                    );
                                                    setOpenEndContract(false);
                                                }}
                                                captionLayout="dropdown"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-full">
                                    <Label htmlFor="undersigned-parties-from-university">
                                        Pihak yang bertandatangan - Civitas UI
                                    </Label>
                                    <Input
                                        type="text"
                                        id="undersigned-parties-from-university"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.undersigned_parties_from_university',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .undersigned_parties_from_university
                                        }
                                    />
                                </div>
                                <div className="w-full pt-6">
                                    <Label htmlFor="university-position" hidden>
                                        Pihak yang bertandatangan - Civitas UI
                                    </Label>
                                    <Input
                                        type="text"
                                        id="university-position"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.university_position',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .university_position
                                        }
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-full">
                                    <Label htmlFor="undersigned-parties-from-partner">
                                        Pihak yang bertandatangan - Mitra
                                    </Label>
                                    <Input
                                        type="text"
                                        id="undersigned-parties-from-partner"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.undersigned_parties_from_partner',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .partner_position
                                        }
                                    />
                                </div>
                                <div className="w-full pt-6">
                                    <Label htmlFor="partner-position" hidden>
                                        Pihak yang bertandatangan - Mitra
                                    </Label>
                                    <Input
                                        type="text"
                                        id="partner-position"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.partner_position',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .partner_position
                                        }
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-full">
                                    <Label htmlFor="draft-contract">
                                        Draft Kontrak (MoU/PKS)
                                    </Label>
                                    <Input
                                        type="file"
                                        id="draft-contract"
                                        onChange={(e) => {
                                            const file = e.target?.files?.[0];
                                            const maximumSize = 5242880; // 5MB
                                            if (
                                                file &&
                                                file.size > maximumSize
                                            ) {
                                                e.target.value = '';
                                                return;
                                            }
                                            setData(
                                                'approved_proposal.draft_contract',
                                                file,
                                            );
                                        }}
                                        accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    />
                                </div>
                                <div className="w-full">
                                    <Label htmlFor="contract-type">
                                        Jenis Kontrak
                                    </Label>
                                    <Select
                                        onValueChange={(e) => {
                                            setData(
                                                'approved_proposal.contract_type',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal.contract_type
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Pilih" />
                                        </SelectTrigger>
                                        <SelectContent id="contract-type">
                                            <SelectGroup>
                                                <SelectItem value="MoU">
                                                    MoU
                                                </SelectItem>
                                                <SelectItem value="PKS">
                                                    PKS
                                                </SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-full">
                                    <Label htmlFor="funding-type">
                                        Jenis Pendanaan
                                    </Label>
                                    <Select
                                        onValueChange={(e) => {
                                            setData(
                                                'approved_proposal.funding_type',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal.funding_type
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Pilih" />
                                        </SelectTrigger>
                                        <SelectContent id="funding-type">
                                            <SelectGroup>
                                                <SelectItem value="Non Nominal">
                                                    Non Nominal
                                                </SelectItem>
                                                <SelectItem value="Nominal">
                                                    Nominal
                                                </SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {data.approved_proposal.funding_type ===
                                    'Nominal' && (
                                    <div className="w-full">
                                        <Label htmlFor="cooperation-value">
                                            Nilai Kerja Sama
                                        </Label>
                                        <CurrencyInput
                                            id="cooperation-value"
                                            prefix="Rp"
                                            decimalsLimit={2}
                                            className="flex h-9 w-full min-w-0 rounded-md rounded-r-none border border-r-0 border-input bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
                                            intlConfig={{
                                                locale: 'id-ID',
                                                currency: 'IDR',
                                            }}
                                            onValueChange={(e) =>
                                                setData(
                                                    'approved_proposal.cooperation_value',
                                                    e as string,
                                                )
                                            }
                                            defaultValue={
                                                approved_proposal.cooperation_value
                                            }
                                        />
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="space-y-4">
                            <p className="font-bold">Termin Pembayaran</p>
                            {data.payment_terms.map((paymentTerm, index) => (
                                <div key={paymentTerm.app_id}>
                                    <p>Pembayaran {index + 1}</p>
                                    <div className="flex gap-4">
                                        <div>
                                            <Label htmlFor="amount">
                                                Jumlah
                                            </Label>
                                            <CurrencyInput
                                                id="amount"
                                                prefix="Rp"
                                                decimalsLimit={2}
                                                className="flex h-9 w-full min-w-0 rounded-md rounded-r-none border border-r-0 border-input bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
                                                intlConfig={{
                                                    locale: 'id-ID',
                                                    currency: 'IDR',
                                                }}
                                                onValueChange={(e) => {
                                                    handlePaymentTermChange(
                                                        paymentTerm.app_id,
                                                        'amount',
                                                        e as string,
                                                    );
                                                }} // val is unformatted string number
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <Label
                                                htmlFor="due-date"
                                                className="pt-1"
                                            >
                                                Tanggal
                                            </Label>
                                            <Popover
                                                open={
                                                    !!openStates[
                                                        paymentTerm.app_id
                                                    ]
                                                }
                                                onOpenChange={(isOpen) =>
                                                    setOpenById(
                                                        paymentTerm.app_id,
                                                        isOpen,
                                                    )
                                                }
                                            >
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        id="date"
                                                        className="w-48 justify-between font-normal"
                                                    >
                                                        {paymentTerm.due_date
                                                            ? format(
                                                                  paymentTerm.due_date,
                                                                  'dd/MM/yyyy',
                                                              )
                                                            : 'Pilih Tanggal'}
                                                        <ChevronDownIcon />
                                                    </Button>
                                                </PopoverTrigger>
                                                <PopoverContent
                                                    className="w-auto overflow-hidden p-0"
                                                    align="start"
                                                >
                                                    <Calendar
                                                        mode="single"
                                                        selected={
                                                            paymentTerm.due_date ??
                                                            undefined
                                                        }
                                                        onSelect={(value) => {
                                                            handlePaymentTermChange(
                                                                paymentTerm.app_id,
                                                                'due_date',
                                                                value ??
                                                                    undefined,
                                                            );
                                                            setOpenById(
                                                                paymentTerm.app_id,
                                                                false,
                                                            );
                                                        }}
                                                        captionLayout="dropdown"
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeDocument(
                                                    paymentTerm.app_id,
                                                )
                                            }
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <Button type="button" onClick={addTermPayment}>
                                Tambah Termin
                            </Button>
                        </section>

                        <Button type="submit">Submit</Button>
                    </form>
                </div>
            </DesktopLayout> */}
        </div>
    );
}
