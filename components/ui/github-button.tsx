"use client"

import { Button } from "@/components/ui/button"
import { GitHub } from "@/components/ui/github"

export function GithubButton() {
  return (
    <Button
      variant="ghost"
      onClick={() =>
        window.open("https://github.com/odest", "_blank", "noopener noreferrer")
      }
      className="fixed top-4 left-4 z-50 inline-flex cursor-pointer items-center justify-center bg-transparent transition-transform duration-200 hover:scale-125 hover:bg-transparent hover:dark:bg-transparent"
      aria-label="GitHub"
    >
      <GitHub className="h-5 w-5" />
    </Button>
  )
}
