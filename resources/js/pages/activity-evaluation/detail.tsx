import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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

    // console.log(activity_evaluation);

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
        evaluator_approver: [
            {
                app_id: uuidv4(),
                name: '',
                occupation: '',
                nup: '',
            },
        ],
        evaluator_reviewer: [
            {
                app_id: uuidv4(),
                name: '',
                occupation: '',
                nup: '',
            },
        ],
        commpletion_accuracy: 0,
        payment_accuracy: 0,
        coordination_communication: 0,
        deliverable_quality: 0,
        notes: '',
        suggestion: '',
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
            return 'Sangat Baik';
        }
        if (value === 4) {
            return 'Baik';
        }
        if (value === 3) {
            return 'Cukup';
        }
        if (value === 2) {
            return 'Kurang Baik';
        }
        if (value === 1) {
            return 'Sangat Kurang';
        }
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log(data);
        post('/activity-evaluation/{id}', {
            preserveScroll: true,
            onSuccess: () => {},
            only: ['activity'],
        });
    }

    return (
        <div className="flex flex-col items-center justify-center space-y-10 py-20">
            <h1 className="text-3xl font-bold">Activity Evaluation Detail</h1>

            <div className="text-left">
                <h1 className="text-2xl font-bold">
                    {activity_evaluation.name}
                </h1>
                <p>{activity_evaluation.code}</p>
                <p>Mitra: {activity_evaluation.partner_name}</p>
                <p>Area Kerja Sama: {activity_evaluation.cooperative_area}</p>
                <p>Aktivitas: {activity_evaluation.cooperative_activity}</p>
                <p>Nilai Kerja Sama: {cooperative_value}</p>
                <p>Tanggal Mulai: {start_date}</p>
                <p>Tanggal Selesai: {end_date}</p>
            </div>

            <form onSubmit={submit} className="w-1/2 space-y-6">
                <div>
                    <Label htmlFor="implementation-result">
                        Hasil Penilaian
                    </Label>
                    <Textarea
                        id="implementation-result"
                        onChange={(e) =>
                            setData('implementation_result', e.target.value)
                        }
                    />
                </div>
                <div className="space-y-4">
                    <p className="font-bold">Menyetujui</p>
                    {data.evaluator_approver.map((evaluator, index) => (
                        <div key={evaluator.app_id} className="flex gap-4">
                            <div className="w-full space-y-4">
                                <div className="flex flex-col">
                                    <Label htmlFor="approver-name">Nama</Label>
                                    <div>
                                        <Input
                                            type="text"
                                            id="approver-name"
                                            onChange={(e) =>
                                                handleApproverChange(
                                                    evaluator.app_id,
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <Label htmlFor="approver-occupation">
                                        Jabatan
                                    </Label>
                                    <div>
                                        <Input
                                            type="text"
                                            id="approver-occupation"
                                            onChange={(e) =>
                                                handleApproverChange(
                                                    evaluator.app_id,
                                                    'occupation',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <Label htmlFor="approver-NUP">NUP</Label>
                                    <div>
                                        <Input
                                            type="text"
                                            id="approver-NUP"
                                            onChange={(e) =>
                                                handleApproverChange(
                                                    evaluator.app_id,
                                                    'nup',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            {index === 0 ? (
                                <button
                                    type="button"
                                    onClick={addApprover}
                                    className="float-right"
                                >
                                    Tambah
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() =>
                                        removeApprover(evaluator.app_id)
                                    }
                                    className="my-auto"
                                >
                                    Hapus
                                </button>
                            )}
                        </div>
                    ))}
                </div>
                <div className="space-y-4">
                    <p className="font-bold">Mengetahui</p>
                    {data.evaluator_reviewer.map((reviewer, index) => (
                        <div key={reviewer.app_id} className="flex gap-4">
                            <div className="w-full space-y-4">
                                <div className="flex flex-col">
                                    <Label htmlFor="reviewer-name">Nama</Label>
                                    <div>
                                        <Input
                                            type="text"
                                            id="reviewer-name"
                                            onChange={(e) =>
                                                handleReviewerChange(
                                                    reviewer.app_id,
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <Label htmlFor="reviewer-occupation">
                                        Jabatan
                                    </Label>
                                    <div>
                                        <Input
                                            type="text"
                                            id="reviewer-occupation"
                                            onChange={(e) =>
                                                handleReviewerChange(
                                                    reviewer.app_id,
                                                    'occupation',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <Label htmlFor="reviewer-NUP">NUP</Label>
                                    <div>
                                        <Input
                                            type="text"
                                            id="reviewer-NUP"
                                            onChange={(e) =>
                                                handleReviewerChange(
                                                    reviewer.app_id,
                                                    'nup',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            {index === 0 ? (
                                <button
                                    type="button"
                                    onClick={addAReviewer}
                                    className="float-right"
                                >
                                    Tambah
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() =>
                                        removeReviewer(reviewer.app_id)
                                    }
                                    className="my-auto"
                                >
                                    Hapus
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex gap-10">
                    <Label htmlFor="commpletion-accuracy" className="my-auto">
                        Ketepatan Penyelesaan
                    </Label>
                    <div id="commpletion-accuracy">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() =>
                                    setData('commpletion_accuracy', value)
                                }
                                className="focus:outline-none"
                                onMouseEnter={() => {
                                    setData('commpletion_accuracy', value);
                                    const category = setCategory(value);
                                    setCompletionAccuracyCategory(
                                        category as string,
                                    );
                                }}
                                onMouseLeave={() => {
                                    setCompletionAccuracyCategory('');
                                }}
                            >
                                <Star
                                    size={32}
                                    className={
                                        value <= data.commpletion_accuracy
                                            ? 'fill-yellow-400 text-yellow-400'
                                            : 'fill-gray-300 text-gray-300'
                                    }
                                />
                            </button>
                        ))}
                    </div>
                    <p className="my-auto">{completion_accuracy_category}</p>
                </div>
                <div className="flex gap-10">
                    <Label htmlFor="payment-accuracy" className="my-auto">
                        Ketepatan Pembayaran
                    </Label>
                    <div id="payment-accuracy">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() =>
                                    setData('payment_accuracy', value)
                                }
                                className="focus:outline-none"
                                onMouseEnter={() => {
                                    setData('payment_accuracy', value);
                                }}
                                onMouseLeave={() => {}}
                            >
                                <Star
                                    size={32}
                                    className={
                                        value <= data.payment_accuracy
                                            ? 'fill-yellow-400 text-yellow-400'
                                            : 'fill-gray-300 text-gray-300'
                                    }
                                />
                            </button>
                        ))}
                    </div>
                    {/* <p className="my-auto">{completion_accuracy_category}</p> */}
                </div>
                <div className="flex gap-5">
                    <Label
                        htmlFor="coordination-communication"
                        className="my-auto"
                    >
                        Komunikas dan Koordinasi
                    </Label>
                    <div id="coordination-communication">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() =>
                                    setData('coordination_communication', value)
                                }
                                className="focus:outline-none"
                                onMouseEnter={() => {
                                    setData(
                                        'coordination_communication',
                                        value,
                                    );
                                    const category = setCategory(value);
                                }}
                                onMouseLeave={() => {}}
                            >
                                <Star
                                    size={32}
                                    className={
                                        value <= data.coordination_communication
                                            ? 'fill-yellow-400 text-yellow-400'
                                            : 'fill-gray-300 text-gray-300'
                                    }
                                />
                            </button>
                        ))}
                    </div>
                    {/* <p className="my-auto">{completion_accuracy_category}</p> */}
                </div>
                <div className="flex gap-16">
                    <Label htmlFor="deliverable-quality" className="my-auto">
                        Kualitas Deliverable
                    </Label>
                    <div id="deliverable-quality">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() =>
                                    setData('deliverable_quality', value)
                                }
                                className="focus:outline-none"
                                onMouseEnter={() => {
                                    setData('deliverable_quality', value);
                                    const category = setCategory(value);
                                }}
                                onMouseLeave={() => {}}
                            >
                                <Star
                                    size={32}
                                    className={
                                        value <= data.deliverable_quality
                                            ? 'fill-yellow-400 text-yellow-400'
                                            : 'fill-gray-300 text-gray-300'
                                    }
                                />
                            </button>
                        ))}
                    </div>
                    {/* <p className="my-auto">{completion_accuracy_category}</p> */}
                </div>

                <div>
                    <Label htmlFor="notes">Catatan</Label>

                    <Textarea
                        id="notes"
                        onChange={(e) => setData('notes', e.target.value)}
                    />
                </div>
                <div>
                    <Label htmlFor="suggestion">Saran</Label>
                    <Textarea
                        id="suggestion"
                        onChange={(e) => setData('suggestion', e.target.value)}
                    />
                </div>

                <Button type="submit" className="w-full">
                    Submit
                </Button>
            </form>
        </div>
    );
}
