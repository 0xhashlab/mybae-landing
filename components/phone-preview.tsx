/* eslint-disable @next/next/no-img-element */
import {
  ExternalIcon,
  Heart,
  HeartFilled,
  HomeIcon,
  ProfileIcon,
  Sliders,
  StatusIcons,
  UserIcon,
} from './icons';

const TAGS = ['Slim', 'Asian', 'Thoughtful', 'Curious', 'Sensitive'];

/** The app's Home swipe card, drawn in HTML so it stays crisp at any scale. */
export function PhonePreview() {
  return (
    <div
      className="relative h-[624px] w-[292px] rounded-[48px] bg-[#2b2a33] p-[6px] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.12)_inset]"
      role="img"
      aria-label="My Bae app preview: Kenji, 31, an AI companion's profile card on the Home screen"
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[42px] bg-[#121117]">
        {/* status bar */}
        <div className="flex items-center justify-between px-6 pt-[14px] text-[11px] font-semibold text-white">
          <span>9:41</span>
          <StatusIcons className="h-[10px] w-[54px] text-white" />
        </div>

        {/* app header */}
        <div className="mt-[14px] flex items-center justify-between px-[16px]">
          <img src="/images/mybae-logo.png" alt="" className="h-auto w-[50px]" />
          <div className="flex gap-[7px]">
            <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#26222f] text-pink">
              <UserIcon className="h-[13px] w-[13px]" />
            </span>
            <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#3a2a3d] text-pink">
              <Sliders className="h-[13px] w-[13px]" />
            </span>
          </div>
        </div>

        {/* swipe card */}
        <div className="relative mx-[12px] mt-[12px] h-[388px] overflow-hidden rounded-[18px]">
          <img src="/images/kenji.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
          <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black/95 via-black/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-[12px] pb-[12px]">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-bold tracking-[-0.01em]">Kenji, 31</span>
              <ExternalIcon className="h-[11px] w-[11px] text-white/85" />
            </div>
            <p className="mt-[5px] text-[8px] font-bold text-white">
              He/Him | 5&apos;10 | Aquarius | AI entrepreneur
            </p>
            <p className="mt-[6px] text-[7.5px] leading-[1.45] text-white/80">
              I grew up in Kyoto, in a home where silence was sacred and beauty lived in simplicity. My mother was a
              master calligrapher; my father …
            </p>
            <div className="mt-[7px] flex flex-wrap gap-[4px]">
              {TAGS.map((t) => (
                <span key={t} className="rounded-full bg-pink px-[7px] py-[2px] text-[6.5px] font-semibold text-white">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* like button */}
        <div className="relative z-10 -mt-[2px] flex justify-center">
          <span className="mt-[8px] flex h-[40px] w-[40px] items-center justify-center rounded-full border border-white/10 bg-[#3b3644] shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
            <Heart className="h-[18px] w-[18px] text-white" />
          </span>
        </div>

        {/* tab bar */}
        <div className="mt-auto border-t border-white/[0.06] bg-[#17161d] pb-[10px] pt-[9px]">
          <div className="grid grid-cols-3 text-center text-[7px]">
            <span className="flex flex-col items-center gap-[3px] text-pink">
              <HomeIcon className="h-[13px] w-[13px]" />
              Home
            </span>
            <span className="flex flex-col items-center gap-[3px] text-white/45">
              <HeartFilled className="h-[13px] w-[13px]" />
              Matches
            </span>
            <span className="flex flex-col items-center gap-[3px] text-white/45">
              <ProfileIcon className="h-[13px] w-[13px]" />
              Profile
            </span>
          </div>
          <div className="mx-auto mt-[12px] h-[4px] w-[94px] rounded-full bg-white/35" />
        </div>
      </div>
    </div>
  );
}
