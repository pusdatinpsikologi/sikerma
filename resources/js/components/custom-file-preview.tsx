export default function CustomFilePreview({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex gap-3 rounded-xl bg-blue-light p-2.5 font-inter">
            <img
                src="/doc.svg"
                alt="Doc Icon"
                className="my-auto h-[19px] w-[19px]"
            />
            {children}
        </div>
    );
}
