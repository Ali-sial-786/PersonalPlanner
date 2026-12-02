// The people a task can be assigned to.
// A "union type": an Assignee must be exactly one of these strings.
export type Assignee = "Iruj" | "Ali";

// The shape of a single task. Every task in the app must match this.
export type Task = {
  id: number;
  title: string;
  assignee: Assignee;
  dueDate: string; // ISO format: "YYYY-MM-DD"
  done: boolean;
};

// Hardcoded sample data. Later this will come from a database instead.
export const sampleTasks: Task[] = [
  {
    id: 1,
    title: "Book 4-month pediatrician visit",
    assignee: "Iruj",
    dueDate: "2026-12-01",
    done: false,
  },
  {
    id: 2,
    title: "Pick up groceries",
    assignee: "Ali",
    dueDate: "2026-12-02",
    done: false,
  },
  {
    id: 3,
    title: "Pay electricity bill",
    assignee: "Ali",
    dueDate: "2026-12-02",
    done: true,
  },
  {
    id: 4,
    title: "Order more diapers",
    assignee: "Iruj",
    dueDate: "2026-12-04",
    done: false,
  },
  {
    id: 5,
    title: "Schedule car service",
    assignee: "Ali",
    dueDate: "2026-12-08",
    done: false,
  },
];
