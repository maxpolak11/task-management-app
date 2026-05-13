import { useState } from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  eachDayOfInterval,
} from "date-fns";
import { useTasks } from "../context/TaskContext";
import { STATUS_STYLES } from "../constants/statusStyles";
import TaskModal from "../components/ui/TaskModal";

const Calendar = () => {
  // POBIERAMY DANE TUTAJ
  const { tasks } = useTasks();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  // Stany dla modali (edycja/dodawanie)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<any>(null);

  const handleEditClick = (task: any) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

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
    const taskDate = new Date(task.due_date);
    return isSameMonth(taskDate, monthStart);
  });
  const isMonthEmpty = tasksInCurrentMonth.length === 0;

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="h-full flex flex-col">
      {/* HEADER KALENDARZA */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-medium text-white">Calendar</h2>

        <div className="flex items-center">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-primary rounded-lg text-white transition-colors cursor-pointer"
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
          <span className="text-white font-medium min-w-40 text-center">
            {format(currentMonth, "MMMM yyyy")}
          </span>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-primary rounded-lg text-white transition-colors cursor-pointer "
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

        <div className="flex gap-3">
          <button
            onClick={() => setCurrentMonth(new Date())}
            className="px-5 py-2 text-md font-medium bg-dark text-white rounded-lg border border-gray hover:bg-dark-gray transition-colors cursor-pointer"
          >
            Today
          </button>
          <button
            onClick={handleAddNew}
            className="px-5 py-2 text-md font-medium bg-primary hover:bg-primary-dark text-white rounded-lg transition-all shadow-lg shadow-primary/20 flex items-center gap-2 cursor-pointer"
          >
            <span className="text-xl">+</span> New Task
          </button>
        </div>
      </div>

      {/* GRID KALENDARZA */}
      <div className="grow overflow-hidden bg-dark-gray relative">
        {/* DNI TYGODNIA */}
        <div className="grid grid-cols-7 border-b border-gray">
          {weekdays.map((day) => (
            <div key={day} className="py-4 text-center text-xs text-light-gray">
              {day}
            </div>
          ))}
        </div>

        {/* DNI MIESIĄCA */}
        <div className="grid grid-cols-7 h-full">
          {calendarDays.map((day, idx) => {
            const dayTasks = tasks.filter((task) =>
              isSameDay(new Date(task.due_date), day),
            );

            return (
              <div
                key={idx}
                className={`min-h-30 border-r border-b border-slate-800 p-2 transition-colors hover:bg-white/2
                  ${!isSameMonth(day, monthStart) ? "opacity-50" : ""}
                  ${isSameDay(day, new Date()) ? "bg-indigo-500/5" : ""}
                `}
              >
                <div className="flex justify-between items-center mb-2 px-1">
                  <span
                    className={`text-sm  ${isSameDay(day, new Date()) ? "text-primary" : "text-white"}`}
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
                        onClick={() => handleEditClick(task)}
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
            <div className="bg-dark-gray p-8 rounded-3xl border border-gray shadow-2xl flex flex-col items-center text-center max-w-xs mx-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(var(--primary-rgb),0.1)]">
                <svg
                  className="w-8 h-8 text-primary"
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
              <h3 className="text-lg font-bold text-white mb-2">
                Brak zadań w tym miesiącu
              </h3>
              <p className="text-light-gray text-xs leading-relaxed mb-6">
                Wygląda na to, że Twój grafik na {format(currentMonth, "MMMM")}{" "}
                jest pusty. Dodaj nowe zadania, aby zaplanować pracę.
              </p>
              <button
                onClick={handleAddNew}
                className="w-full py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-all"
              >
                Zaplanuj teraz
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Modal, który obsługuje zarówno edycję jak i dodawanie */}
      {isModalOpen && (
        <TaskModal
          taskToEdit={taskToEdit}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Calendar;
