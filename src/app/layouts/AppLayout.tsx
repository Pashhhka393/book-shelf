import { Outlet } from "react-router-dom";
import { Header } from "../../widgets/header/ui/Header";

export const AppLayout = () => {
  return (
    <div>
      <div>
        <Header />
      </div>
      <div className="mx-auto mt-6 w-full max-w-6xl px-4">
        <Outlet />
      </div>
    </div>
  );
};
