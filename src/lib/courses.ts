import { supabase } from "@/lib/supabase";

export interface CourseCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
}

export interface Trainer {
  id: string;
  full_name: string;
  title: string | null;
  bio: string | null;
  country: string | null;
  avatar_url: string | null;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  outcomes: string[];
  requirements: string[];
  category_id: string | null;
  trainer_id: string | null;
  thumbnail_url: string | null;
  duration_hours: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  price_kes: number;
  language: string;
  is_featured: boolean;
  is_published: boolean;
  rating: number;
  students_count: number;
  course_categories?: CourseCategory | null;
  trainers?: Trainer | null;
}

export async function fetchCategories(): Promise<CourseCategory[]> {
  const { data, error } = await supabase
    .from("course_categories")
    .select("*")
    .order("name");
  if (error) throw error;
  return data ?? [];
}

export async function fetchCourses(): Promise<Course[]> {
  const { data, error } = await supabase
    .from("courses")
    .select("*, course_categories(id, name, slug, description, icon), trainers(id, full_name, title, bio, country, avatar_url)")
    .eq("is_published", true)
    .order("is_featured", { ascending: false })
    .order("students_count", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchCourseBySlug(slug: string): Promise<Course | null> {
  const { data, error } = await supabase
    .from("courses")
    .select("*, course_categories(id, name, slug, description, icon), trainers(id, full_name, title, bio, country, avatar_url)")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error) throw error;
  return data ?? null;
}
