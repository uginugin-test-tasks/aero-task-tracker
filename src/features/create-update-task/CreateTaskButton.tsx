'use client';

import { useState } from 'react';
import { CreateUpdateTaskForm } from '@/features/create-update-task';
import { Modal } from '@/shared/ui';

export function CreateTaskButton() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="h-10 w-10 flex items-center justify-center text-lg font-bold text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors hover:scale-105"
                title="Новая задача"
            >
                +
            </button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Создать новую задачу"
            >
                <CreateUpdateTaskForm
                    onSuccess={() => setIsOpen(false)}
                />
            </Modal>
        </>
    );
}
