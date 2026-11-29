import { Outlet } from "react-router-dom";
import { Header } from "../../widgets/header/ui/Header";

export const AppLayout = () => {
  return (
    <div>
      <div>
        <Header />
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
};
