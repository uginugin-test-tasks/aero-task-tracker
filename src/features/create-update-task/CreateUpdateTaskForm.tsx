'use client';

import { useState, type FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { tasksActions } from '@/entities/task/model';
import { Task } from '@/shared/types/task';
import { Button, Input, Textarea, ErrorMessage } from '@/shared/ui';
import { MAX_MINUTES, MAX_SECONDS } from '@/shared/constants/task';

type TaskFormProps = {
    task?: Task; // Если передана задача, форма будет в режиме редактирования
    onSuccess?: () => void;
    onCancel?: () => void;
}

export const CreateUpdateTaskForm = ({ task, onSuccess, onCancel }: TaskFormProps) => {
    const dispatch = useDispatch();
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState(() => ({
        name: task?.name || '',
        description: task?.description || '',
        estimatedHours: task?.estimatedHours || 0,
        estimatedMinutes: task?.estimatedMinutes || 0,
        estimatedSeconds: task?.estimatedSeconds || 0,
    }));

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Имя задачи не должно быть пустым';
        }

        if (formData.estimatedMinutes < 0 || formData.estimatedMinutes > MAX_MINUTES) {
            newErrors.time = `Минуты должны быть от 0 до ${MAX_MINUTES}`;
        }

        if (formData.estimatedSeconds < 0 || formData.estimatedSeconds > MAX_SECONDS) {
            newErrors.time = `Секунды должны быть от 0 до ${MAX_SECONDS}`;
        }

        if (formData.estimatedHours === 0 && formData.estimatedMinutes === 0 && formData.estimatedSeconds === 0) {
            newErrors.time = 'Время выполнения должно быть больше 0';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const taskData = {
            name: formData.name.trim(),
            description: formData.description.trim(),
            estimatedHours: formData.estimatedHours,
            estimatedMinutes: formData.estimatedMinutes,
            estimatedSeconds: formData.estimatedSeconds,
        };

        if (task) {
            dispatch(tasksActions.updateTask({ id: task.id, updates: taskData }));
        } else {
            dispatch(tasksActions.addTask(taskData));
            setFormData({
                name: '',
                description: '',
                estimatedHours: 0,
                estimatedMinutes: 0,
                estimatedSeconds: 0,
            });
        }

        setErrors({});
        onSuccess?.();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-col gap-1.5">
                <Input
                    label="Имя задачи"
                    placeholder="Например: Написать отчет"
                    value={formData.name}
                    onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                />
                <ErrorMessage message={errors.name} />
            </div>

            <div className="flex flex-col gap-1.5">
                <Textarea
                    label="Описание"
                    placeholder="Подробное описание задачи..."
                    value={formData.description}
                    onChange={(e) => {
                        setFormData({ ...formData, description: e.target.value });
                        if (errors.description) setErrors({ ...errors, description: '' });
                    }}
                    rows={4}
                />
                <ErrorMessage message={errors.description} />
            </div>

            <div className='flex flex-col gap-2'>
                <div className="flex gap-2 sm:gap-3">
                    <Input
                        label="Часы"
                        type="number"
                        placeholder="0"
                        value={formData.estimatedHours || ''}
                        onChange={(e) => {
                            setFormData({ ...formData, estimatedHours: parseInt(e.target.value) || 0 });
                            if (errors.time) setErrors({ ...errors, time: '' });
                        }}
                        className="flex-1"
                    />

                    <Input
                        label="Минуты"
                        type="number"
                        placeholder="0"
                        value={formData.estimatedMinutes || ''}
                        onChange={(e) => {
                            setFormData({ ...formData, estimatedMinutes: parseInt(e.target.value) || 0 });
                            if (errors.time) setErrors({ ...errors, time: '' });
                        }}
                        className="flex-1"
                    />

                    <Input
                        label="Секунды"
                        type="number"
                        placeholder="0"
                        value={formData.estimatedSeconds || ''}
                        onChange={(e) => {
                            setFormData({ ...formData, estimatedSeconds: parseInt(e.target.value) || 0 });
                            if (errors.time) setErrors({ ...errors, time: '' });
                        }}
                        className="flex-1"
                    />
                </div>
                <ErrorMessage message={errors.time} />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <Button type="submit" variant="primary" className="flex-1">
                    {task ? 'Сохранить' : 'Создать задачу'}
                </Button>
                {task && (
                    <Button type="button" variant="secondary" onClick={onCancel} className="flex-1">
                        Отмена
                    </Button>
                )}
            </div>
        </form>
    );
};
