import { FC } from "react";

interface IProps {
    children: React.ReactNode;
}
const InputError: FC<IProps> = ({ children }) => {
  return <p className="text-red-500 text-sm">{children}</p>;
};

export default InputError;