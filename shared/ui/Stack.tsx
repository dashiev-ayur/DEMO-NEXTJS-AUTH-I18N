import { FC } from "react";

interface IStackProps {
  children: React.ReactNode;
  direction?: "row" | "col";
  [key: string]: unknown;
}

const Stack: FC<IStackProps> = ({ children, direction = "col", ...props }) => {
  return (
    <div
      className={`flex w-full flex-${direction} justify-start items-start gap-2 p-2`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Stack;
