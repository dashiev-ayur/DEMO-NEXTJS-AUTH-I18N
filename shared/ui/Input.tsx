import { FC } from "react";

interface IProps {
  [key: string]: unknown;
}

const Input: FC<IProps> = ({ ...props }) => {
  return (
    <input className="rounded-md border-1 border-gray-300 p-2" {...props} />
  );
};

export default Input;
