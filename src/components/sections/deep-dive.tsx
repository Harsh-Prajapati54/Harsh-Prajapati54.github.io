"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import type { DrawerTabId } from "@/components/sections/architecture-drawer";

const loadDrawer = () =>
  import("@/components/sections/architecture-drawer").then(
    (mod) => mod.ArchitectureDrawerById
  );
const ArchitectureDrawerById = dynamic(loadDrawer, { ssr: false });

interface DeepDiveContextValue {
  open: (projectId: string, tab: DrawerTabId, trigger: HTMLElement) => void;
  prefetch: () => void;
}

const DeepDiveContext = createContext<DeepDiveContextValue | null>(null);

/**
 * Holds which project's deep-dive is open. The drawer (Radix + tabs + the
 * project content) is a separate chunk loaded on first intent.
 */
export function DeepDiveProvider({ children }: { children: ReactNode }) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [tab, setTab] = useState<DrawerTabId>("pipeline");
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback(
    (id: string, nextTab: DrawerTabId, trigger: HTMLElement) => {
      triggerRef.current = trigger;
      setProjectId(id);
      setTab(nextTab);
      setIsOpen(true);
    },
    []
  );

  const prefetch = useCallback(() => {
    void loadDrawer();
  }, []);

  const value = useMemo(() => ({ open, prefetch }), [open, prefetch]);

  return (
    <DeepDiveContext.Provider value={value}>
      {children}
      {projectId ? (
        <ArchitectureDrawerById
          projectId={projectId}
          open={isOpen}
          initialTab={tab}
          onOpenChange={(next) => {
            setIsOpen(next);
            if (!next) {
              requestAnimationFrame(() =>
                triggerRef.current?.focus({ preventScroll: true })
              );
            }
          }}
        />
      ) : null}
    </DeepDiveContext.Provider>
  );
}

interface DeepDiveButtonProps {
  projectId: string;
  tab: DrawerTabId;
  className?: string;
  children: ReactNode;
}

export function DeepDiveButton({
  projectId,
  tab,
  className,
  children,
}: DeepDiveButtonProps) {
  const ctx = useContext(DeepDiveContext);
  return (
    <button
      type="button"
      onPointerEnter={ctx?.prefetch}
      onFocus={ctx?.prefetch}
      onClick={(event) => ctx?.open(projectId, tab, event.currentTarget)}
      className={className}
    >
      {children}
    </button>
  );
}
