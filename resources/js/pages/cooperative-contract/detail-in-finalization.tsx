import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomCurrencyInput from '@/components/custom-currency-input';
import CustomDatepicker from '@/components/custom-datepicker';
import CustomFilePreview from '@/components/custom-file-preview';
import CustomHeader from '@/components/custom-header';
import CustomLabelInput from '@/components/custom-label-input';
import CustomSelectbox from '@/components/custom-selectbox';
import FormSection from '@/components/form-section';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { FinalizedContract, PaymentTerms, SharedInterface } from '@/types';
import { Link, useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function CooperativeContractDetailInFinalization() {
    const { cooperative_contract_final } = usePage<SharedInterface>().props;
    const [openStartContract, setOpenStartContract] = useState(false);
    const [openEndContract, setOpenEndContract] = useState(false);
    const [openConfirmation, setOpenConfirmation] = useState(false);
    console.log(cooperative_contract_final);

    const startDateWithTimezone = new Date(
        `${cooperative_contract_final.start_contract}Z`,
    );
    const endDateWithTimezone = new Date(
        `${cooperative_contract_final.end_contract}Z`,
    );

    const mappedPaymentTerms = cooperative_contract_final.payment_terms.map(
        (paymentTerm) => {
            return {
                ...paymentTerm,
                due_date: new Date(`${paymentTerm.due_date}Z`),
            };
        },
    );

    const { data, setData, errors, post } = useForm<FinalizedContract>({
        app_id: cooperative_contract_final.app_id,
        code: cooperative_contract_final.code,
        initiator_name: cooperative_contract_final.initiator_name,
        initiator_email: cooperative_contract_final.initiator_email,
        implementer: cooperative_contract_final.implementer,
        pic_implementer: cooperative_contract_final.pic_implementer,
        cooperation_name: cooperative_contract_final.cooperation_name,
        partner_name: cooperative_contract_final.partner_name,
        final_document_version:
            cooperative_contract_final.final_document_version,
        reference_number: cooperative_contract_final.reference_number,
        cooperation_period_in_numeric:
            cooperative_contract_final.cooperation_period_in_numeric,
        cooperation_period_in_text:
            cooperative_contract_final.cooperation_period_in_text,
        start_contract: startDateWithTimezone,
        end_contract: endDateWithTimezone,
        undersigned_parties_from_university:
            cooperative_contract_final.undersigned_parties_from_university,
        university_position: cooperative_contract_final.university_position,
        undersigned_parties_from_partner:
            cooperative_contract_final.undersigned_parties_from_partner,
        partner_position: cooperative_contract_final.partner_position,
        partners: cooperative_contract_final.partners,
        fund_type: cooperative_contract_final.fund_type,
        cooperation_value: cooperative_contract_final.cooperation_value,
        payment_terms: mappedPaymentTerms,
        latest_status: cooperative_contract_final.latest_status,
    });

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
        post('/cooperative-contract/{id}/finalize', {
            preserveScroll: true,
        });
    }

    return (
        <div>
            <MobileLayout>
                <div className="relative lg:hidden">
                    <div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-3 font-inter">
                        <CustomHeader
                            name="Kontrak Kerja Sama"
                            path="/cooperative-contract?tab=contract"
                        />

                        <div className="space-y-4 px-5">
                            <CustomCard className="space-y-4 bg-green-pale shadow-green-card">
                                <div className="flex flex-wrap justify-between">
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            No. Kontrak
                                        </p>
                                        <p className="text-sm">
                                            {cooperative_contract_final.code}
                                        </p>
                                    </div>
                                    <div className="my-auto">
                                        <Link
                                            href={`/cooperative-contract/${cooperative_contract_final.app_id}`}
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
                                            cooperative_contract_final.cooperation_name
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
                                                cooperative_contract_final.initiator_name
                                            }
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Email
                                        </p>
                                        <p className="text-sm">
                                            {
                                                cooperative_contract_final.initiator_email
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
                                            cooperative_contract_final.initiator_email
                                        }
                                    </p>
                                </div>
                            </CustomCard>

                            <CustomCard className="space-y-4">
                                <div className="flex justify-between">
                                    <div className="my-auto">
                                        <p className="font-medium text-meteorite">
                                            Dokumen (
                                            {
                                                data.final_document_version
                                                    .version_name
                                            }
                                            )
                                        </p>
                                    </div>
                                    <div className="space-y-1 text-sm">
                                        <p className="text-soft-gray">Dibuat</p>
                                        <p className="font-medium text-meteorite">
                                            {
                                                data.final_document_version
                                                    .created_at
                                            }
                                        </p>
                                    </div>
                                </div>
                                <CustomFilePreview>
                                    <div className="w-[70%] text-sm">
                                        <p className="text-soft-gray">
                                            Dokumen Kontrak Kerja Sama
                                        </p>
                                        <p className="font-medium text-meteorite">
                                            {
                                                data?.final_document_version
                                                    ?.file_name
                                            }
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <p className="my-auto text-sm font-medium text-blue-process">
                                            Ubah
                                        </p>
                                        <img
                                            src="/chevron-right-blue.svg"
                                            alt="Chevron Right"
                                            className="my-auto h-2.5 w-2.5"
                                        />
                                    </div>
                                </CustomFilePreview>
                                <div className="text-sm">
                                    <p className="text-soft-gray">Catatan</p>
                                    <p className="font-medium text-meteorite">
                                        {data.final_document_version.notes}
                                    </p>
                                </div>
                            </CustomCard>

                            <form
                                onSubmit={submit}
                                className="space-y-10"
                                id="contract-form"
                            >
                                <div className="space-y-8">
                                    {/* CONTRACT PERIOD INFORMATION ========================================================================== */}
                                    <div className="space-y-6">
                                        <FormSection
                                            name="Kontrak"
                                            className="px-0"
                                        />
                                        <div className="space-y-6 px-4">
                                            <CustomLabelInput
                                                labelID="contract-name"
                                                inputID="contract-name"
                                                labelName="Judul Kontrak Kerja sama"
                                                defaultValue={
                                                    data.cooperation_name
                                                }
                                                onChangeInput={(e) =>
                                                    setData(
                                                        'cooperation_name',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                            <CustomLabelInput
                                                labelID="reference-number"
                                                inputID="reference-number"
                                                labelName="Nomor MOU/PKS"
                                                onChangeInput={(e) =>
                                                    setData(
                                                        'reference_number',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <FormSection
                                            name="Periode Kerja Sama"
                                            className="px-0"
                                        />
                                        <div className="flex gap-4 px-4">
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
                                                    data.cooperation_period_in_numeric
                                                }
                                                className="w-full"
                                            />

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
                                                    data.cooperation_period_in_text
                                                }
                                            />
                                        </div>
                                        <div className="px-4">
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
                                                    setData(
                                                        'start_contract',
                                                        date,
                                                    );
                                                    setOpenStartContract(false);
                                                }}
                                            />
                                        </div>
                                        <div className="px-4">
                                            <CustomDatepicker
                                                labelID="end-contract"
                                                labelName="Selesai Kontrak"
                                                open={openEndContract}
                                                setOpen={setOpenEndContract}
                                                dateID="end-contract"
                                                useDefaultIcon={false}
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
                                                    setData(
                                                        'end_contract',
                                                        date,
                                                    );
                                                    setOpenEndContract(false);
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* PIC INFORMATION ========================================================================== */}
                                    <div className="space-y-6">
                                        <FormSection
                                            name="Penanggung Jawab"
                                            className="px-0"
                                        />
                                        <div className="space-y-6 px-4">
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
                                                        data.undersigned_parties_from_university
                                                    }
                                                />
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
                                                        data.university_position
                                                    }
                                                    className="w-full"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-6 px-4">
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
                                                        data.undersigned_parties_from_partner
                                                    }
                                                />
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
                                                        data.partner_position
                                                    }
                                                    className="w-full"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-6 px-4">
                                            <p className="font-quicksand font-bold text-blue-process">
                                                Pelaksana
                                            </p>
                                            <CustomLabelInput
                                                labelID="partner-name"
                                                labelName="Pihak Pelaksana"
                                                inputID="partner-name"
                                                onChangeInput={(e) =>
                                                    setData(
                                                        'undersigned_parties_from_partner',
                                                        e.target.value,
                                                    )
                                                }
                                                defaultValue={data.implementer}
                                                disabled
                                            />
                                            <CustomLabelInput
                                                labelID="partner-occupation"
                                                labelName="PIC Pelaksana"
                                                inputID="partner-occupation"
                                                onChangeInput={(e) =>
                                                    setData(
                                                        'partner_position',
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full"
                                                defaultValue={
                                                    data.pic_implementer
                                                }
                                            />
                                        </div>
                                    </div>

                                    {/* FUND INFORMATION ========================================================================== */}
                                    <div className="space-y-4">
                                        <FormSection
                                            name="Pendanaan"
                                            className="px-0"
                                        />
                                        <div className="space-y-6 px-4">
                                            <div className="flex w-full gap-8">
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
                                                    defaultValue={
                                                        data.fund_type
                                                    }
                                                    onValueChange={(e) => {
                                                        setData('fund_type', e);

                                                        if (
                                                            e === 'Non Nominal'
                                                        ) {
                                                            setData(
                                                                'cooperation_value',
                                                                '',
                                                            );
                                                        }
                                                    }}
                                                />
                                            </div>
                                            {data.fund_type === 'Nominal' && (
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
                                                />
                                            )}
                                        </div>
                                    </div>

                                    {/* PAYMENT TERM INFORMATION ========================================================================== */}
                                    <div className="space-y-4">
                                        <FormSection
                                            name="Term Pembayaran"
                                            className="px-0"
                                        />
                                        <div className="space-y-4">
                                            {data.payment_terms.map(
                                                (paymentTerm, index) => (
                                                    <CustomCard
                                                        key={paymentTerm.app_id}
                                                        className="space-y-4 bg-blue-pale"
                                                    >
                                                        <div className="flex justify-between rounded-[80px] bg-purple-lite px-5 py-2.5">
                                                            <p className="font-quicksand text-sm font-bold">
                                                                Termin{' '}
                                                                {index + 1}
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
                                                                defaultValue={
                                                                    paymentTerm.amount
                                                                }
                                                            />

                                                            <CustomDatepicker
                                                                labelID={`due-date ${index + 1}`}
                                                                labelName="Jatuh Tempo"
                                                                open={
                                                                    !!openStates[
                                                                        paymentTerm
                                                                            .app_id
                                                                    ]
                                                                }
                                                                setOpen={(
                                                                    isOpen,
                                                                ) =>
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
                                                            />
                                                        </div>
                                                    </CustomCard>
                                                ),
                                            )}

                                            <div className="px-5">
                                                 
                                                <CustomButton
                                                    variant="outline_ui"
                                                    text="+ Tambah Termin"
                                                    type="button"
                                                    onClick={addTermPayment}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="px-4 text-center">
                                    <p className="font-inter text-sm text-meteorite">
                                        Pastikan data yang Anda masukan sudah
                                        sesuai sebelum menyimpan kontrak Kerja
                                        sama.
                                    </p>
                                    <div className="pt-4">
                                        <CustomButton
                                            text="Finalisasi"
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
                                        <div className="flex flex-col items-center justify-center space-y-4">
                                            <img
                                                src="/circle-check.svg"
                                                alt="Circle Check Icon"
                                            />
                                            <p className="text-center font-medium text-meteorite">
                                                Aktifkan Kontrak Kerja Sama ini
                                                ?
                                            </p>
                                            <p className="text-center text-sm text-meteorite">
                                                Pastikan seluruh data sudah
                                                sesuai dan dokumen kontrak final
                                                telah selesai ditandatangani
                                                oleh kedua pihak
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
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
                </div>
            </MobileLayout>

            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        In Finalization
                    </p>
                </div>
            </DesktopLayout>
            {/* <form className="w-1/3 space-y-8" onSubmit={submit}>
                <section className="space-y-4">
                    <div>
                        <Label htmlFor="cooperation-name">
                            Judul Kontrak Kerja Sama
                        </Label>
                        <Input
                            type="text"
                            id="cooperation-name"
                            onChange={(e) =>
                                setData('cooperation_name', e.target.value)
                            }
                            defaultValue={data.cooperation_name}
                        />
                    </div>

                    <div>
                        <Label htmlFor="reference-number">Nomor MoU/PKS</Label>
                        <Input
                            type="text"
                            id="reference-number"
                            onChange={(e) =>
                                setData('reference_number', e.target.value)
                            }
                            defaultValue={data.reference_number}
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
                                        'cooperation_period_in_numeric',
                                        e.target.value,
                                    )
                                }
                                defaultValue={
                                    data.cooperation_period_in_numeric
                                }
                            />
                        </div>
                        <div className="w-full pt-6">
                            <Label htmlFor="cooperation-period-text" hidden>
                                Periode Kerja Sama
                            </Label>
                            <Select
                                onValueChange={(e) => {
                                    setData('cooperation_period_in_text', e);
                                }}
                                defaultValue={data.cooperation_period_in_text}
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
                            <Label htmlFor="start-contract" className="pt-1">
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
                                        {data.start_contract
                                            ? typeof data.start_contract ===
                                              'string'
                                                ? data.start_contract
                                                : (
                                                      data.start_contract as Date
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
                                        captionLayout="dropdown"
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="flex w-full flex-col gap-1">
                            <Label htmlFor="end-contract" className="pt-1">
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
                                        {data.end_contract
                                            ? typeof data.end_contract ===
                                              'string'
                                                ? data.end_contract
                                                : (
                                                      data.end_contract as Date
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
                                        'undersigned_parties_from_university',
                                        e.target.value,
                                    )
                                }
                                defaultValue={
                                    data.undersigned_parties_from_university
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
                                        'university_position',
                                        e.target.value,
                                    )
                                }
                                defaultValue={data.university_position}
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
                                        'undersigned_parties_from_partner',
                                        e.target.value,
                                    )
                                }
                                defaultValue={data.partner_position}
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
                                    setData('partner_position', e.target.value)
                                }
                                defaultValue={data.partner_position}
                            />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="implementator">Pelaksana</Label>
                        <Input
                            type="text"
                            id="implementator"
                            onChange={(e) =>
                                setData('partner_name', e.target.value)
                            }
                            defaultValue={data.partner_name}
                        />
                    </div>
                    <div>
                        <Label htmlFor="implementator-pic">PIC Pelaksana</Label>
                        <Input
                            type="text"
                            id="implementator-pic"
                            // onChange={(e) =>
                            //     setData('partners', e.target.value)
                            // }
                            defaultValue={data.partner_name}
                        />
                    </div>
                </section>

                <section className="space-y-4">
                    <p className="font-bold">Termin Pembayaran</p>
                    <div className="flex gap-4">
                        <div className="w-full">
                            <Label htmlFor="funding-type">
                                Jenis Pendanaan
                            </Label>
                            <Select
                                onValueChange={(e) => {
                                    setData('fund_type', e);
                                }}
                                defaultValue={data.fund_type}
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
                        {data.fund_type === 'Nominal' && (
                            <div className="w-full">
                                <Label htmlFor="cooperation-value">
                                    Nilai Kerja Sama
                                </Label>
                                <CurrencyInput
                                    id="amount"
                                    prefix="Rp"
                                    decimalsLimit={2}
                                    defaultValue={data.cooperation_value}
                                    className="flex h-9 w-full min-w-0 rounded-md rounded-r-none border border-r-0 border-input bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
                                    intlConfig={{
                                        locale: 'id-ID',
                                        currency: 'IDR',
                                    }}
                                    onValueChange={(e) => {
                                        setData(
                                            'cooperation_value',
                                            e as string,
                                        );
                                    }}
                                />
                            </div>
                        )}
                    </div>

                    {data.payment_terms.map((paymentTerm, index) => (
                        <div key={paymentTerm.app_id}>
                            <p>Pembayaran {index + 1}</p>
                            <div className="flex gap-4">
                                <div>
                                    <Label htmlFor="amount">Jumlah</Label>
                                    <CurrencyInput
                                        id="amount"
                                        prefix="Rp"
                                        decimalsLimit={2}
                                        defaultValue={paymentTerm.amount}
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
                                    <Label htmlFor="due-date" className="pt-1">
                                        Tanggal
                                    </Label>
                                    <Popover
                                        open={!!openStates[paymentTerm.app_id]}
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
                                                        value ?? undefined,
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
                                        removeDocument(paymentTerm.app_id)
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
            </form> */}
        </div>
    );
}
