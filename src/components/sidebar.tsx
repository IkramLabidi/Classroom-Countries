import { IoMdCheckmark, IoMdHome, IoMdSettings } from "react-icons/io";
import { FaUsers, FaUserGraduate } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { SidebarItem } from "./sidebar-item";

export function Sidebar() {
  const items = [
    { icon: <IoMdHome />, title: "Home" },
    { icon: <FaUserGraduate />, title: "Grades" },
    { icon: <FaUsers />, title: "Attendance" },
    { icon: <IoMdCheckmark />, title: "Assignments" },
    { icon: <FaMessage />, title: "Messages" },
    { icon: <IoMdSettings />, title: "Settings" },
  ];
  return (
    <div className="w-full flex flex-col items-start py-2 px-4">
      <div className="w-full flex items-center justify-between">
        <div className="text-2xl font-bold">Classroom</div>
      </div>

      <div className="flex gap-y-10 mt-10 flex-col items-start gap-2">
        {items.map((item) => (
          <SidebarItem key={item.title} icon={item.icon} title={item.title} />
        ))}
      </div>
    </div>
  );
}
