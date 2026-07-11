import { HomeClient } from "@/components/home-client"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { GithubButton } from "@/components/ui/github-button"
import { headers } from "next/headers"

export default async function Page() {
  const headersList = await headers()
  const isMobile = headersList.get("x-is-mobile") === "true"

  return (
    <main className="min-h-screen w-full bg-background text-foreground">
      <GithubButton />
      <ThemeToggle />
      <HomeClient isMobile={isMobile} />
    </main>
  )
}
