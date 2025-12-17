import React from "react";
import { Question } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, CornerDownRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface QuestionNodeProps {
  question: Question;
  numbering: string;
  onUpdate: (id: string, updates: Partial<Question>) => void;
  onDelete: (id: string) => void;
  onAddChild: (parentId: string) => void;
  depth?: number;
}

export function QuestionNode({
  question,
  numbering,
  onUpdate,
  onDelete,
  onAddChild,
  depth = 0,
}: QuestionNodeProps) {
  return (
    <div className="flex flex-col gap-2">
      <Card className="border-l-4 border-l-primary/50 relative overflow-hidden group transition-all hover:border-l-primary">
        <CardContent className="p-4 flex items-start gap-4">
          <div className="pt-2.5 font-mono text-sm font-medium text-muted-foreground w-12 shrink-0">
            {numbering}
          </div>

          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Input
                value={question.text}
                onChange={(e) => onUpdate(question.id, { text: e.target.value })}
                placeholder="Enter your question here..."
                className="font-medium"
                data-testid={`input-question-${question.id}`}
              />

              <Select
                value={question.type}
                onValueChange={(value: any) =>
                  onUpdate(question.id, { type: value })
                }
              >
                <SelectTrigger className="w-[140px]" data-testid={`select-type-${question.id}`}>
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="short">Short Answer</SelectItem>
                  <SelectItem value="boolean">True/False</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(question.id)}
                className="text-muted-foreground hover:text-destructive transition-colors"
                data-testid={`btn-delete-${question.id}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {question.type === "boolean" && (
  <div className="flex flex-col gap-2">

    {/* True / False selection */}
    <div className="flex items-center gap-4">
      <span className="text-xs font-medium text-muted-foreground">
        Mark answer:
      </span>

      <label className="flex items-center gap-1 text-sm">
        <input
          type="radio"
          name={`answer-${question.id}`}
          checked={question.answer === true}
          onChange={() =>
            onUpdate(question.id, { answer: true })
          }
        />
        True
      </label>

      <label className="flex items-center gap-1 text-sm">
        <input
          type="radio"
          name={`answer-${question.id}`}
          checked={question.answer === false}
          onChange={() =>
            onUpdate(question.id, { answer: false })
          }
        />
        False
      </label>
    </div>

    {/* Show add-child button ONLY if answer is TRUE */}
    {question.answer === true && (
      <div className="flex items-center gap-2">
        <div className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
          Condition: If Answer is True
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onAddChild(question.id)}
          className="h-7 text-xs gap-1"
          data-testid={`btn-add-child-${question.id}`}
        >
          <Plus className="h-3 w-3" />
          Add Follow-up Question
        </Button>
      </div>
    )}
  </div>
)}

          </div>
        </CardContent>
      </Card>

      <AnimatePresence>
        {question.children.length > 0 &&
  question.type === "boolean" &&
  question.answer === true && (

          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="pl-8 md:pl-12 flex flex-col gap-2 border-l border-border/50 ml-4 md:ml-6"
          >
            {question.children.map((child, idx) => (
              <QuestionNode
                key={child.id}
                question={child}
                numbering={`${numbering}.${idx + 1}`}
                onUpdate={onUpdate}
                onDelete={onDelete}
                onAddChild={onAddChild}
                depth={depth + 1}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}




















