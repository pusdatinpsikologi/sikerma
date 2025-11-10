import { debounce } from 'lodash';
import { useMemo } from 'react';

export function useDebounce<
    T extends (...args: Parameters<T>) => ReturnType<T>,
>(fn: T, delay = 500) {
    const debouncedFn: (...args: Parameters<T>) => void = useMemo(
        () => debounce((...args: Parameters<T>) => fn(...args), delay),
        [fn, delay],
    );

    return debouncedFn;
}
