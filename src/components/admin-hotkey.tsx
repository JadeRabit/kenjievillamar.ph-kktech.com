"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const ADMIN_HOTKEY = "k";

export function AdminHotkey() {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isHotkey =
        (event.ctrlKey || event.metaKey) &&
        event.shiftKey &&
        !event.altKey &&
        event.key.toLowerCase() === ADMIN_HOTKEY;

      if (!isHotkey) return;

      event.preventDefault();

      if (!event.repeat) {
        router.push("/admin");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  return null;
}
