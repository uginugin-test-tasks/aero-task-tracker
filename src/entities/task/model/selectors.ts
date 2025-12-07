import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '@/lib/store';

const selectTasks = (state: RootState) => state.tasks.items;
export const selectCurrentTask = (state: RootState) => {
    if (!state.tasks.currentTaskId) return null;
    return state.tasks.items.find((t) => t.id === state.tasks.currentTaskId) || null;
};
export const selectSearchQuery = (state: RootState) => state.tasks.searchQuery;

export const selectFilteredTasks = createSelector(
    [selectTasks, selectSearchQuery],
    (tasks, query) => {
        if (!query) return tasks;
        const queryLower = query.toLowerCase();
        return tasks.filter(
            (task) =>
                task.name.toLowerCase().includes(queryLower) ||
                task.description.toLowerCase().includes(queryLower)
        );
    }
);