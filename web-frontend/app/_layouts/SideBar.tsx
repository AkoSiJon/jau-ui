"use client";

/* NEXT */
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* COMPONENTS */
import {
  LucideIcon,
  PanelLeftClose,
  PanelRightOpen,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

/* STORE */
import { useSidebarStore } from "@/app/_stores/useSidebarStore";

import { useState } from "react";

interface SubMenuItem {
  label: string;
  link: string;
  Icon?: LucideIcon;
}

interface MenuItem {
  label: string;
  link: string;
  DefaultIcon: LucideIcon;
  ActiveIcon: LucideIcon;
  subMenu?: SubMenuItem[];
}

interface Props {
  menu: MenuItem[];
}

const Sidebar = ({ menu }: Props) => {
  const setOpenSidebar = useSidebarStore((state) => state.setOpenSidebar);
  const is_sidebar_open = useSidebarStore((state) => state.is_sidebar_open);
  const pathname = usePathname();

  const [openSub, setOpenSub] = useState<string | null>(null);

  return (
    <nav
      className={`bg-teal-700 fixed left-0 z-40 flex h-full flex-col gap-[8px] transition-all duration-500 overflow-y-auto shadow-lg ${
        is_sidebar_open ? "w-[200px]" : "w-[55px]"
      }`}
    >
      {/* HEADER */}
      <div
        className={`flex p-[12px] ${
          is_sidebar_open ? "justify-between" : "!justify-center"
        }`}
      >
        <Image
          alt="JAU Logo"
          src="/jau_logo.png"
          width={126}
          height={35}
          className={`h-[35px] transition-all duration-300 ${
            is_sidebar_open ? "opacity-100" : "opacity-0 w-0"
          }`}
        />
        <button
          type="button"
          className="cursor-pointer text-white"
          onClick={() => setOpenSidebar(!is_sidebar_open)}
        >
          {is_sidebar_open ? (
            <PanelLeftClose className="text-white" />
          ) : (
            <PanelRightOpen className="text-white" />
          )}
        </button>
      </div>

      {/* MAIN MENU */}
      <ul className="flex flex-col gap-[4px]">
        {menu.map((link, index) => {
          const is_active = pathname === link.link;
          const is_sub_open = openSub === link.label;

          return (
            <li key={index} className="relative">
              {/* MAIN BUTTON */}
              {link.subMenu ? (
                <button
                  onClick={() => setOpenSub(is_sub_open ? null : link.label)}
                  className={`group flex items-center w-full h-[42px] pl-[12px] text-left text-white hover:bg-teal-600 border-r-4 border-transparent transition-all ${
                    is_active ? "bg-teal-800 border-r-teal-300" : ""
                  }`}
                >
                  <link.DefaultIcon
                    className={`shrink-0 text-white ${
                      is_active ? "text-white" : ""
                    }`}
                  />
                  <span
                    className={`transition-all duration-300 text-white overflow-hidden whitespace-nowrap ${
                      is_sidebar_open ? "opacity-100 ml-2" : "opacity-0 w-0"
                    }`}
                  >
                    {link.label}
                  </span>

                  {is_sidebar_open && (
                    <span className="ml-auto pr-2">
                      {is_sub_open ? (
                        <ChevronDown size={16} className="text-white" />
                      ) : (
                        <ChevronRight size={16} className="text-white" />
                      )}
                    </span>
                  )}
                </button>
              ) : (
                <Link
                  href={link.link}
                  className={`group flex items-center w-full h-[42px] pl-[12px] text-left text-white hover:bg-teal-600 border-r-4 border-transparent transition-all ${
                    is_active ? "bg-teal-800 border-r-teal-300" : ""
                  }`}
                >
                  <link.DefaultIcon
                    className={`shrink-0 text-white ${
                      is_active ? "text-white" : ""
                    }`}
                  />
                  <span
                    className={`transition-all duration-300 text-white overflow-hidden whitespace-nowrap ${
                      is_sidebar_open ? "opacity-100 ml-2" : "opacity-0 w-0"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              )}

              {/* SUBMENU */}
              {link.subMenu && is_sub_open && is_sidebar_open && (
                <ul className="ml-[32px] mt-[4px] flex flex-col gap-[4px]">
                  {link.subMenu.map((sub, subIndex) => {
                    const is_sub_active =
                      pathname === sub.link || pathname.startsWith(sub.link);

                    return (
                      <li
                        key={subIndex}
                        className={`hover:bg-teal-600 border-r-4 border-transparent transition-all ${
                          is_sub_active ? "bg-teal-800 border-r-teal-300" : ""
                        }`}
                      >
                        <Link
                          href={sub.link}
                          className="flex items-center gap-[6px] pl-[8px] pr-[12px] h-[36px] text-sm text-white"
                        >
                          {sub.Icon && (
                            <sub.Icon
                              size={14}
                              className="text-white shrink-0"
                            />
                          )}
                          {sub.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Sidebar;
