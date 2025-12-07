'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/lib/store';

type ProvidersProps = {
    children: ReactNode;
}

const STORAGE_KEY = 'redux-state';

export function Providers({ children }: ProvidersProps) {
    const hydrationRef = useRef(false);

    useEffect(() => {
        if (hydrationRef.current) return;
        hydrationRef.current = true;

        // Восстанавливаем основное состояние из localStorage
        try {
            const savedState = localStorage.getItem(STORAGE_KEY);
            if (savedState) {
                const state = JSON.parse(savedState);
                store.dispatch({ type: 'tasks/HYDRATE', payload: state.tasks });
            }
        } catch (error) {
            console.error('Ошибка при восстановлении состояния:', error);
        }
    }, []);

    // Подписываемся на изменения стора
    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            try {
                const state = store.getState();

                // Сохраняем полный стейт при каждом изменении
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
                // console.log("Обновили стейт")
            } catch (error) {
                console.error('Ошибка при сохранении состояния:', error);
            }
        });

        return unsubscribe;
    }, []);

    return <Provider store={store}>{children}</Provider>;
}
