import { Input } from './ui/input';

export default function Search({ placeholder }: { placeholder: string }) {
    return (
        <div className="flex gap-4">
            <div className="relative w-[350px] max-w-[350px]">
                <img
                    src="/search.svg"
                    alt="Search Icon"
                    className="absolute top-3 left-4 w-4"
                />
                <Input
                    className="w-full rounded-[30px] border-none bg-white py-[13px] pl-10 shadow-search-input placeholder:text-sm placeholder:text-slight-slate placeholder:opacity-50 focus-visible:ring-blue-ui"
                    placeholder="Cari Kerja Sama"
                />
            </div>
        </div>
    );
}
