import type { AuthToken } from '@/types';
import { router } from '@inertiajs/react';
import { useEffect } from 'react';

export function useKeycloakAutoRefresh(auth: AuthToken) {
    useEffect(() => {
        if (!auth?.expires_in) return;

        const secondsLeft = auth.expires_in - Math.floor(Date.now() / 1000);

        if (secondsLeft <= 0) return; // already expired

        //  60s before expiry
        const timeout = setTimeout(
            () => {
                console.log('🔄 Auto refreshing token via router.reload()');
                router.reload({ only: ['auth'] });
            },
            (secondsLeft - 60) * 1000,
        );

        return () => clearTimeout(timeout);
    }, [auth?.expires_in]);
}
