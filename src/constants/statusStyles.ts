// Status styles mapping
export const STATUS_STYLES: Record<
  string,
  { label: string; text: string; dot: string; container: string }
> = {
  todo: {
    label: "To Do",
    text: "text-white",
    dot: "bg-gray",
    container: "text-white bg-primary/70 hover:bg-primary/90",
  },
  inprogress: {
    label: "In Progress",
    text: "text-blue",
    dot: "bg-blue",
    container: "text-white bg-blue/70 hover:bg-blue/90",
  },
  review: {
    label: "Review",
    text: "text-yellow",
    dot: "bg-yellow",
    container: "text-white bg-yellow/70 hover:bg-yellow/90",
  },
  done: {
    label: "Done",
    text: "text-green",
    dot: "bg-green",
    container: "text-white bg-green/70 hover:bg-green/90",
  },
};
