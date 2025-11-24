"use client";

import { useTheme } from "next-themes";
import { Button } from "./button";

export function ModeToggle() {
  const { setTheme } = useTheme();

  return (
    <div>
      <Button onClick={() => setTheme("light")}>White</Button>
      <Button onClick={() => setTheme("dark")}>Black</Button>
    </div>
  );
}
