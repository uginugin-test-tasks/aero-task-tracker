import { SearchTaskInput } from '@/features/search-task';
import { CreateTaskButton } from '@/features/create-update-task';
import { TaskListWidget } from '@/widgets/task-list';
import { Card } from '@/shared/ui';

export default function Home() {
  return (
    <main className="bg-linear-to-br from-slate-900 to-slate-800 py-4 sm:py-6 md:py-8 px-3 sm:px-4 md:px-6">
      <div className="max-w-4xl mx-auto">

        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
            Task Tracker
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-400">
            Отслеживайте время выполнения ваших задач
          </p>
        </div>

        <div className="mb-6 sm:mb-8">
          <Card className="bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <SearchTaskInput />
              </div>
              <CreateTaskButton />
            </div>
          </Card>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">Список задач</h2>
          <TaskListWidget />
        </div>
      </div>
    </main>
  );
}
