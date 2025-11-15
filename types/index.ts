export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  qualification: string;
  profile_image?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface Question {
  id: number;
  question_id: number;
  question: string;
  options: Option[];
  comprehension?: string;
  image?: string;
  number?: number;
  answer?: number;

}

export interface Option {
  id: number;
  option: string;
  is_correct: boolean;
  image?: string;
}

export interface ExamData {
  questions_count: number;
  total_marks: number;
  total_time: number;
  time_for_each_question: number;
  mark_per_each_answer: number;
  instruction: string;
  questions: Question[];
}

export interface Answer {
  question_id: number;
  selected_option_id: number | null;
  marked_for_review: boolean;
  visited: boolean;
}

export interface ExamResult {
  exam_history_id: string;
  score: number;
  correct: number;
  wrong: number;
  not_attended: number;
  submitted_at: string;
  details: any[];
}