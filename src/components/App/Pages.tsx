import { Route, Routes } from "react-router-dom";
import { HomePage } from "../HomePage/HomePage";

export const Pages = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
};
