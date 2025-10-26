'use client'

import SvgIcon from "@/app/_components/SvgIcon";
import Sidebar from "@/app/_layouts/Sidebar";
import { Calendar, ChartLine, ClipboardClock, LayoutDashboard, LucideIcon, Pill, ShoppingCart, Stethoscope, UserRoundPlus } from "lucide-react";
import { JSX } from "react";

const StaffSideBar = () => {
  const staffMenu: { label: string; link: string, DefaultIcon: LucideIcon, ActiveIcon: LucideIcon,subMenu?: { label: string; link: string; Icon?: LucideIcon }[]; }[] = [
    { label: "Dashboard", link: "/staff/dashboard", DefaultIcon: LayoutDashboard, ActiveIcon: LayoutDashboard },
    { label: "Appointments", link: "/staff/appointment", DefaultIcon: ClipboardClock, ActiveIcon: ClipboardClock },
    { label: "Patients", link: "/staff/patient", DefaultIcon: UserRoundPlus, ActiveIcon: UserRoundPlus },
    { label: "Calendar", link: "/staff/calendar", DefaultIcon: Calendar, ActiveIcon: Calendar },
     {
      label: "POS",
      link: "/staff/pos",
      DefaultIcon: ShoppingCart,
      ActiveIcon: ShoppingCart,
      subMenu: [
        { label: "Pharmacy", link: "/staff/pos/pharmacy", Icon: Pill },
        { label: "Consultation", link: "/staff/pos/consultation", Icon: Stethoscope },
      ],
    },
    { label: "Medicine Inventory", link: "/staff/inventory", DefaultIcon: Pill, ActiveIcon: Pill },
    { label: "Reports", link: "/staff/reports", DefaultIcon: ChartLine, ActiveIcon: ChartLine },
  ];

  return <Sidebar menu={staffMenu} />;
};

export default StaffSideBar;
