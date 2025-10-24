import React from "react";

export const Card = ({
  className = "",
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={`rounded-2xl bg-white/5 border border-white/10 shadow-lg ${className}`}
    {...rest}
  >
    {children}
  </div>
);