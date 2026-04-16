import React, { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hoverable = false,
}) => {
  const hoverStyles = hoverable
    ? "transition-all duration-500 hover:scale-[1.01] hover:bg-surface-hover/50 hover:glow-primary hover:border-primary/30"
    : "";

  return (
    <div
      className={`glass rounded-3xl overflow-hidden shadow-2xl border border-white/5 ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
};
