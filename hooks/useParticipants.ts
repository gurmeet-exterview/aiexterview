import { useCallback, useEffect, useMemo, useState } from 'react';
import { delay, partition, take } from 'lodash-es';
import { MAX_ONSCREEN_PARTICIPANTS } from './utils';
import { Participant } from './AppContext';

export function useParticipants() {
    const [participants, setParticipants] = useState<Participant[]>([]);

    const addParticipant = useCallback((p: Participant) => {
        setParticipants(curr => [...curr, { ...p, loaded: false }]);
        delay(() => setParticipants(curr => curr.map(x => x.id === p.id ? { ...x, loaded: true } : x)), 150);
    }, []);

    const removeParticipant = useCallback((id: string) => {
        setParticipants(curr => curr.map(p => p.id === id ? { ...p, loaded: false } : p));
        delay(() => setParticipants(curr => curr.filter(p => p.id !== id)), 515);
    }, []);

    const clearParticipants = useCallback(() => setParticipants([]), []);

    useEffect(() => {
        const [onScreen, offScreen] = partition(participants, p => p.isOnscreen);
        if (onScreen.length < MAX_ONSCREEN_PARTICIPANTS && offScreen.length) {
            const toAdd = take(offScreen, MAX_ONSCREEN_PARTICIPANTS - onScreen.length);
            setParticipants(curr => curr.map(p => toAdd.find(x => x.id === p.id) ? { ...p, isOnscreen: true } : p));
        }
    }, [participants]);

    const onScreenParticipants = useMemo(() => participants.filter(p => p.isOnscreen), [participants]);
    const totalParticipants = useMemo(() => participants.length, [participants]);

    return { participants, onScreenParticipants, totalParticipants, addParticipant, removeParticipant, clearParticipants };
}
