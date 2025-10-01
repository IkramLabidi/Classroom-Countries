import { useState } from "react";
import type { FormEvent } from "react";

type Task = {
  id: number;
  task: string;
  isCompleted: boolean;
  isDeleted: boolean;
};

export function TodoApp() {
  const [task, setTask] = useState("");
  const [editingTask, setEditingTask] = useState<number | null>(null);

  const [tasks, setTasks] = useState<Task[]>(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks === null) return [];

    try {
      return JSON.parse(storedTasks);
    } catch (error) {
      return [];
    }
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (task.trim() !== "") {
      setTasks((prev) => {
        const updatedTasks = [
          ...prev,
          {
            task,
            isCompleted: false,
            isDeleted: false,
            id: prev.length + 1,
          },
        ];

        localStorage.setItem("tasks", JSON.stringify(updatedTasks));

        return updatedTasks;
      });

      setTask("");
    }
  };

  const handleComplete = (id: number) => {
    setTasks((prev) => {
      const updatedTasks = prev.map((task) => {
        if (task.id !== id) return task;
        return { ...task, isCompleted: !task.isCompleted };
      });

      localStorage.setItem("tasks", JSON.stringify(updatedTasks));

      return updatedTasks;
    });
  };

  const handleDelete = (id: number) => {
    // setTasks((prev) => {
    //   return prev.map((task) => {
    //     if (task.id !== id) return task;
    //     return { ...task, isDeleted: true };
    //   });
    // });

    setTasks((prev) => {
      const updatedTasks = prev.filter((task) => task.id !== id);
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    });
  };

  const handleEdit = (id: number, task: string) => {
    if (task.trim() !== "") {
      setTasks((prev) => {
        const updatedTasks = prev.map((curr) => {
          if (curr.id !== id) return curr;
          return { ...curr, task };
        });

        return updatedTasks;
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
        <input
          type="text"
          placeholder="Add a new task..."
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={task}
          onChange={(event) => {
            setTask(event.target.value);
          }}
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Add
        </button>
      </form>

      <div className="space-y-3">
        {tasks
          //   .filter((task) => task.isDeleted === false)
          .map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                  checked={task.isCompleted}
                  onChange={() => {
                    handleComplete(task.id);
                  }}
                />
                {editingTask === task.id ? (
                  <input
                    type="text"
                    value={task.task}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        localStorage.setItem("tasks", JSON.stringify(tasks));
                        setEditingTask(null);
                      }
                    }}
                    onChange={(event) => {
                      handleEdit(task.id, event.target.value);
                    }}
                  />
                ) : (
                  <span
                    className={`text-gray-700 ${
                      task.isCompleted ? "line-through" : ""
                    }`}
                  >
                    {task.task}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingTask(task.id);
                  }}
                  className="p-2 text-gray-500 hover:text-blue-500 focus:outline-none"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    handleDelete(task.id);
                  }}
                  className="p-2 text-gray-500 hover:text-red-500 focus:outline-none"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
