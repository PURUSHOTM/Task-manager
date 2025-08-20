"use client";

import React from "react";
import { Task } from "@/types/task";
import { format } from "date-fns";

interface TaskDetailsProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
}

export default function TaskDetails({
  task,
  onEdit,
  onDelete,
}: TaskDetailsProps) {
  const getPriorityBadge = (priority: string) => {
    const colors = {
      high: "bg-red-100 text-red-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-green-100 text-green-800",
    };
    return (
      colors[priority as keyof typeof colors] || "bg-gray-100 text-gray-800"
    );
  };

  return (
    <div className="space-y-4">
      <div className="border-b pb-4">
        <h3 className="text-2xl font-semibold text-gray-800">{task.title}</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityBadge(
              task.priority
            )}`}
          >
            {task.priority.toUpperCase()}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
            {task.category}
          </span>
          {task.completed && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
              ✓ Completed
            </span>
          )}
        </div>
      </div>

      {task.description && (
        <div>
          <h4 className="font-semibold text-gray-700 mb-1">Description</h4>
          <p className="text-gray-600">{task.description}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-semibold text-gray-700 mb-1">Start</h4>
          <p className="text-gray-600">
            {format(new Date(task.start), "PPP p")}
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-700 mb-1">End</h4>
          <p className="text-gray-600">{format(new Date(task.end), "PPP p")}</p>
        </div>
      </div>

      {task.allDay && (
        <div className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm">
          This is an all-day event
        </div>
      )}

      <div className="flex justify-end space-x-3 pt-4 border-t">
        <button
          onClick={onDelete}
          className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
        >
          Delete Task
        </button>
        <button
          onClick={onEdit}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Edit Task
        </button>
      </div>
    </div>
  );
}
