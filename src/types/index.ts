// Teen Academy - Database Types

export type UserRole = "adolescente" | "padre";
export type ModuleType = "leccion" | "quiz" | "memoria" | "ejercicio";
export type SubscriptionPlan = "mensual" | "anual";
export type SubscriptionStatus = "trialing" | "active" | "canceled" | "expired";

export type Profile = {
  id: string;
  role: UserRole;
  first_name: string;
  last_name: string;
  avatar_url: string | null;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type Route = {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type Course = {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type RouteCourse = {
  id: string;
  route_id: string;
  course_id: string;
  order: number;
  created_at: string;
};

export type Module = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  content: string | null;
  type: ModuleType;
  order: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type UserModuleProgress = {
  id: string;
  user_id: string;
  module_id: string;
  completed: boolean;
  completed_at: string | null;
  score: number | null;
  created_at: string;
  updated_at: string;
};

export type Subscription = {
  id: string;
  user_id: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  trial_start: string;
  trial_end: string;
  current_period_start: string | null;
  current_period_end: string | null;
  canceled_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};
