import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick: () => void;
};

export function Button({ children, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex rounded-full bg-blue-700 text-white px-4 py-2">
      {children}
    </button>
  );
}
