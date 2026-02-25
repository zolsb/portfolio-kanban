import { useReducer } from "react";
import { initialState, kanbanReducer } from "./reducer";
import { Column } from "./components/Column";

function App() {
  const [state, dispatch] = useReducer(kanbanReducer, initialState);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 tracking-wide text-white">
        Kanban Board
      </h1>
      <div className="flex gap-6 justify-center items-start">
        <Column tasks={state} dispatch={dispatch} label="TODO" status="todo" />
        <Column tasks={state} dispatch={dispatch} label="進行中" status="doing" />
        <Column tasks={state} dispatch={dispatch} label="完了" status="done" />
      </div>
    </div>
  );
}

export default App;
