'use client';

import { useSelector } from 'react-redux';
import { selectFilteredTasks } from '@/entities/task/model';
import { TaskItem } from '@/entities/task/ui';
import { Card } from '@/shared/ui';

export const TaskListWidget = () => {
    const filteredTasks = useSelector(selectFilteredTasks);

    if (filteredTasks.length === 0) {
        return (
            <Card className="text-center py-12 sm:py-16">
                <p className="text-gray-400 text-base sm:text-lg">
                    Нет задач. Создайте первую задачу!
                </p>
            </Card>
        );
    }

    return (
        <div className="space-y-4">
            {filteredTasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                />
            ))}
        </div>
    );
};
