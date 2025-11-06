import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type {
    ActivityForm,
    DocumentInterface,
    SharedInterface,
    WorkList,
} from '@/types';
import { Form, router, useForm, usePage } from '@inertiajs/react';
import CurrencyInput from 'react-currency-input-field';
import { v4 as uuidv4 } from 'uuid';

export default function ActivityDetail() {
    const { activity } = usePage<SharedInterface>().props;
    // console.log(activity);

    const { data, setData, errors, post } = useForm<ActivityForm>({
        app_id: activity.app_id,
        documents: [
            {
                app_id: uuidv4(),
                file: undefined,
            },
        ],
        work_lists: [],
    });

    function handleDocumentChange<
        K extends keyof Omit<DocumentInterface, 'id'>,
    >(id: string, field: K, value: DocumentInterface[K]) {
        const updated = data.documents.map((doc) =>
            doc.app_id === id ? { ...doc, [field]: value } : doc,
        );
        setData('documents', updated);
    }

    const addDocument = () => {
        const newDocument: DocumentInterface = {
            app_id: uuidv4(),
            file: undefined,
        };
        setData('documents', [...data.documents, newDocument]);
    };

    const removeDocument = (id: string) => {
        setData(
            'documents',
            data.documents.filter((d) => d.app_id !== id),
        );
    };

    function handleWorkItemhange<K extends keyof Omit<WorkList, 'id'>>(
        id: string,
        field: K,
        value: WorkList[K],
    ) {
        const updated = data.work_lists.map((doc) =>
            doc.app_id === id ? { ...doc, [field]: value } : doc,
        );
        setData('work_lists', updated);
    }

    const addWorkItem = () => {
        const newWorkItem: WorkList = {
            app_id: uuidv4(),
            name: '',
            status: 'Belum Selesai',
            updated_at: new Date(),
            attachment: undefined,
        };
        setData('work_lists', [...data.work_lists, newWorkItem]);
    };

    const removeWorkItem = (id: string) => {
        setData(
            'work_lists',
            data.work_lists.filter((d) => d.app_id !== id),
        );
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/activity/{id}', {
            preserveScroll: true,
            onSuccess: () => {
                router.reload({ only: ['activity'] });
            },
        });
    }

    function finishActivity() {
        router.post(
            '/activity/{id}/finish',
            {
                app_id: activity.app_id,
            },
            {
                preserveScroll: true,
            },
        );
    }

    return (
        <div className="flex flex-col items-center justify-center space-y-6">
            <h1 className="text-3xl font-bold">Activity Detail</h1>

            <form onSubmit={submit} className="space-y-6">
                <section>
                    <Button
                        type="button"
                        onClick={addDocument}
                        className="float-right"
                    >
                        Tambah
                    </Button>
                    <div className="w-full space-y-8">
                        {data.documents.map((document, index) => (
                            <div key={document.app_id} className="flex gap-2">
                                <div className="flex flex-col">
                                    <p>Dokumen {index + 1}</p>
                                    <div className="flex gap-4">
                                        <div>
                                            <Input
                                                type="file"
                                                id="document"
                                                onChange={(e) => {
                                                    handleDocumentChange(
                                                        document.app_id,
                                                        'file',
                                                        e.target?.files?.[0],
                                                    );
                                                }}
                                                accept="image/jpeg,image/png,application/pdf"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        removeDocument(document.app_id)
                                    }
                                    className="my-auto"
                                >
                                    Hapus
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <Button
                        type="button"
                        onClick={addWorkItem}
                        className="float-right"
                    >
                        Tambah
                    </Button>
                    {data.work_lists.map((workItem, index) => (
                        <div key={workItem.app_id} className="flex gap-2">
                            <div className="flex flex-col">
                                <p>Work Item {index + 1}</p>
                                <div>
                                    <Input
                                        type="text"
                                        id="document"
                                        onChange={(e) =>
                                            handleWorkItemhange(
                                                workItem.app_id,
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => removeWorkItem(workItem.app_id)}
                                className="my-auto"
                            >
                                Hapus
                            </button>
                        </div>
                    ))}
                </section>

                <div className="flex items-center justify-center">
                    <Button type="submit" className="w-full">
                        Simpan
                    </Button>
                </div>
            </form>

            {activity.paymentTerms?.map((paymentTerm) => (
                <div key={paymentTerm.app_id} className="flex gap-6">
                    <p>{paymentTerm.name}</p>
                    <p>{paymentTerm.amount}</p>
                    <p>
                        {new Date(
                            `${paymentTerm.due_date}Z`,
                        ).toLocaleDateString()}
                    </p>
                    <p>{paymentTerm.status}</p>
                    <p>{paymentTerm.proof_of_payment}</p>
                </div>
            ))}

            <Form
                action="/activity/{id}/pay"
                method="post"
                transform={(data) => ({
                    ...data,
                    paid_amount:
                        typeof data?.paid_amount === 'string'
                            ? data.paid_amount.replace(/\D/g, '')
                            : data.paid_amount,
                })}
            >
                <input type="hidden" name="app_id" value={'owygprl2w6o9jr7'} />
                <div>
                    <Label htmlFor="paid-amount">Nominal</Label>
                    <CurrencyInput
                        id="paid-amount"
                        prefix="Rp"
                        decimalsLimit={2}
                        className="flex h-9 w-full min-w-0 rounded-md rounded-r-none border border-r-0 border-input bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
                        intlConfig={{
                            locale: 'id-ID',
                            currency: 'IDR',
                        }}
                        name="paid_amount"
                    />
                </div>
                <div>
                    <Label htmlFor="proof-of-payment">Proof of Payment</Label>
                    <Input
                        type="file"
                        id="proof-of-payment"
                        onChange={(e) => {
                            const file = e.target?.files?.[0];
                            const maximumSize = 5242880; // 5MB
                            if (file && file.size > maximumSize) {
                                e.target.value = '';
                                return;
                            }
                        }}
                        accept="image/jpeg,image/png"
                        name="document"
                    />
                </div>

                <Button>Simpan Pembayaran</Button>
            </Form>

            <Button type="button" onClick={finishActivity}>
                Selesaikan Kegiatan
            </Button>
        </div>
    );
}
