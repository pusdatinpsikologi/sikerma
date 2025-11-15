import { cn } from '@/lib/utils';
import type { TabInterface } from '@/types';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

export default function CustomTab({
    tabs,
    defaultValue,
    onValueChange,
    className,
}: {
    tabs: TabInterface[];
    defaultValue: string;
    onValueChange: ((value: string) => void) | undefined;
    className?: string;
}) {
    return (
        <Tabs
            defaultValue={defaultValue}
            className={cn('w-full', className)}
            onValueChange={onValueChange}
        >
            <TabsList className="h-[42px] w-full rounded-[136px] bg-blue-ui-lite">
                {tabs.map((tab) => (
                    <TabsTrigger
                        key={tab.id}
                        value={tab.id}
                        className="rounded-[123px] dark:text-slate-divide-700 dark:data-[state=active]:bg-blue-ui dark:data-[state=active]:text-white"
                    >
                        {tab.name}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}
