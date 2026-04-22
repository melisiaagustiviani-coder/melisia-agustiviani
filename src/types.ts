export type CourseCategory = 
  | "Digital Marketing" 
  | "Influencer" 
  | "Streamer" 
  | "Business Analyst" 
  | "Data Scientist" 
  | "Startup" 
  | "Remote Work";

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  price: number; // 0 for free
  instructor: string;
  image: string;
  rating: number;
  students: number;
}

export type Page = "home" | "courses" | "ours" | "details" | "payment";
