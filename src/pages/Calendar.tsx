import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import { STATUS_STYLES } from "../constants/statusStyles";
import {
  type openTaskModalContext,
  useAppData,
} from "../context/AppDataProvider";
import Header, { headerStyles } from "../layout/Header";
import Button from "../ui/Button";

const Calendar = () => {
  const { openTaskModal } = useOutletContext<openTaskModalContext>();

  // POBIERAMY DANE TUTAJ
  const { appDataLoading, tasks } = useAppData();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  // Stany dla modali (edycja/dodawanie)

  // Nawigacja
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  // Logika generowania dni
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Tydzień od Poniedziałku
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  // Sprawdzamy, czy w aktualnie wyświetlanym miesiącu są jakiekolwiek zadania
  const tasksInCurrentMonth = tasks.filter((task) => {
    const taskDate = task.due_date ? new Date(task.due_date) : new Date();
    return isSameMonth(taskDate, monthStart);
  });
  const isMonthEmpty = tasksInCurrentMonth.length === 0;

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  if (appDataLoading) {
    return;
  }

  return (
    <div className="h-full flex flex-col">
      {/* HEADER KALENDARZA */}
      <div className={`${headerStyles} space-x-12 items-center`}>
        <Header heading="Calendar" inline />
      </div>

      {/* NAWIGACJA MIĘDZY MIESIĄCAMI */}
      <div className="flex items-center gap-8 mb-4 justify-center">
        <div className="flex items-center gap-4">
          <button
            onClick={prevMonth}
            className="p-2 rounded-lg transition-colors cursor-pointer border text-text dark:text-dark-text border-border dark:border-dark-border hover:bg-primary hover:text-bg dark:hover:text-dark-bg"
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
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <span className="min-w-40 text-center">
            {format(currentMonth, "MMMM yyyy")}
          </span>

          <button
            onClick={nextMonth}
            className="p-2 rounded-lg transition-colors cursor-pointer border text-text dark:text-dark-text border-border dark:border-dark-border hover:bg-primary hover:text-bg dark:hover:text-dark-bg"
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
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
        <Button
          variant="secondary"
          text="Today"
          header
          onClick={() => setCurrentMonth(new Date())}
        />
      </div>

      {/* GRID KALENDARZA */}
      <div className="grow overflow-hidden relative bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded-lg">
        {/* DNI TYGODNIA */}
        <div className="grid grid-cols-7">
          {weekdays.map((day) => (
            <div
              key={day}
              className="py-4 text-center text-xs border-r border-b last:border-r-0 border-border dark:border-dark-border"
            >
              {day}
            </div>
          ))}
        </div>

        {/* DNI MIESIĄCA */}
        <div className="grid grid-cols-7 h-full">
          {calendarDays.map((day, idx) => {
            const dayTasks = tasks.filter((task) =>
              isSameDay(
                task.due_date ? new Date(task.due_date) : new Date(),
                day,
              ),
            );

            return (
              <div
                key={idx}
                className={`min-h-30 border-r border-b p-2 transition-colors nth-[7n]:border-r-0 border-border dark:border-dark-border hover:bg-white/2
                  ${!isSameMonth(day, monthStart) ? "opacity-50" : ""}
                  ${isSameDay(day, new Date()) ? "bg-indigo-500/5" : ""}
                `}
              >
                <div className="flex justify-between items-center mb-2 px-1">
                  <span
                    className={`text-sm  ${isSameDay(day, new Date()) ? "text-primary" : ""}`}
                  >
                    {format(day, "d")}
                  </span>
                </div>

                {/* LISTA ZADAŃ W DNIU */}
                <div className="space-y-1.5">
                  {dayTasks.map((task) => {
                    const styles =
                      STATUS_STYLES[task.status] || STATUS_STYLES.todo;
                    return (
                      <div
                        onClick={() => openTaskModal(task)}
                        key={task.id}
                        className={`text-[10px] px-2.5 py-1.5 rounded-md cursor-pointer ${styles.container}`}
                      >
                        {task.title}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        {/* OVERLAY DLA PUSTEGO MIESIĄCA */}
        {isMonthEmpty && (
          <div className="absolute inset-0 flex items-center justify-center bg-dark/40 backdrop-blur-[2px]">
            <div className="p-8 rounded-3xl border shadow-2xl flex flex-col items-center text-center max-w-xs mx-4 card">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(var(--primary-rgb),0.1)]">
                <svg
                  className="w-8 h-8 text-primary dark:text-dark-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="mb-2">No tasks this month</h3>
              <p className="muted mb-6">
                Looks like your calendar for {format(currentMonth, "MMMM")} is
                empty.
              </p>
              <Button
                variant="primary"
                text="New Task"
                plusIcon
                onClick={() => openTaskModal()}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calendar;
