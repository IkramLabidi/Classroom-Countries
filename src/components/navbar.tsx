import { RxHamburgerMenu } from "react-icons/rx";
import classroomLogo from "../assets/images/classroom-logo.png";
import { FaChevronRight } from "react-icons/fa6";

type NavbarProps = {
  toggleOpen: () => void;
};

export function Navbar(props: NavbarProps) {
  return (
    <div className="w-full px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={() => props.toggleOpen()}
          className="cursor-pointer hover:bg-slate-300 duration-300 transition-colors ease-in w-10 h-10 flex items-center justify-center rounded-full"
        >
          <RxHamburgerMenu />
        </button>

        <a href="/" className="flex items-center gap-2 group">
          <img
            src={classroomLogo}
            className="h-7 w-auto"
            alt="classroom logo"
          />
          <span className="first-letter:uppercase group-hover:text-blue-950 group-hover:underline font-regular text-slate-500">
            classroom
          </span>
        </a>

        <FaChevronRight />

        <a href="/" className="flex items-center gap-2 group">
          <span className="first-letter:uppercase group-hover:text-blue-950 group-hover:underline font-regular text-slate-500">
            Cohort React 01/25
          </span>
        </a>
      </div>
      <div>part 2</div>
    </div>
  );
}
