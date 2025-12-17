import { useState, useEffect, useCallback } from 'react';
import { Question } from '@/lib/types';

const STORAGE_KEY = 'form-builder-state';

export function useFormBuilder() {
  const [questions, setQuestions] = useState<Question[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Failed to parse stored questions", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  }, [questions]);

  // Helper to generate IDs
  const generateId = () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  };

  const addQuestion = useCallback((parentId: string | null = null) => {
    const newQuestion: Question = {
      id: generateId(),
      text: '',
      type: 'short',
      children: [],
    };

    setQuestions((prev) => {
      if (!parentId) {
        return [...prev, newQuestion];
      }

      const updateChildren = (items: Question[]): Question[] => {
        return items.map((item) => {
          if (item.id === parentId) {
            return { ...item, children: [...item.children, newQuestion] };
          }
          return { ...item, children: updateChildren(item.children) };
        });
      };

      return updateChildren(prev);
    });
  }, []);

  const updateQuestion = useCallback((id: string, updates: Partial<Question>) => {
    setQuestions((prev) => {
      const updateRecursive = (items: Question[]): Question[] => {
        return items.map((item) => {
          if (item.id === id) {
            // If changing type to non-boolean, maybe we should warn or clear children?
            // For now, let's keep children but they won't be accessible in UI if we hide the button.
            // But strictly, if we change type, we might want to clear children if the logic implies children depend on specific type.
            // The prompt says "If a True/False question is selected... show an option".
            // It doesn't explicitly say "Delete children if type changes". I'll leave them to preserve data.
            return { ...item, ...updates };
          }
          return { ...item, children: updateRecursive(item.children) };
        });
      };
      return updateRecursive(prev);
    });
  }, []);

  const deleteQuestion = useCallback((id: string) => {
    setQuestions((prev) => {
      const deleteRecursive = (items: Question[]): Question[] => {
        return items
          .filter((item) => item.id !== id)
          .map((item) => ({
            ...item,
            children: deleteRecursive(item.children),
          }));
      };
      return deleteRecursive(prev);
    });
  }, []);

  const reorderQuestions = useCallback((newOrder: Question[]) => {
    setQuestions(newOrder);
  }, []);

  return {
    questions,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    reorderQuestions,
    setQuestions // exposed for deep reordering if needed
  };
}
