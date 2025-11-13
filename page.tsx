import Home from "../page"; 
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Smart Weekly Planner",
  description: "Plan your week with drag-and-drop tasks!",
  openGraph: {
    title: "Smart Weekly Planner",
    description: "Plan your week efficiently with drag-and-drop tasks!",
    images: ["/og-image.png"], 
    type: "website",
  },
};

export default function CalendarPage() {
  
  const initialTasks = {};

  return <Home />; 
}
