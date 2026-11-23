/* eslint-disable @next/next/no-img-element */
import { PhonePreview } from './phone-preview';

const WAVE = [6, 11, 16, 9, 20, 26, 14, 8, 18, 24, 12, 22, 28, 16, 9, 20, 13, 7, 11, 5];

function CompanionCard({
  src,
  name,
  role,
  className,
}: {
  src: string;
  name: string;
  role: string;
  className: string;
}) {
  return (
    <figure
      className={`absolute h-[232px] w-[164px] overflow-hidden rounded-[20px] bg-white shadow-[0_30px_60px_-18px_rgba(0,0,0,0.9)] ring-1 ring-white/20 ${className}`}
    >
      <img src={src} alt={`${name}, ${role}`} className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
      <figcaption className="absolute bottom-[14px] left-[14px]">
        <span className="block text-[21px] font-bold leading-none tracking-[-0.01em] text-white">{name}</span>
        <span className="mt-[5px] block text-[10px] text-white/80">{role}</span>
      </figcaption>
    </figure>
  );
}

/** Right side of the hero ("App experience" in Figma), on a 680x700 stage. */
export function Showcase() {
  return (
    <div className="stage-wrap mx-auto">
      <div className="stage">
        {/* glows */}
        <div className="pointer-events-none absolute left-[120px] top-[200px] h-[460px] w-[440px] rounded-full bg-pink/25 blur-[90px]" />
        <div className="pointer-events-none absolute left-[430px] top-[380px] h-[260px] w-[260px] rounded-full bg-teal/15 blur-[90px]" />
        <div className="pointer-events-none absolute left-[60px] top-[120px] h-[240px] w-[240px] rounded-full bg-pink/10 blur-[80px]" />

        {/* orbit ring */}
        <div className="pointer-events-none absolute left-[41px] top-[85px] h-[580px] w-[580px] rounded-full border border-white/[0.07]" />

        <CompanionCard src="/images/morgan.jpg" name="Morgan" role="IP Lawyer" className="left-[22px] top-[110px] -rotate-[9deg]" />
        <CompanionCard src="/images/micah.jpg" name="Micah" role="Party Planner" className="left-[490px] top-[318px] rotate-[9deg]" />

        <div className="absolute left-[188px] top-[22px]">
          <PhonePreview />
        </div>

        {/* chat bubble */}
        <div className="absolute left-[402px] top-[92px] w-[250px] rounded-[16px] border border-white/[0.08] bg-bubble/95 px-[16px] py-[15px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] backdrop-blur">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-pink">Kenji · AI Companion</p>
          <p className="mt-[8px] text-[13.5px] text-white">Hey, I&apos;m glad you&apos;re here.</p>
        </div>

        {/* voice bubble */}
        <div className="absolute left-[6px] top-[482px] w-[214px] rounded-[16px] border border-white/[0.08] bg-bubble/95 px-[16px] py-[16px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] backdrop-blur">
          <p className="text-[12.5px] font-medium text-white">Voice conversations</p>
          <div className="mt-[14px] flex h-[30px] items-center gap-[4px]" aria-hidden>
            {WAVE.map((h, i) => (
              <span key={i} className="w-[3.5px] rounded-full bg-pink" style={{ height: h, opacity: 0.55 + (h / 28) * 0.45 }} />
            ))}
          </div>
        </div>

        <p className="absolute left-[188px] top-[668px] w-[292px] text-center text-[11px] text-mist">
          A little spark. A whole new connection.
        </p>
      </div>
    </div>
  );
}
