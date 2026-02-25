import { STATUS_ORDER, type Action, type Task } from "../reducer";

type Props = {
  task: Task;
  dispatch: React.Dispatch<Action>;
};

export function TaskCard({ task, dispatch }: Props) {
  const currentStatus = STATUS_ORDER.indexOf(task.status);
  const canMoveLeft = currentStatus > 0;
  const canMoveRight = currentStatus < 2;

  const Move = (direction: -1 | 1) => {
    const nextStatus = STATUS_ORDER[currentStatus + direction];
    dispatch({ type: "MOVE_TASK", payload: { id: task.id, to: nextStatus } });
  };

  return (
    <div className="bg-gray-700 rounded-lg p-3 border border-gray-600 hover:border-gray-500 transition-colors">
      <p className="text-gray-100 text-sm font-medium mb-3">{task.title}</p>
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <button
            onClick={() => Move(-1)}
            disabled={!canMoveLeft}
            className="px-2 py-1 text-xs rounded bg-gray-600 text-gray-300 hover:bg-gray-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ←
          </button>
          <button
            onClick={() => Move(1)}
            disabled={!canMoveRight}
            className="px-2 py-1 text-xs rounded bg-gray-600 text-gray-300 hover:bg-gray-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            →
          </button>
        </div>
        <button
          onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
          className="px-2 py-1 text-xs rounded bg-red-900/60 text-red-300 hover:bg-red-800 transition-colors"
        >
          削除
        </button>
      </div>
    </div>
  );
}
