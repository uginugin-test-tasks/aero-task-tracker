import type { TASK_STATUS } from "../constants/task";

export type Task = {
    id: string;
    name: string;
    description: string;
    estimatedHours: number;
    estimatedMinutes: number;
    estimatedSeconds: number;
    spentSeconds: number;
    status: TASK_STATUS;
};

export type TaskInput = Pick<Task, 'name' | 'description' | 'estimatedHours' | 'estimatedMinutes' | 'estimatedSeconds'>;
