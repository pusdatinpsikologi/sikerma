import { router } from '@inertiajs/react';

export default function CustomHeader({
    name,
    path,
}: {
    name: string;
    path: string;
}) {
    return (
        <div className="flex flex-col items-center justify-center gap-4">
            <button
                type="button"
                className="absolute left-2"
                onClick={() => router.visit(`${path}`)}
            >
                <img
                    src="/chevron-left.svg"
                    alt="Chevron Left"
                    className="h-3.5 w-3.5"
                />
            </button>
            <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                {name}
            </p>
        </div>
    );
}
