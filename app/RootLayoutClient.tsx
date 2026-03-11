'use client';

import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import * as SwitchPrimitive from '@radix-ui/react-switch';

export function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#111111] transition-colors duration-300">
      <SwitchPrimitive.Root
        checked={darkMode}
        onCheckedChange={setDarkMode}
        className="fixed top-4 right-4 z-50 flex h-9 w-16 items-center rounded-full bg-[#E5E5E5] dark:bg-[#262626] p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#737373] data-[state=checked]:bg-[#262626] dark:data-[state=checked]:bg-[#404040]"
        aria-label="Toggle dark mode"
      >
        <SwitchPrimitive.Thumb
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-[#111111] shadow-md transition-transform data-[state=checked]:translate-x-7 data-[state=unchecked]:translate-x-0"
        >
          {darkMode ? (
            <Moon className="h-4 w-4 text-white" />
          ) : (
            <Sun className="h-4 w-4 text-[#111111]" />
          )}
        </SwitchPrimitive.Thumb>
      </SwitchPrimitive.Root>
      {children}
    </div>
  );
}
