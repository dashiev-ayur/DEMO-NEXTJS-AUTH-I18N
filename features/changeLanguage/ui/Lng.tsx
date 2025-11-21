"use client";
import { FC, useCallback } from "react";
import useLng, { Language } from "@/models/Language/store/useLng";

interface IProps {
  to: Language;
}
const Lng: FC<IProps> = ({ to }) => {
  const { setLng, lng } = useLng();

  const handleEn = useCallback(() => {
    setLng(to);
  }, [setLng, to]);

  return (
    <a
      onClick={handleEn}
      className={`cursor-pointer ${lng === to ? "text-pink-700 font-bold" : ""}`}
    >
      {to.toUpperCase()}
    </a>
  );
};

export default Lng;
