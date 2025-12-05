import { Link, useLocation } from "react-router-dom";
import { HomeIcon, ClipboardDocumentListIcon } from "@heroicons/react/24/outline";

const Sidebar = () => {
  const { pathname } = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/", icon: <HomeIcon className="w-5 h-5" /> },
    { name: "Tasks", path: "/tasks", icon: <ClipboardDocumentListIcon className="w-5 h-5" /> },
  ];

  return (
    <div className="h-screen w-64 bg-gray-950 text-gray-200 px-6 py-8 fixed flex flex-col border-r border-gray-800 shadow-xl">
      
      {/* Branding */}
      <div className="mb-14">
        <h1 className="text-3xl font-extrabold tracking-wide text-white drop-shadow-lg">
          TaskFlow
        </h1>
        <p className="text-sm mt-2 text-gray-500 italic">
          your personal task organizer
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 relative">
        {navItems.map((item) => {
          const active = pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`group relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all
              ${
                active
                  ? "bg-gray-800 text-white shadow-md"
                  : "text-gray-400 hover:bg-gray-800/60 hover:text-white"
              }`}
            >
              {/* Animated left accent bar */}
              <span
                className={`absolute left-0 w-1 h-full rounded-r-full transition-all
                  ${active ? "bg-green-400" : "bg-transparent group-hover:bg-gray-600"}
                `}
              ></span>

              {/* Icon */}
              <span className={`${active ? "text-green-400" : "text-gray-500 group-hover:text-gray-300"} transition`}>
                {item.icon}
              </span>

              {/* Label */}
              <span className="font-medium text-sm tracking-wide">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-10 text-gray-500 text-center text-xs border-t border-gray-800/40">
        <p>© {new Date().getFullYear()} TaskFlow</p>
        <p className="text-[10px] mt-1">
          Made by <span className="text-green-400 font-semibold">Tabish</span>
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
