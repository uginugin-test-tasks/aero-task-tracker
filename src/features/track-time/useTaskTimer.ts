'use client';

import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { tasksActions, selectCurrentTask } from '@/entities/task/model';
import { TASK_STATUS } from '@/shared/constants/task';

const TIMER_SECONDS_KEY = 'task-timer-seconds';

export const useTaskTimer = () => {
    const dispatch = useDispatch();
    const currentTask = useSelector(selectCurrentTask);
    const [displaySeconds, setDisplaySeconds] = useState(0);
    const [isInitialized, setIsInitialized] = useState(false);
    const previousTaskIdRef = useRef<string | null>(null);

    useEffect(() => {
        if (currentTask && !isInitialized) {
            const savedSeconds = localStorage.getItem(TIMER_SECONDS_KEY);
            const timerSeconds = savedSeconds ? parseInt(savedSeconds, 10) : 0;
            setDisplaySeconds(timerSeconds);
            setIsInitialized(true);
        }
    }, [currentTask?.id, isInitialized]);

    useEffect(() => {
        if (previousTaskIdRef.current && previousTaskIdRef.current !== currentTask?.id) {
            // Сохраняем время предыдущей задачи в Redux из куки
            const savedSeconds = localStorage.getItem(TIMER_SECONDS_KEY);
            if (savedSeconds) {
                const spentSeconds = parseInt(savedSeconds, 10);
                if (spentSeconds > 0) {
                    dispatch(tasksActions.syncTaskSpentTime({
                        taskId: previousTaskIdRef.current,
                        spentSeconds
                    }));
                }
            }
            localStorage.removeItem(TIMER_SECONDS_KEY);
            setTimeout(() => {
                setDisplaySeconds(0);
                setIsInitialized(false);
            }, 0);
        }

        previousTaskIdRef.current = currentTask?.id ?? null;

        if (!currentTask || currentTask.status !== TASK_STATUS.RUNNING) {
            return;
        }

        const intervalId = setInterval(() => {
            setDisplaySeconds((prev) => {
                const newSeconds = prev + 1;
                localStorage.setItem(TIMER_SECONDS_KEY, newSeconds.toString());
                return newSeconds;
            });
        }, 1000);

        return () => {
            clearInterval(intervalId);
        };
    }, [currentTask, dispatch]);

    return displaySeconds;
};
