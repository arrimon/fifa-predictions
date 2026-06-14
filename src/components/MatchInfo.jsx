import { useWorldCupContext } from '../context/contextApi.jsx';

export default function MatchInfo() {
  const { matchup } = useWorldCupContext();

  if (!matchup) return null;

  return (
    <div className="mt-0 sm:mt-1 grid grid-cols-1 place-items-center w-full select-none gap-y-0.5">
      {/* GUESS THE WINNER */}
      <h2 className="
        text-[1.55rem] sm:text-[1.8rem] md:text-[2rem] lg:text-[2.2rem]
        font-black uppercase tracking-wide leading-none
        text-[#b0b0b8]
        drop-shadow-[0_2px_0_rgba(255,255,255,0.8)]
        whitespace-nowrap
      "
        style={{ fontWeight: 900 }}>
        GUESS THE WINNER
      </h2>

      {/* Date — red, bold, larger */}
      <span className="
        mt-1
        text-[clamp(0.95rem,2.2vw,1.25rem)]
        font-black tracking-wide leading-none
        text-[#e02a1e]
        uppercase
      ">
        {matchup.dateLabel}
      </span>

      {/* Time — smaller green, spaced caps */}
      <span className="
        text-[clamp(0.6rem,1.4vw,0.78rem)]
        font-bold tracking-[0.22em] leading-none
        text-[#e02a1e]
        uppercase
        mt-0.5
      ">
        {matchup.timeLabel}
      </span>
    </div>
  );
}
