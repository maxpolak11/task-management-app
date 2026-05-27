import { BarChart2 } from "lucide-react";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import { type openTaskModalContext } from "../../context/AppDataProvider";
import Button from "../../ui/Button";
import { QuickStartModal } from "./QuickStartModal";

export default function EmptyDashboard() {
  const [isQuickStartOpen, setIsQuickStartOpen] = useState(false);
  const { openTaskModal } = useOutletContext<openTaskModalContext>();

  return (
    <div className="flex w-full h-full items-center justify-center">
      <div className="p-6 space-y-8">
        <div className="card empty rounded-3xl p-12 flex flex-col">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-dark/20 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-12">
              <BarChart2 className="primary-text" size={40} />
            </div>
            <h2 className="mb-2">Your dashboard is ready</h2>
            <p className="muted mb-8 max-w-md">
              Project statistics and insights will appear here. Take the first
              step by setting up your workspace or creating a task.
            </p>
            <Button
              variant="primary"
              text="Get Started"
              onClick={() => setIsQuickStartOpen(true)}
            />
            <QuickStartModal
              isOpen={isQuickStartOpen}
              onClose={() => setIsQuickStartOpen(false)}
              onCreateTask={() => {
                setIsQuickStartOpen(false); // close
                openTaskModal(); // open new task
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
