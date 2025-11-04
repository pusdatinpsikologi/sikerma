import { Button } from '@/components/ui/button';
import type { SharedInterface } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function CooperativeContractDetailInReview() {
    const { cooperative_contract_review } = usePage<SharedInterface>().props;
    const document = cooperative_contract_review.documents[0];
    const documents = cooperative_contract_review.documents;
    const [documentPreview, setDocumentPreview] = useState<string>(
        document.url,
    );

    const setToFinalDocument = () => {
        router.post(
            '/cooperative-contract/{id}/review',
            {
                cooperative_contract_id: cooperative_contract_review.app_id,
                document_id: document.app_id,
                notes: 'OK',
            },
            { preserveScroll: false },
        );
    };

    return (
        <div className="flex flex-col px-52">
            <h1 className="text-3xl font-bold">Cooperative Contract Detail</h1>
            <div className="grid grid-cols-[1fr_250px] gap-4">
                <div className="space-y-2">
                    <p className="text-xl font-bold">{document.version_name}</p>
                    <p>{document.created_at}</p>

                    <Button
                        type="button"
                        className="float-right"
                        onClick={setToFinalDocument}
                    >
                        Jadikan versi Final
                    </Button>
                    <iframe
                        title="cooperative-contract-detail-in-review"
                        className="h-screen w-full rounded-xl border-0 shadow-md"
                        src={documentPreview}
                        allowFullScreen
                    />
                </div>

                <div className="my-auto flex flex-col gap-4">
                    {documents.map((document) => (
                        <button
                            key={document.app_id}
                            className="text-2xl"
                            type="button"
                            onClick={() => {
                                setDocumentPreview(document.url);
                                console.log(document.version_name);
                            }}
                        >
                            <p>{document.version_name}</p>
                            <p>{document.created_at}</p>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
