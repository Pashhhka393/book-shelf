import { Library } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Garland } from "./Garland";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-emerald-50 text-emerald-700"
      : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
  }`;

export const Header = () => {
  return (
    <header className="border-b border-stone-200 bg-white">
      <Garland />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold text-stone-900"
        >
          <Library className="h-5 w-5 text-emerald-700" />
          Полка
        </Link>

        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Поиск
          </NavLink>
          <NavLink to="/shelf" className={linkClass}>
            Моя полка
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
