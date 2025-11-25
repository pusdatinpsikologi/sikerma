import { cn } from '@/lib/utils';
import { useRef } from 'react';
import CustomFilePreview from './custom-file-preview';

export default function CustomUploader({
    text,
    info,
    accept,
    onChange,
    data,
    classNames,
    name,
    children,
}: {
    text: string;
    info: string;
    accept: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    data?: File | undefined;
    classNames?: string;
    name?: string;
    children?: React.ReactNode;
}) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    return (
        <div className="w-full">
            {data === undefined || data === null ? (
                <div className="space-y-2 font-inter">
                    <button
                        type="button"
                        onClick={() => fileInputRef?.current?.click()}
                        className={cn(
                            'flex w-full items-center justify-center gap-4 rounded-[20px] border border-dashed border-gray-lite px-4 py-5',
                            classNames,
                        )}
                    >
                        <img src="/upload.svg" alt="Upload Icon" />
                        <p className="text-sm text-gray-lite">{text}</p>
                        <input
                            type="file"
                            hidden
                            ref={fileInputRef}
                            accept={accept}
                            onChange={onChange}
                            name={name}
                        />
                    </button>
                    <p className="text-center text-[10px] text-gray-lite italic">
                        {info}
                    </p>
                </div>
            ) : (
                <CustomFilePreview>
                    <div>
                        <p className="text-sm text-soft-gray">{text}</p>
                        <p className="text-meteorite">{data?.name}</p>
                    </div>
                </CustomFilePreview>
            )}
            {children}
        </div>
    );
}
