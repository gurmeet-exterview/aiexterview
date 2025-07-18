"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { twMerge } from "tailwind-merge"
import clsx from "clsx"
import { AlignJustify } from "lucide-react"

const cn = (...args: any[]) => {
  return twMerge(clsx(args))
}

interface DraggableListProps {
  items: Array<{
    id: string;
    content: React.ReactNode;
  }>;
  onChange?: (items: Array<{ id: string; content: React.ReactNode }>) => void;
  className?: string;
}

export function DraggableList({ items, onChange, className }: DraggableListProps) {
  const [localItems, setItems] = useState(items);
  const [draggedItem, setDraggedItem] = useState<{ id: string; content: React.ReactNode } | null>(null);
  const [dragOverItemId, setDragOverItemId] = useState<string | null>(null);

  useEffect(() => {
    setItems(items);
  }, [items]);

  const handleDragStart = (item: { id: string; content: React.ReactNode }) => {
    setDraggedItem(item);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    setDragOverItemId(id);
  };

  const handleDragEnd = () => {
    if (!draggedItem || !dragOverItemId) return;
    
    const draggedIndex = localItems.findIndex(item => item.id === draggedItem.id);
    const dropIndex = localItems.findIndex(item => item.id === dragOverItemId);
    
    const newItems = [...localItems];
    newItems.splice(draggedIndex, 1);
    newItems.splice(dropIndex, 0, draggedItem);
    
    setItems(newItems);
    onChange?.(newItems);
    setDraggedItem(null);
    setDragOverItemId(null);
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <AnimatePresence mode="popLayout">
        {localItems.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            draggable
            onDragStart={() => handleDragStart(item)}
            onDragOver={(e) => handleDragOver(e, item.id)}
            onDragEnd={handleDragEnd}
            className={cn(
              "cursor-grab rounded-lg border bg-secondary/50 border-primary/10 p-4 shadow-xs transition-colors",
              dragOverItemId === item.id && "border-primary"
            )}
          >
            {item.content}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export const DraggableItem: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <AlignJustify className="h-4 w-4 text-gray-400" />
      {children}
    </div>
  )
}
