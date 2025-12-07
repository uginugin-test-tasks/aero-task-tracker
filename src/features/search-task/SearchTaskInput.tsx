'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { tasksActions, selectSearchQuery } from '@/entities/task/model';
import { Input } from '@/shared/ui';

export const SearchTaskInput = () => {
    const dispatch = useDispatch();
    const searchQuery = useSelector(selectSearchQuery);
    const [inputValue, setInputValue] = useState(searchQuery);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInputValue(value);

        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            dispatch(tasksActions.setSearchQuery(value));
        }, 300);
    };

    const handleClear = () => {
        setInputValue('');
        dispatch(tasksActions.setSearchQuery(''));
    };

    useEffect(() => {
        return () => {
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }
        };
    }, []);

    return (
        <div className="relative flex-1">
            <Input
                placeholder="Поиск по имени или описанию..."
                value={inputValue}
                onChange={handleSearch}
            />
            {inputValue && (
                <button
                    onClick={handleClear}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-400 transition-colors text-lg"
                    title="Очистить"
                >
                    ✕
                </button>
            )}
        </div>
    );
};
