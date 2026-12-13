import Image from 'next/image'
import { heroModels } from '@/lib/ro'

/**
 * Hero visual: three cut-outs on the ink stage, Brio in front with a soft
 * copper glow behind it. Plain images, no WebGL, so the hero paints fast.
 */
export function HeroLineup() {
  const [left, right, front] = heroModels()
  return (
    <div className="relative aspect-[5/4] w-full">
      <div aria-hidden="true" className="absolute inset-x-[12%] bottom-[6%] top-[8%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--copper)_22%,transparent),transparent)] blur-2xl" />
      <div aria-hidden="true" className="absolute inset-x-[10%] bottom-[1%] h-[6%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_0_0/0.45),transparent)]" />
      <div className="absolute bottom-[3%] left-0 h-[74%] w-[40%] brightness-[0.72]">
        <Image src={left.image} alt={left.name} fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-contain object-bottom" />
      </div>
      <div className="absolute bottom-[3%] right-0 h-[74%] w-[38%] brightness-[0.72]">
        <Image src={right.image} alt={right.name} fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-contain object-bottom" />
      </div>
      <div className="absolute bottom-[2%] left-1/2 z-10 h-[94%] w-[54%] -translate-x-1/2">
        <Image src={front.image} alt={front.name} fill priority sizes="(min-width: 1024px) 30vw, 54vw" className="object-contain object-bottom drop-shadow-[0_24px_40px_rgb(0_0_0/0.45)]" />
      </div>
    </div>
  )
}
