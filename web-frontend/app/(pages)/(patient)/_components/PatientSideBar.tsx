"use client";
import {
  Calendar,
  ClipboardClock,
  ClipboardList,
  FileText,
  FileUser,
  LayoutDashboard,
  LucideIcon,
  Stethoscope,
} from "lucide-react";
import Sidebar from "@/app/_layouts/Sidebar";


const PatientSideBar = () => {
  // Add path for each item
  const PATIENT_MENU: { label: string; link: string, DefaultIcon: LucideIcon, ActiveIcon: LucideIcon }[] = [
    { label: "Dashboard", link: "/", DefaultIcon: LayoutDashboard, ActiveIcon: LayoutDashboard },
    { label: "Doctors", link: "/doctors", DefaultIcon: Stethoscope, ActiveIcon: Stethoscope },
    { label: "Calendar", link: "/calendar", DefaultIcon: Calendar, ActiveIcon: Calendar },
    { label: "My Appointments", link: "/appointment", DefaultIcon: ClipboardClock, ActiveIcon: ClipboardClock },
    { label: "My Records", link: "/record", DefaultIcon: FileUser, ActiveIcon: FileUser },
  ];

  return <Sidebar menu={PATIENT_MENU} />;
};

export default PatientSideBar;
