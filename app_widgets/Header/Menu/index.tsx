import { FC, useId } from "react";
import Link from "next/link";

export interface IMenuItem {
  id: string;
  href?: string;
  render: React.ReactNode;
  isActive?: boolean;
}

const Menu: FC<{ items: IMenuItem[] }> = ({ items }) => {
  return (
    <nav
      className="
    flex flex-row items-center justify-center w-full h-auto bg-blue-500
    sm:h-12 sm:flex-col
    "
    >
      <ul
        className="
      flex flex-row items-center justify-center
      flex-wrap
      "
      >
        {items.map((item, i) => (
          <li
            key={item.id}
            className={`
              p-1 m-2 
              bg-blue-400
              sm:bg-transparent
              sm:pl-4 sm:pr-4 sm:m-0 
              sm:border-r sm:border-white 
              sm:last:border-r-0
              `}
          >
            {item.href ? (
              <Link
                href={item.href}
                className={`cursor-pointer hover:underline
                  float-left
                  sm:float-none
                  ${item.isActive ? "text-yellow-500 font-bold" : "text-white"}
                `}
              >
                {item.render}
              </Link>
            ) : (
              <span className="cursor-pointer text-white hover:underline">
                {item.render}
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
