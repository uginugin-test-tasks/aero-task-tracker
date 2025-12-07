'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Task } from '@/shared/types/task';
import { Modal, Badge } from '@/shared/ui';
import { secondsToTimeString, timeToSeconds } from '@/shared/lib/time';
import { useTaskTimer } from '@/features/track-time';
import { tasksActions } from '@/entities/task/model';
import { CreateUpdateTaskForm } from '@/features/create-update-task';
import { TASK_STATUS, TASK_STATUS_LABELS, TASK_STATUS_BADGE_VARIANTS } from '@/shared/constants/task';
import { TaskActionButton } from './TaskActionButton';
import { BADGE_VARIANT } from '@/shared/ui/Badge/constants';

type TaskItemProps = {
    task: Task;
}

export const TaskItem = ({ task }: TaskItemProps) => {
    const dispatch = useDispatch();
    const [isEditOpen, setIsEditOpen] = useState(false);

    const displaySeconds = useTaskTimer();
    const estimatedSeconds = timeToSeconds(task.estimatedHours, task.estimatedMinutes) + task.estimatedSeconds;
    const currentSpentSeconds = task.status === TASK_STATUS.RUNNING ? task.spentSeconds + displaySeconds : task.spentSeconds;
    const isOverdue = currentSpentSeconds > estimatedSeconds;

    return (
        <>
            <div
                className={`p-4 sm:p-5 md:p-6 border rounded-lg transition-all cursor-pointer group ${task.status === TASK_STATUS.COMPLETED
                    ? 'bg-green-950 border-green-700'
                    : 'bg-slate-800 border-gray-700 hover:shadow-md'
                    } ${isOverdue ? 'border-red-700' : ''}`}
                onClick={() => setIsEditOpen(true)}
            >
                <div className="flex items-start justify-between gap-4 sm:gap-6">
                    <div className="w-full min-w-0">
                        <h3 className="font-semibold text-lg sm:text-xl text-white mb-4 truncate">
                            {task.name}
                        </h3>

                        <div className="flex flex-col gap-3">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-xs sm:text-sm flex-wrap">
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-400">Оценка:</span>
                                    <span className="font-semibold text-white">
                                        {secondsToTimeString(estimatedSeconds)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-400">Потрачено:</span>
                                    <span className={`font-semibold ${isOverdue ? 'text-red-400' : 'text-white'}`}>
                                        {secondsToTimeString(currentSpentSeconds)}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <Badge variant={TASK_STATUS_BADGE_VARIANTS[task.status]}>
                                    {TASK_STATUS_LABELS[task.status]}
                                </Badge>
                                {isOverdue && (
                                    <Badge variant={BADGE_VARIANT.DANGER}>
                                        Просрочено
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 shrink-0">
                        {task.status !== TASK_STATUS.RUNNING && (
                            <TaskActionButton
                                icon="▶"
                                title="Начать"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    dispatch(tasksActions.startTask(task.id));
                                }}
                            />
                        )}
                        {task.status === TASK_STATUS.RUNNING && (
                            <TaskActionButton
                                icon="⏸"
                                title="Пауза"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    dispatch(tasksActions.stopTask());
                                }}
                            />
                        )}
                        <TaskActionButton
                            icon="✓"
                            title="Завершить"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (task.status !== TASK_STATUS.COMPLETED) {
                                    dispatch(tasksActions.completeTask(task.id));
                                }
                            }}
                            variant="success"
                            disabled={task.status === TASK_STATUS.COMPLETED}
                        />
                        <TaskActionButton
                            icon="🗑"
                            title="Удалить"
                            onClick={(e) => {
                                e.stopPropagation();
                                dispatch(tasksActions.deleteTask(task.id));
                            }}
                            variant="danger"
                        />
                    </div>
                </div>

                <Modal
                    isOpen={isEditOpen}
                    onClose={() => setIsEditOpen(false)}
                    title="Редактировать задачу"
                >
                    <CreateUpdateTaskForm
                        task={task}
                        onSuccess={() => setIsEditOpen(false)}
                        onCancel={() => setIsEditOpen(false)}
                    />
                </Modal>
            </div>
        </>
    );
};
