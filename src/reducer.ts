// ── Task型 ──────────────────────────────────

export type Task = {
  id: string;
  title: string;
  status: Status;
};

// ── Status型 ──────────────────────────────────
export type Status = "todo" | "doing" | "done";

// ── Action型 ──────────────────────────────────
//使用者のアクションと、その時に必要なデータ
export type Action =
  | { type: "ADD_TASK"; payload: string } //title
  | { type: "DELETE_TASK"; payload: string } //id
  | { type: "MOVE_TASK"; payload: { id: string; to: Status } };

// ── State型 ──────────────────────────────────
type State = Task[];

// ── reducer関数 ──────────────────────────────────

export function kanbanReducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TASK":
      return [
        ...state,
        { id: String(Date.now()), title: action.payload, status: "todo" },
      ];

    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);
    case "MOVE_TASK":
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, status: action.payload.to }
          : task,
      );
    default:
      return state;
  }
}

// ── 初期状態 ─────────────────────────────────────

// useReducer の第2引数に渡す初期データ
export const initialState: State = [
  { id: "t1", title: "テストタイトル1", status: "todo" },
  { id: "t2", title: "テストタイトル2", status: "todo" },
  { id: "t3", title: "テストタイトル3", status: "doing" },
  { id: "t4", title: "テストタイトル4", status: "doing" },
  { id: "t5", title: "テストタイトル5", status: "done" },
];


// ── STATUS_ORDER ──────────────────────────────────
//TASKのstatusを0，1，2のどれかに変換し、左右に動けるか調べるときに使う

export const STATUS_ORDER:Status[]=["todo","doing","done"];
