export default function FormSection({ name }: { name: string }) {
    return (
        <div className="w-full px-[15px]">
            <div className="rounded-[45px] bg-blue-pale px-5 py-2 font-inter text-[18px] font-medium shadow-section">
                <p>{name}</p>
            </div>
        </div>
    );
}
