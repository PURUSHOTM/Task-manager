"use client";

import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import { Task, TaskFormData } from "@/types/task";
import TaskForm from "../Task/TaskForm";
import TaskDetails from "../Task/TaskDetails";

if (typeof window !== "undefined") {
  Modal.setAppElement("body");
}

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onSave: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskModal({
  isOpen,
  onClose,
  task,
  onSave,
  onDelete,
}: TaskModalProps) {
  const [isEditing, setIsEditing] = useState(!task);
  const [viewMode, setViewMode] = useState<"details" | "edit">("details");

  useEffect(() => {
    setIsEditing(!task);
    setViewMode(task ? "details" : "edit");
  }, [task]);

  const handleSave = (formData: TaskFormData) => {
    const taskToSave: Task = {
      id: task?.id || "",
      ...formData,
      color: getColorByPriority(formData.priority),
    };
    onSave(taskToSave);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (task && window.confirm("Are you sure you want to delete this task?")) {
      onDelete(task.id);
    }
  };

  const getColorByPriority = (priority: string) => {
    switch (priority) {
      case "high":
        return "#ef4444";
      case "medium":
        return "#f59e0b";
      case "low":
        return "#10b981";
      default:
        return "#6b7280";
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-auto"
      overlayClassName="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
    >
      <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">
            {task
              ? viewMode === "edit"
                ? "Edit Task"
                : "Task Details"
              : "Create New Task"}
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="p-6">
        {viewMode === "details" && task ? (
          <TaskDetails
            task={task}
            onEdit={() => setViewMode("edit")}
            onDelete={handleDelete}
          />
        ) : (
          <TaskForm
            initialData={task}
            onSubmit={handleSave}
            onCancel={() => {
              if (task) {
                setViewMode("details");
              } else {
                onClose();
              }
            }}
          />
        )}
      </div>
    </Modal>
  );
}
