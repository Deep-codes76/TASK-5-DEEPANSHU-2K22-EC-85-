import React, { useState } from "react";
import { useFormBuilder } from "@/hooks/use-form-builder";
import { QuestionNode } from "@/components/QuestionNode";
import { Button } from "@/components/ui/button";
import { Reorder } from "framer-motion";
import { Plus, Save, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Question } from "@/lib/types";

export default function Builder() {
  const {
    questions,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    reorderQuestions,
    setQuestions,
  } = useFormBuilder();
  const [showPreview, setShowPreview] = useState(false);

  const resetForm = () => {
    if (confirm("Are you sure you want to clear the form?")) {
      setQuestions([]);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex items-center justify-between pb-6 border-b">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Form Builder
            </h1>
            <p className="text-muted-foreground mt-1">
              Create dynamic, hierarchical forms with conditional logic.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={resetForm}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
            <Dialog open={showPreview} onOpenChange={setShowPreview}>
              <DialogTrigger asChild>
                <Button>
                  <Save className="mr-2 h-4 w-4" />
                  Save & Preview
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle>Form Preview Structure</DialogTitle>
                </DialogHeader>
                <ScrollArea className="h-[60vh] rounded-md border p-4 bg-muted/50">
                  <pre className="text-xs font-mono">
                    {JSON.stringify(questions, null, 2)}
                  </pre>
                  {/* Visual Hierarchical View as requested */}
                  <div className="mt-8 space-y-4">
                    <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">
                      Hierarchical View
                    </h3>
                    {questions.length === 0 ? (
                      <p className="text-sm text-muted-foreground italic">No questions added.</p>
                    ) : (
                      <HierarchicalView questions={questions} />
                    )}
                  </div>
                </ScrollArea>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <main className="space-y-6">
          <Reorder.Group
            axis="y"
            values={questions}
            onReorder={reorderQuestions}
            className="space-y-4"
          >
            {questions.map((q, idx) => (
              <Reorder.Item key={q.id} value={q}>
                <QuestionNode
                  question={q}
                  numbering={`Q${idx + 1}`}
                  onUpdate={updateQuestion}
                  onDelete={deleteQuestion}
                  onAddChild={addQuestion}
                />
              </Reorder.Item>
            ))}
          </Reorder.Group>

          {questions.length === 0 && (
            <div className="text-center py-12 border-2 border-dashed rounded-lg bg-muted/10">
              <p className="text-muted-foreground mb-4">
                No questions yet. Start by adding one.
              </p>
              <Button onClick={() => addQuestion(null)}>
                <Plus className="mr-2 h-4 w-4" />
                Add First Question
              </Button>
            </div>
          )}

          {questions.length > 0 && (
            <Button
              onClick={() => addQuestion(null)}
              variant="outline"
              className="w-full border-dashed"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Parent Question
            </Button>
          )}
        </main>
      </div>
    </div>
  );
}

function HierarchicalView({ questions, level = 0, numbering = "Q" }: { questions: Question[], level?: number, numbering?: string }) {
  return (
    <div className="space-y-2">
      {questions.map((q, idx) => {
        const currentNumber = level === 0 ? `Q${idx + 1}` : `${numbering}.${idx + 1}`;
        return (
          <div key={q.id} className="text-sm">
            <div className="flex gap-2">
              <span className="font-mono font-medium text-primary shrink-0">
                {currentNumber}
              </span>
              <span className="font-medium">
                {q.text || <span className="text-muted-foreground italic">Untitled Question</span>}
              </span>
              <span className="text-xs text-muted-foreground border px-1.5 py-0.5 rounded uppercase tracking-wider h-fit">
                {q.type}
              </span>
            </div>
            {q.children.length > 0 && (
              <div className="pl-6 mt-2 border-l ml-2">
                <HierarchicalView
                  questions={q.children}
                  level={level + 1}
                  numbering={currentNumber}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
