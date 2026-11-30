import {
  PencilToSquare,
  SquareChartBar,
  Envelope,
  Gear,
  House,
  LayoutSideContentLeft,
  Magnifier,
  Person,
} from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import Link from "next/link";

export function DashboardSidebar() {
  const navItems = [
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
