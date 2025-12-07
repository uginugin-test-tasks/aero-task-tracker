import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task, TaskInput } from '@/shared/types/task';
import { TASK_STATUS } from '@/shared/constants/task';

type TasksState = {
    items: Task[];
    currentTaskId: string | null;
    searchQuery: string;
}

const initialState: TasksState = {
    items: [],
    currentTaskId: null,
    searchQuery: '',
};

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        addTask: (state, action: PayloadAction<TaskInput>) => {
            const newTask: Task = {
                //использовал, так как в сафари нет crypto.randomUUID()
                id: Date.now().toString(),
                ...action.payload,
                spentSeconds: 0,
                status: TASK_STATUS.IDLE,
            };
            state.items.push(newTask);
        },

        startTask: (state, action: PayloadAction<Task['id']>) => {
            if (state.currentTaskId && state.currentTaskId !== action.payload) {
                const currentTask = state.items.find((t) => t.id === state.currentTaskId);
                if (currentTask) {
                    currentTask.status = TASK_STATUS.PAUSED;
                }
            }

            const task = state.items.find((t) => t.id === action.payload);
            if (task) {
                task.status = TASK_STATUS.RUNNING;
                state.currentTaskId = action.payload;
            }
        },

        stopTask: (state) => {
            if (state.currentTaskId) {
                const task = state.items.find((t) => t.id === state.currentTaskId);
                if (task) {
                    task.status = TASK_STATUS.PAUSED;
                }
                state.currentTaskId = null;
            }
        },

        syncTaskSpentTime: (state, action: PayloadAction<{ taskId: string; spentSeconds: number }>) => {
            const task = state.items.find((t) => t.id === action.payload.taskId);
            if (task) {
                task.spentSeconds += action.payload.spentSeconds;
            }
        },

        completeTask: (state, action: PayloadAction<Task['id']>) => {
            const task = state.items.find((t) => t.id === action.payload);
            if (task) {
                task.status = TASK_STATUS.COMPLETED;
                if (state.currentTaskId === action.payload) {
                    state.currentTaskId = null;
                }
            }
        },

        deleteTask: (state, action: PayloadAction<Task['id']>) => {
            state.items = state.items.filter((t) => t.id !== action.payload);
            if (state.currentTaskId === action.payload) {
                state.currentTaskId = null;
            }
        },

        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
        },

        updateTask: (state, action: PayloadAction<{ id: string; updates: Partial<TaskInput> }>) => {
            const task = state.items.find((t) => t.id === action.payload.id);
            if (task) {
                Object.assign(task, action.payload.updates);
            }
        },

        HYDRATE: (state, action: PayloadAction<TasksState>) => {
            return action.payload;
        },
    },
});

export const tasksReducer = tasksSlice.reducer;
export const tasksActions = tasksSlice.actions;
