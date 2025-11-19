import { cn } from '@/lib/utils';
import CustomTab from './custom-tab';

export default function CustomTabGroup({
    tabs,
    defaultValue,
    onValueChange,
    className,
}: {
    tabs: {
        id: string;
        value: string;
        name: string;
    }[];
    defaultValue: string;
    onValueChange: ((value: string) => void) | undefined;
    className?: string;
}) {
    return (
        <div className="flex items-center justify-center">
            <div
                className={cn(
                    'fixed bottom-[80px] w-full bg-linear-[360deg,#ffffff_-8.18%,rgba(255,255,255,0.97482)_72.95%,rgba(255,255,255,0)_100%] px-10 pb-6',
                    className,
                )}
            >
                <CustomTab
                    tabs={tabs}
                    defaultValue={defaultValue}
                    onValueChange={onValueChange}
                />
            </div>
        </div>
    );
}
