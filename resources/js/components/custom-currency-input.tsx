import { cn } from '@/lib/utils';
import CurrencyInput, {
    type CurrencyInputOnChangeValues,
} from 'react-currency-input-field';
import { Label } from './ui/label';

export default function CustomCurrencyInput({
    labelID,
    labelName,
    inputID,
    onValueChange,
    name,
    type = 'text',
    className,
    hideLabel = false,
    defaultValue,
    children,
}: {
    labelID: string;
    labelName: string;
    inputID: string;
    onValueChange?:
        | ((
              value: string | undefined,
              name?: string | undefined,
              values?: CurrencyInputOnChangeValues | undefined,
          ) => void)
        | undefined;
    name?: string;
    type?: string;
    className?: string;
    hideLabel?: boolean;
    defaultValue?: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex w-full flex-col gap-2">
            <Label
                htmlFor={labelID}
                className={`text-xs text-soft-gray ${hideLabel && 'hidden'}`}
            >
                {labelName}
            </Label>

            <CurrencyInput
                id={inputID}
                type={type}
                prefix="Rp"
                decimalsLimit={2}
                autoComplete="off"
                className={cn(
                    'border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0',
                    className,
                )}
                intlConfig={{
                    locale: 'id-ID',
                    currency: 'IDR',
                    maximumFractionDigits: 0,
                }}
                onValueChange={onValueChange}
                defaultValue={defaultValue}
                name={name}
            />
            {children}
        </div>
    );
}
