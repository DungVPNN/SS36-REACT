import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { setLanguage } from "../redux/languageSlice";
import type {  Language } from "../redux/languageSlice";

const LanguageSwitcher: React.FC = () => {
  const language = useSelector((state: RootState) => state.language.current);
  const dispatch = useDispatch<AppDispatch>();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setLanguage(e.target.value as Language));
  };

  return (
    <div>
      <select value={language} onChange={handleChange}>
        <option value="vi">Vietnamese</option>
        <option value="en">English</option>
      </select>

      <h2 style={{ marginTop: "10px" }}>
        {language === "vi" ? "Học viện Rikkei" : "Rikkei Academy"}
      </h2>
    </div>
  );
};

export default LanguageSwitcher;
