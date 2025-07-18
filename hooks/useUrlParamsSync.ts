import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export function useUrlParamsSync(setData: (d: any) => void) {
    const searchParams = useSearchParams();
    useEffect(() => {
        ['type', 'roomId', 'authToken'].forEach(k => {
            const val = searchParams.get(k);
            if (val) setData((d: any) => ({ ...d, [k]: val }));
        });
    }, [searchParams, setData]);
}
