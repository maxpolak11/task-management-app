import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { useProjects } from "../hooks/useProjects";
import { useUIStore } from "../store/useUIStore";
import ProjectSwitcher from "./ProjectSwitcher";

vi.mock("../hooks/useProjects", () => ({
  useProjects: vi.fn(),
}));

vi.mock("../store/useUIStore", () => ({
  useUIStore: vi.fn(),
}));

const setModal = vi.fn();

const useProjectsMock = vi.mocked(useProjects);
const useUIStoreMock = vi.mocked(useUIStore);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mockProjects = (projects: any[] = []) => {
  useProjectsMock.mockReturnValue({
    projects,
    isLoading: false,
    addProject: vi.fn(),
    updateProject: vi.fn(),
    deleteProject: vi.fn(),
  });
};

const mockUI = (activeProjectId: string) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  useUIStoreMock.mockImplementation((selector: any) =>
    selector({ activeProjectId }),
  );
};

it("renders active project name", () => {
  mockUI("1");
  mockProjects([{ id: "1", name: "My Project" }]);

  render(<ProjectSwitcher setModal={setModal} />);

  expect(screen.getByText("My Project")).toBeInTheDocument();
});

it('shows "Loading..." when project not found', () => {
  mockUI("999");

  render(<ProjectSwitcher setModal={setModal} />);

  expect(screen.getByText("Loading...")).toBeInTheDocument();
});

it("opens project modal on click", () => {
  mockProjects([{ id: "1", name: "My Project" }]);

  render(<ProjectSwitcher setModal={setModal} />);

  fireEvent.click(screen.getByRole("button"));

  expect(setModal).toHaveBeenCalledWith({ type: "project" });
});
