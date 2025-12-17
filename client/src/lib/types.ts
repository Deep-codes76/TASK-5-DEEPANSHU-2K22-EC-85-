export type QuestionType = 'short' | 'boolean';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
   answer?: boolean;
  children: Question[];
}

export interface FormState {
  questions: Question[];
}
