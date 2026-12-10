"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      type="button"
      size="icon"
      aria-label="Toggle color theme"
      className="size-12 text-foreground opacity-100"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunIcon aria-hidden="true" className="h-[18px] w-[18px] text-foreground dark:hidden" />
      <MoonIcon aria-hidden="true" className="hidden h-[18px] w-[18px] text-foreground dark:block" />
    </Button>
  );
}
