import { useRef } from 'react';

export default function CustomUploader({
    text,
    info,
    accept,
    onChange,
    data,
}: {
    text: string;
    info: string;
    accept: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    data?: File | undefined;
}) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    return (
        <div>
            {data === undefined ? (
                <div className="space-y-2 font-inter">
                    <button
                        type="button"
                        onClick={() => fileInputRef?.current?.click()}
                        className="flex w-full items-center justify-center gap-4 rounded-[20px] border border-dashed border-gray-lite px-4 py-5"
                    >
                        <img src="/upload.svg" alt="Upload Icon" />
                        <p className="text-sm text-gray-lite">{text}</p>
                        <input
                            type="file"
                            hidden
                            ref={fileInputRef}
                            accept={accept}
                            onChange={onChange}
                        />
                    </button>
                    <p className="text-center text-[10px] text-gray-lite italic">
                        {info}
                    </p>
                </div>
            ) : (
                <div className="flex gap-2 rounded-xl bg-blue-light p-2.5 font-inter">
                    <img
                        src="/doc.svg"
                        alt="Doc Icon"
                        className="my-auto h-[19px] w-[19px]"
                    />
                    <div>
                        <p className="text-sm text-soft-gray">{text}</p>
                        <p className="text-meteorite">{data.name}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
