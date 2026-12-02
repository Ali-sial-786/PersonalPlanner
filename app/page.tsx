import { sampleTasks, type Assignee, type Task } from "@/lib/tasks";

// Each person gets their own badge colour. The name is always shown too,
// so colour is never the only way to tell who a task belongs to.
const assigneeStyles: Record<Assignee, string> = {
  Iruj: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  Ali: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200",
};

// Turns "2026-12-02" into "Wed, Dec 2".
// Reading the date as UTC and printing it as UTC keeps the day from shifting.
function formatDueDate(dueDate: string): string {
  return new Date(`${dueDate}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

// One task row. "task" is a prop: data passed in by whoever renders this.
function TaskCard({ task }: { task: Task }) {
  return (
    <li className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      {/* Status circle: display only for now, not a working checkbox. */}
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
          task.done
            ? "border-emerald-600 bg-emerald-600 text-white"
            : "border-zinc-400"
        }`}
      >
        {task.done ? "✓" : ""}
      </span>

      <div className="min-w-0 flex-1">
        <p
          className={`font-medium ${
            task.done ? "text-zinc-500 line-through" : ""
          }`}
        >
          {task.title}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <span
            className={`rounded-full px-2 py-0.5 font-medium ${assigneeStyles[task.assignee]}`}
          >
            {task.assignee}
          </span>
          <span className="text-zinc-600 dark:text-zinc-400">
            Due {formatDueDate(task.dueDate)}
          </span>
          <span className="sr-only">{task.done ? "Completed" : "Not completed"}</span>
        </div>
      </div>
    </li>
  );
}

// A titled group of tasks, e.g. "To do (4)".
function TaskSection({ title, tasks }: { title: string; tasks: Task[] }) {
  return (
    <section className="mt-6">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
        {title} ({tasks.length})
      </h2>
      <ul className="mt-2 flex flex-col gap-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </ul>
    </section>
  );
}

// The page for "/". Next.js renders whatever this function returns.
export default function Home() {
  const todo = sampleTasks.filter((task) => !task.done);
  const done = sampleTasks.filter((task) => task.done);

  return (
    <main className="mx-auto w-full max-w-md flex-1 bg-zinc-50 px-4 py-6 dark:bg-black">
      <h1 className="text-2xl font-semibold">Family Planner</h1>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {todo.length} to do · {done.length} done
      </p>

      <TaskSection title="To do" tasks={todo} />
      <TaskSection title="Done" tasks={done} />
    </main>
  );
}
