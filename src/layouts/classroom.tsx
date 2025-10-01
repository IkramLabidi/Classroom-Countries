import { Navbar } from "../components/navbar";
import { Link, Outlet } from "react-router";
import { Sidebar } from "../components/sidebar";
import { useState } from "react";

export function ClassroomLayout() {
  const [isOpen, setIsOpen] = useState(true);

  console.log(isOpen);

  return (
    <div className="w-screen h-screen bg-slate-100 flex flex-col">
      <div className="w-full">
        <Navbar
          toggleOpen={() => {
            setIsOpen(!isOpen);
          }}
        />
      </div>
      <div className="flex w-full">
        {isOpen && (
          <div>
            <Sidebar />
          </div>
        )}

        {/* <div className={`w-1/5 ${isOpen ? "block" : "hidden"}`}>
          <Sidebar />
        </div> */}
        <div className="w-4/5 flex items-start gap-4 flex-col">
          <div className="flex items-center gap-4">
            <Link className="hover:underline" to="/">
              stream
            </Link>
            <Link to="/classwork">classwork</Link>
            <Link to="/people">people</Link>
            <Link to="/grades">grades</Link>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
