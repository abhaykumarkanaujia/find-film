"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSearch } from "@/hooks";

interface SearchInputProps {
  auto?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  name?: string;
  type?: string;
  placeholder?: string;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  auto = true,
  value,
  onChange,
  onKeyDown,
  name = "q",
  type = "text",
  placeholder = "Search...",
  className,
}) => {
  const [expanded, setExpanded] = useState(false);
  const { term, handleChange, handleKeyDown, clearSearch } = useSearch(auto);

  const handleToggle = () => setExpanded((prev) => !prev);

  return (
    <div className="relative flex items-center">
      {!expanded && (
        <Button
          size="icon"
          variant="ghost"
          onClick={handleToggle}
          className="text-muted-foreground"
        >
          <Search className="size-5" />
        </Button>
      )}

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 240, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="relative flex items-center"
          >
            <Search className="absolute left-3 size-4 text-muted-foreground" />
            <Input
              autoFocus
              name={name}
              type={type}
              value={value ?? term}
              onChange={onChange ?? handleChange}
              onKeyDown={onKeyDown ?? handleKeyDown}
              placeholder={placeholder}
              className={cn("pl-10 pr-8 h-9 text-sm w-full", className)}
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-0 hover:bg-transparent"
              onClick={() => {
                clearSearch();
                handleToggle();
              }}
            >
              <X className="size-3" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
