export default function CustomUploader({
    text,
    info,
}: {
    text: string;
    info: string;
}) {
    return (
        <div className="font-inter">
            <div className="flex items-center justify-center gap-4 rounded-[20px] border border-dashed border-gray-lite px-4 py-5">
                <img src="/upload.svg" alt="Upload Icon" />
                <p className="text-sm text-gray-lite">{text}</p>
            </div>
            <p className="text-[10px] text-gray-lite italic">{info}</p>
        </div>
    );
}
