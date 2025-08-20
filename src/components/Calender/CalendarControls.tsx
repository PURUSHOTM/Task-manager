"use client";

import React from "react";

interface CalendarControlsProps {
  view: "dayGridMonth" | "timeGridWeek";
  onViewChange: (view: "dayGridMonth" | "timeGridWeek") => void;
  onAddTask: () => void;
}

export default function CalendarControls({
  view,
  onViewChange,
  onAddTask,
}: CalendarControlsProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <button
          onClick={onAddTask}
          className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-md"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span>Add New Task</span>
        </button>

        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => onViewChange("dayGridMonth")}
            className={`px-4 py-2 rounded-md transition-all duration-200 ${
              view === "dayGridMonth"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Month View
          </button>
          <button
            onClick={() => onViewChange("timeGridWeek")}
            className={`px-4 py-2 rounded-md transition-all duration-200 ${
              view === "timeGridWeek"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Week View
          </button>
        </div>
      </div>
    </div>
  );
}
