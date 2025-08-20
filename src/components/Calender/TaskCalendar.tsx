"use client";

import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { EventApi, EventClickArg, EventDropArg } from "@fullcalendar/core";
import { Task } from "@/types/task";
import { taskStorage } from "@/lib/storage";
import CalendarControls from "./CalendarControls";
import TaskModal from "../Modal/TaskModal";
import { v4 as uuidv4 } from "uuid";

export default function TaskCalendar() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [currentView, setCurrentView] = useState<
    "dayGridMonth" | "timeGridWeek"
  >("dayGridMonth");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    const storedTasks = taskStorage.getTasks();
    setTasks(storedTasks);
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    const task = tasks.find((t) => t.id === clickInfo.event.id);
    if (task) {
      setSelectedTask(task);
      setModalOpen(true);
    }
  };

  const handleEventDrop = (dropInfo: EventDropArg) => {
    const updatedTask: Partial<Task> = {
      start: dropInfo.event.start?.toISOString() || "",
      end:
        dropInfo.event.end?.toISOString() ||
        dropInfo.event.start?.toISOString() ||
        "",
      allDay: dropInfo.event.allDay,
    };

    taskStorage.updateTask(dropInfo.event.id, updatedTask);
    loadTasks();
  };

  const handleAddTask = () => {
    setSelectedTask(null);
    setModalOpen(true);
  };

  const handleSaveTask = (taskData: Task) => {
    if (selectedTask) {
      taskStorage.updateTask(selectedTask.id, taskData);
    } else {
      const newTask: Task = {
        ...taskData,
        id: uuidv4(),
        color: getColorByPriority(taskData.priority),
      };
      taskStorage.addTask(newTask);
    }
    loadTasks();
    setModalOpen(false);
  };

  const handleDeleteTask = (id: string) => {
    taskStorage.deleteTask(id);
    loadTasks();
    setModalOpen(false);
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

  const calendarEvents = tasks.map((task) => ({
    id: task.id,
    title: task.title,
    start: task.start,
    end: task.end,
    allDay: task.allDay,
    backgroundColor: task.color || getColorByPriority(task.priority),
    borderColor: task.color || getColorByPriority(task.priority),
    extendedProps: {
      description: task.description,
      priority: task.priority,
      category: task.category,
      completed: task.completed,
    },
  }));

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <CalendarControls
        view={currentView}
        onViewChange={setCurrentView}
        onAddTask={handleAddTask}
      />

      <div className="bg-white rounded-lg shadow-lg p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={currentView}
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "",
          }}
          events={calendarEvents}
          editable={true}
          droppable={true}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          height="auto"
          views={{
            dayGridMonth: {
              titleFormat: { year: "numeric", month: "long" },
            },
            timeGridWeek: {
              titleFormat: { year: "numeric", month: "short", day: "numeric" },
            },
          }}
        />
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        task={selectedTask}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}
