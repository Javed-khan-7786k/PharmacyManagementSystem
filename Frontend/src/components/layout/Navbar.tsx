/**
 * Navbar — Top navigation bar with brand, toggle, icons, and user menu.
 *
 * Why: The navbar is a complex section with brand, sidebar toggle, notification
 *      icons, and user dropdown. It needs its own component for clarity.
 *
 * Props:
 *  - onToggleSidebar: callback when the hamburger is clicked
 *  - userName       : display name for the user menu
 *  - userAvatarUrl  : avatar URL for the user menu
 */

import { NavbarIconLink } from "../ui/NavbarIconLink";
import { NavbarUserMenu } from "./NavbarUserMenu";
import { LanguageDropdown } from "./LanguageDropdown";
import { NavbarEnquiryMenu } from "./NavbarEnquiryMenu";
import { Icon } from "../ui/Icon";
import { authService } from "../../services/authService";

interface NavbarProps {
  onToggleSidebar: () => void;
  userName: string;
  userAvatarUrl: string;
  userRole?: string;
}

export function Navbar({ onToggleSidebar, userName, userAvatarUrl, userRole }: NavbarProps) {
  const currentRole = userRole || authService.getUserRole() || "";
  const isReceptionistOrAdmin =
    currentRole.toLowerCase() === "receptionist" || currentRole.toLowerCase() === "admin";

  return (
    <div className="sticky top-0 z-[100] flex h-[50px] flex-1 items-center bg-white shadow-[0_1px_2px_rgba(0,0,0,.04)]">
      {/* Brand */}
      <div className="fixed left-0 top-0 z-[120] h-[50px] w-[230px] border-b border-brdr bg-white pl-[15px] text-[18px] font-semibold leading-[50px] text-dark">
        iNiLabs School
      </div>

      {/* Sidebar Toggle */}
      <button
        type="button"
        aria-label="Toggle sidebar"
        aria-expanded="true"
        onClick={onToggleSidebar}
        className="fixed left-[230px] top-0 z-[130] h-[50px] cursor-pointer border-0 bg-transparent px-[15px] text-[18px] leading-[50px] text-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
      >
        <Icon name="fa-bars" className="text-[18px]" />
      </button>

      {/* Right Icons */}
      <div className="ml-auto flex items-center pr-[15px] max-md:pr-[5px]">
        <NavbarIconLink icon="fa-globe" href="#" hiddenOnMobile />
        <NavbarIconLink
          icon="fa-bell"
          href="/dashboard/announcement/notice"
          badgeCount={18}
          badgeColor="bg-badgered"
          hiddenOnMobile
        />
        
        {isReceptionistOrAdmin && <NavbarEnquiryMenu />}

        <div className="max-md:hidden">
          <LanguageDropdown />
        </div>
        <NavbarUserMenu name={userName} avatarUrl={userAvatarUrl} />
      </div>
    </div>
  );
}
