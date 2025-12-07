import { BADGE_VARIANT } from "../ui/Badge/constants";

export enum TASK_STATUS {
    IDLE = 'idle',
    RUNNING = 'running',
    COMPLETED = 'completed',
    PAUSED = 'paused',
};

export const TASK_STATUS_LABELS: Record<TASK_STATUS, string> = {
    [TASK_STATUS.IDLE]: 'Новая задача',
    [TASK_STATUS.RUNNING]: 'В процессе',
    [TASK_STATUS.COMPLETED]: 'Завершено',
    [TASK_STATUS.PAUSED]: 'Приостановлено',
};

export const TASK_STATUS_BADGE_VARIANTS: Record<TASK_STATUS, BADGE_VARIANT> = {
    [TASK_STATUS.IDLE]: BADGE_VARIANT.IDLE,
    [TASK_STATUS.RUNNING]: BADGE_VARIANT.PRIMARY,
    [TASK_STATUS.COMPLETED]: BADGE_VARIANT.SUCCESS,
    [TASK_STATUS.PAUSED]: BADGE_VARIANT.WARNING,
};

export const MAX_MINUTES = 59;
export const MAX_SECONDS = 59;
