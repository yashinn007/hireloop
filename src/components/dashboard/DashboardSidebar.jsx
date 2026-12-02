import {
  PencilToSquare,
  SquareChartBar,
  House,
  LayoutSideContentLeft,
  Person,
} from "@gravity-ui/icons";
import {
  FiGrid,
  FiSearch,
  FiBookmark,
  FiFileText,
  FiCreditCard,
  FiSettings,
  FiUsers,
  FiLayers,
  FiBriefcase,
} from "react-icons/fi";
import { Button, Drawer } from "@heroui/react";
import Link from "next/link";
import { getUserSession } from "@/lib/core/session";

export async function DashboardSidebar() {
  const user = await getUserSession();

  const recruiterNavLink = [
    { icon: House, href: "/dashboard/recruiter", label: "Home" },
    { icon: SquareChartBar, href: "/dashboard/recruiter/jobs", label: "Jobs" },
    {
      icon: PencilToSquare,
      href: "/dashboard/recruiter/jobs/new",
      label: "Create A Job",
    },
    {
      icon: Person,
      href: "/dashboard/recruiter/company",
      label: "Company Profile",
    },
    // { icon: Envelope, label: "Messages" },
    // { icon: Gear, label: "Settings" },
  ];

  const seekerNavLinks = [
    {
      icon: FiGrid,
      href: "/dashboard/seeker",
      label: "Dashboard",
    },
    {
      icon: FiSearch,
      href: "/dashboard/seeker/jobs",
      label: "Jobs",
    },
    {
      icon: FiBookmark,
      href: "/dashboard/seeker/saved-jobs",
      label: "Saved Jobs",
    },
    {
      icon: FiFileText,
      href: "/dashboard/seeker/applications",
      label: "Applications",
    },
    {
      icon: FiCreditCard,
      href: "/dashboard/seeker/billing",
      label: "Billing",
    },
    {
      icon: FiSettings,
      href: "/settings",
      label: "Settings",
    },
  ];

  const adminNavLinks = [
    { icon: FiGrid, href: "/dashboard/admin", label: "Dashboard" },
    { icon: FiUsers, href: "/dashboard/admin/users", label: "Users" },
    { icon: FiLayers, href: "/dashboard/admin/companies", label: "Companies" },
    { icon: FiBriefcase, href: "/dashboard/admin/jobs", label: "Jobs" },
    {
      icon: FiCreditCard,
      href: "/dashboard/admin/payments",
      label: "Payments",
    },
    { icon: FiSettings, href: "/dashboard/admin/settings", label: "Settings" },
  ];

  const navLinksMap = {
    seeker: seekerNavLinks,
    recruiter: recruiterNavLink,
    admin: adminNavLinks,
  };

  const navItems = navLinksMap[user?.role || "seeker"];

  const navContent = (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => (
        <Link
          key={item.label}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
          href={item.href}
        >
          <item.icon className="size-5 text-muted" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r boarder-default p-4 lg:block ">
        {navContent}
      </aside>
      <Drawer>
        <Button variant="secondary" className="lg:hidden">
          <LayoutSideContentLeft></LayoutSideContentLeft>
          Sidebar
        </Button>
        <Drawer.Backdrop>
          <Drawer.Content placement="left">
            <Drawer.Dialog>
              <Drawer.CloseTrigger />
              <Drawer.Header>
                <Drawer.Heading>Navigation</Drawer.Heading>
              </Drawer.Header>
              <Drawer.Body>{navContent}</Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}
