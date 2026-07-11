"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { GooeyText } from "@/components/ui/gooey-text-morphing"
import { useTheme } from "next-themes"

const SplashCursor = dynamic(
  () => import("@/components/canvas/splash-cursor"),
  { ssr: false }
)

const SplineScene = dynamic(
  () =>
    import("@/components/canvas/spline-scene").then((mod) => mod.SplineScene),
  {
    ssr: false,
    loading: () => null,
  }
)

export function HomeClient({ isMobile = false }: { isMobile?: boolean }) {
  const { resolvedTheme } = useTheme()

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {!isMobile && (
        <>
          <Image
            src="/images/art.webp"
            alt="Background Art"
            fill
            priority
            className="object-cover object-center"
          />
          <SplashCursor
            maskMode
            theme={resolvedTheme || "dark"}
            PRESSURE_ITERATIONS={10}
            SIM_RESOLUTION={64}
            DYE_RESOLUTION={512}
          />
        </>
      )}

      <div className="pointer-events-none absolute top-0 left-0 z-10 flex h-2/4 w-full items-center justify-center">
        <GooeyText
          texts={["CURRENTLY", "UNDER", "DEVELOPMENT", "COMING", "SOON"]}
          morphTime={1}
          cooldownTime={0.5}
          className="font-bold"
          textClassName="text-7xl md:text-9xl font-direction tracking-wider"
        />
      </div>

      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="h-full w-full bg-transparent opacity-90 transition-opacity duration-300 hover:opacity-100"
        />
      </div>
    </div>
  )
}
