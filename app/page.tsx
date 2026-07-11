import { HomeClient } from "@/components/home-client"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { GithubButton } from "@/components/ui/github-button"

export default function Page() {
  return (
    <main className="min-h-screen w-full bg-background text-foreground">
      <GithubButton />
      <ThemeToggle />
      <HomeClient />
    </main>
  )
}
