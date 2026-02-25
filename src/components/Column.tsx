import type { Action, Status, Task } from "../reducer";
import { TaskCard } from "./TaskCard";

type Props = {
  tasks: Task[];
  dispatch: React.Dispatch<Action>;
  label: string;
  status: Status;
};

const topBorderColor: Record<Status, string> = {
  todo: "border-blue-500",
  doing: "border-amber-500",
  done: "border-green-500",
};

const labelColor: Record<Status, string> = {
  todo: "text-blue-400",
  doing: "text-amber-400",
  done: "text-green-400",
};

export function Column({ tasks, label, dispatch, status }: Props) {
  const filtered = tasks.filter((task) => task.status === status);

  return (
    <div
      className={`w-72 bg-gray-800 rounded-xl border-t-4 ${topBorderColor[status]} flex flex-col shadow-lg`}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
        <h2 className={`text-base font-bold ${labelColor[status]}`}>{label}</h2>
        <span className="bg-gray-700 text-gray-300 text-xs font-semibold px-2 py-0.5 rounded-full">
          {filtered.length}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-3 flex-1">
        {filtered.length === 0 ? (
          <p className="text-gray-500 text-sm text-center mt-6">タスクがありません</p>
        ) : (
          filtered.map((task) => (
            <TaskCard key={task.id} task={task} dispatch={dispatch} />
          ))
        )}
      </div>
    </div>
  );
}
