import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
};

export function Card(props: CardProps) {
  return (
    <div className="w-full flex flex-col px-6 py-4 bg-white rounded-lg border border-slate-200">
      {props.children}
    </div>
  );
}
