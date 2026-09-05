"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar } from "@/components/admin/Sidebar";
import { Topbar } from "@/components/admin/Topbar";

const MenuContext = createContext<() => void>(() => {});
export function useMobileMenu() {
  return useContext(MenuContext);
}

export function AdminPageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const openMenu = useMobileMenu();
  return <Topbar title={title} subtitle={subtitle} onMenu={openMenu} />;
}

export function AdminShell({ userName, children }: { userName: string; children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--bg-app)]">
      <div className="hidden lg:block">
        <div className="fixed inset-y-0 left-0 z-20">
          <Sidebar userName={userName} />
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
            >
              <Sidebar userName={userName} onNavigate={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <MenuContext.Provider value={() => setMobileOpen(true)}>{children}</MenuContext.Provider>
      </div>
    </div>
  );
}
