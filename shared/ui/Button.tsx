import { FC } from "react";

interface IButtonProps {
  children: React.ReactNode;
  [key: string]: unknown;
}

const Button: FC<IButtonProps> = ({ children, ...props }) => {
  return (
    <button className="cursor-pointer bg-blue-500 text-white py-1 px-3 rounded-md" {...props}>
      {children}
    </button>
  );
};

export default Button;
