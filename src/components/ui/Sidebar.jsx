"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { PanelLeftIcon } from "lucide-react";

import { useIsMobile } from "./use-mobile";
import { cn } from "./utils";
import { Button } from "./button";
import { Input } from "./input";
import { Separator } from "./separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./sheet";
import { Skeleton } from "./skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

const SidebarContext = React.createContext(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open],
  );

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          data-slot="sidebar-wrapper"
          style={{
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          }}
          className={cn(
            "group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full",
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden"
          style={{
            "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
          }}
          side={side}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          {children}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      data-slot="sidebar"
      data-state={state}
      data-variant={variant}
      data-side={side}
      className={cn(
        "group/sidebar bg-sidebar text-sidebar-foreground relative flex h-full flex-col",
        variant === "floating" &&
          "border-border data-[side=left]:border-r data-[side=right]:border-l",
        variant === "inset" && "data-[side=left]:border-r data-[side=right]:border-l",
        collapsible === "icon" &&
          "transition-width w-(--sidebar-width) data-[state=collapsed]:w-(--sidebar-width-icon) data-[state=collapsed]:group-data-[variant=floating]/sidebar-wrapper:*:opacity-0",
        collapsible === "offcanvas" &&
          "transition-transform w-(--sidebar-width) data-[side=left]:data-[state=collapsed]:-translate-x-full data-[side=right]:data-[state=collapsed]:translate-x-full data-[state=collapsed]:group-data-[variant=floating]/sidebar-wrapper:*:opacity-0",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function SidebarToggle({
  asChild,
  className,
  ...props
}) {
  const { isMobile, state, toggleSidebar } = useSidebar();
  const Comp = asChild ? Slot : Button;

  if (isMobile) return null;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Comp
          data-slot="sidebar-toggle"
          variant="ghost"
          size="icon"
          className={cn(
            "data-[side=right]:rotate-180 text-sidebar-foreground absolute right-0 top-4 z-20 translate-x-1/2 rounded-full border shadow-sm data-[state=expanded]:data-[side=left]:-translate-x-1/2 [&_svg:not([class*='size-'])]:size-4",
            className,
          )}
          onClick={toggleSidebar}
          {...props}
        >
          <PanelLeftIcon />
          <span className="sr-only">Toggle Sidebar</span>
        </Comp>
      </TooltipTrigger>
      <TooltipContent
        side="right"
        className="bg-sidebar text-sidebar-foreground"
      >
        Toggle Sidebar
        <div className="text-muted-foreground text-[0.6rem] font-mono">⌘B</div>
      </TooltipContent>
    </Tooltip>
  );
}

function SidebarContent({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn("flex flex-1 flex-col gap-4 p-4", className)}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("flex h-14 items-center px-4", className)}
      {...props}
    />
  );
}

function SidebarFooter({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("flex h-14 items-center px-4", className)}
      {...props}
    />
  );
}

function SidebarNav({ className, ...props }) {
  return (
    <nav
      data-slot="sidebar-nav"
      className={cn(
        "text-sidebar-foreground/60 flex flex-1 flex-col gap-1",
        className,
      )}
      {...props}
    />
  );
}

function SidebarNavHeader({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-nav-header"
      className={cn("flex items-center gap-2 px-4 py-2", className)}
      {...props}
    />
  );
}

function SidebarNavHeaderTitle({ className, ...props }) {
  const { state } = useSidebar();

  return (
    <h4
      data-slot="sidebar-nav-header-title"
      data-state={state}
      className={cn(
        "text-sidebar-foreground text-sm font-semibold",
        state === "collapsed" && "sr-only",
        className,
      )}
      {...props}
    />
  );
}

function SidebarNavLink({
  asChild,
  className,
  active,
  ...props
}) {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      data-slot="sidebar-nav-link"
      data-active={active}
      className={cn(
        "focus:bg-sidebar-button/80 hover:bg-sidebar-button/80 text-sidebar-foreground/80 data-[active=true]:bg-sidebar-button data-[active=true]:text-sidebar-foreground group relative flex h-9 cursor-pointer items-center gap-2 rounded-md px-4 text-sm font-medium transition-[background,color]",
        className,
      )}
      {...props}
    />
  );
}

function SidebarNavLinkIcon({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-nav-link-icon"
      className={cn(
        "text-sidebar-button-foreground/50 group-hover:text-sidebar-button-foreground group-data-[active=true]:text-sidebar-button-foreground [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function SidebarNavLinkTitle({ className, ...props }) {
  const { state } = useSidebar();

  return (
    <span
      data-slot="sidebar-nav-link-title"
      data-state={state}
      className={cn(state === "collapsed" && "sr-only", className)}
      {...props}
    />
  );
}

function SidebarNavLinkBadge({ className, ...props }) {
  const { state } = useSidebar();

  return (
    <span
      data-slot="sidebar-nav-link-badge"
      data-state={state}
      className={cn(
        "bg-sidebar-button/30 text-sidebar-button-foreground/60 group-hover:text-sidebar-button-foreground/80 group-data-[active=true]:text-sidebar-button-foreground ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium",
        state === "collapsed" && "sr-only",
        className,
      )}
      {...props}
    />
  );
}

function SidebarSearch({ className, ...props }) {
  const { state } = useSidebar();
  return (
    <div
      data-slot="sidebar-search"
      data-state={state}
      className={cn(
        "group flex items-center gap-2 px-4",
        state === "collapsed" && "px-2",
        className,
      )}
    >
      <Input
        data-slot="sidebar-search-input"
        type="search"
        placeholder="Search"
        className="text-sidebar-foreground placeholder:text-sidebar-foreground/60 bg-sidebar-button/50 focus:bg-sidebar-button h-9 w-full px-3"
        {...props}
      />
      <kbd className="text-sidebar-foreground/60 hidden rounded bg-transparent px-1.5 font-mono text-[0.625rem] font-medium group-data-[state=expanded]:inline-block">
        ⌘K
      </kbd>
    </div>
  );
}

function SidebarSeparator({ className, ...props }) {
  return (
    <Separator
      data-slot="sidebar-separator"
      className={cn("bg-sidebar-button/20 -mx-4", className)}
      {...props}
    />
  );
}

function SidebarSkeleton({ className, ...props }) {
  return (
    <Skeleton
      data-slot="sidebar-skeleton"
      className={cn("bg-sidebar-button/20", className)}
      {...props}
    />
  );
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarNav,
  SidebarNavHeader,
  SidebarNavHeaderTitle,
  SidebarNavLink,
  SidebarNavLinkBadge,
  SidebarNavLinkIcon,
  SidebarNavLinkTitle,
  SidebarProvider,
  SidebarSearch,
  SidebarSeparator,
  SidebarSkeleton,
  SidebarToggle,
};