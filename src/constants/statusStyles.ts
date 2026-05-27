// Status styles mapping

export const STATUS_STYLES: Record<
  string,
  {
    label: string;
    text: string; // used in tasks page for status text and border
    dot: string;
    container: string;
  }
> = {
  todo: {
    label: "To Do",
    text: "text-primary dark:text-dark-primary",
    dot: "bg-muted dark:bg-dark-muted muted-shadow dark:dark-muted-shadow",
    container: "text-white bg-primary/70 hover:bg-primary/90",
  },

  inprogress: {
    label: "In Progress",
    text: "text-blue dark:text-dark-blue",
    dot: "bg-blue dark:bg-dark-blue blue-shadow dark:blue-dark-shadow",
    container: "text-white bg-blue/70 hover:bg-blue/90",
  },

  review: {
    label: "Review",
    text: "text-yellow dark:text-dark-yellow",
    dot: "bg-yellow dark:bg-dark-yellow yellow-shadow dark:yellow-dark-shadow",
    container: "text-white bg-yellow/70 hover:bg-yellow/90",
  },

  done: {
    label: "Done",
    text: "text-green dark:text-dark-green",
    dot: "bg-green dark:bg-dark-green green-shadow dark:green-dark-shadow",
    container: "text-white bg-green/70 hover:bg-green/90",
  },
};
