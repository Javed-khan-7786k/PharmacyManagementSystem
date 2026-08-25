/**
 * Sidebar — The full sidebar aside element with user panel and navigation.
 *
 * Why: Combines SidebarUserPanel + SidebarMenu into the sidebar container,
 *      and applies the responsive collapse/open classes.
 *
 * Props:
 *  - isCollapsed : desktop collapsed state
 *  - isOpen      : mobile open state
 */

import type { SidebarEntry } from "../../constants/LibrariandashboardData";
import { SidebarUserPanel } from "./SidebarUserPanel";
import { SidebarMenu } from "./SidebarMenu";

interface SidebarProps {
  isCollapsed: boolean;
  isOpen: boolean;
  userName: string;
  userRole: string;
  userAvatarUrl: string;
  menuItems: SidebarEntry[];
}

export function Sidebar({
  isCollapsed,
  isOpen,
  userName,
  userRole,
  userAvatarUrl,
  menuItems,
}: SidebarProps) {
  // Build dynamic class string to match the original CSS group-based classes
  // The original used Tailwind group classes on the wrapper. Here we apply
  // the resulting styles directly based on the state props.
  const collapseClasses = isCollapsed
    ? "w-0 overflow-hidden [&>*]:invisible"
    : "w-[230px]";

  const mobileClasses = isOpen
    ? "max-md:w-[230px] max-md:overflow-y-auto max-md:[&>*]:visible"
    : "max-md:w-0 max-md:overflow-hidden max-md:[&>*]:invisible";

  return (
    <aside
      className={`shrink-0 overflow-y-auto bg-sidebar pt-[50px] text-sidebartext transition-[width,margin-left] duration-[250ms] ease-in-out [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${collapseClasses} ${mobileClasses}`}
    >
      <SidebarUserPanel name={userName} role={userRole} avatarUrl={userAvatarUrl} />
      <SidebarMenu menuItems={menuItems} />
    </aside>
  );
}
