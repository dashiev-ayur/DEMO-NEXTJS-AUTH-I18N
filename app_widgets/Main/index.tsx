import { FC } from "react";

interface IProps {
  children: React.ReactNode;
}
const Main: FC<IProps> = ({ children }) => {
  return (
    <main
      className="
        flex flex-1 flex-col items-start justify-start 
        w-full max-w-screen-lg mx-auto 
        bg-[#fff] text-black p-4
        sm:p-16
        "
    >
      {children}
    </main>
  );
};

export default Main;
