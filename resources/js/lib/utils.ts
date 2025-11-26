import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(value);
};

export const formatDate = (date: Date | undefined, format: object, locale = 'id-ID') => {
    return new Date(`${date}Z`).toLocaleDateString(locale, format);
};


export const formatDateWithTimezone = (date: Date | undefined, locale = 'id-ID') => {
    const dateObject = new Date(`${date}`);
    const formattedDate = dateObject.toLocaleDateString(locale);
    const formattedTime = dateObject.toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
    }).replace('.', ':');
    return `${formattedDate.replace(/\//g, '-')} ${formattedTime}`;

};


export const getRatingText = (rating: number) => {
    if (rating >= 1.0 && rating <= 1.59) {
        return 'Sangat Kurang';
    }
    if (rating >= 1.6 && rating <= 2.59) {
        return 'Kurang Baik';
    }
    if (rating >= 2.6 && rating <= 3.59) {
        return 'Cukup';
    }
    if (rating >= 3.6 && rating <= 4.59) {
        return 'Baik';
    }
    if (rating >= 4.6 && rating <= 5.0) {
        return 'Sangat Baik';
    }
    return 'Belum Dinilai';
};

export const getTagColorByRating = (rating: number) => {
    if (rating >= 1.0 && rating <= 1.59) {
        return 'bg-warm-red-hover text-white';
    }
    if (rating >= 1.6 && rating <= 2.59) {
        return 'bg-golden-yellow text-white';
    }
    if (rating >= 2.6 && rating <= 3.59) {
        return 'bg-golden-yellow text-white';
    }
    if (rating >= 3.6 && rating <= 4.59) {
        return 'bg-blue-ui text-white';
    }
    if (rating >= 4.6 && rating <= 5.0) {
        return 'bg-lime-green text-white';
    }
};

export const setCategory = (value: number) => {
    if (value === 5) {
        return '5/5 Sangat Baik';
    }
    if (value === 4) {
        return '4/5 Baik';
    }
    if (value === 3) {
        return '3/5 Cukup';
    }
    if (value === 2) {
        return '2/5 Kurang Baik';
    }
    if (value === 1) {
        return '1/5 Sangat Kurang';
    }
};
