import { useWorldCupContext } from '../context/contextApi.jsx';

export default function Header() {
  const {
    branding: { logo, titleText, yearImage, matchPrediction },
  } = useWorldCupContext();

  return (
    <header className="mb-5 grid grid-cols-1 place-items-center w-full select-none pt-0.5 sm:pt-2 md:pt-3 gap-y-0.5 sm:gap-y-1.5 md:gap-y-2">
      <img
        src={logo}
        alt="Orbitalk logo"
        className="h-auto w-[55px] sm:w-[90px] md:w-[120px] lg:w-[140px] max-w-full object-contain"
      />
      <img
        src={titleText}
        alt="FIFA World Cup"
        className="h-auto w-[11.5rem] sm:w-[18rem] md:w-[24rem] lg:w-[28rem] max-w-[80vw] object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.65)]"
      />
      <img
        src={yearImage}
        alt="2026"
        className="h-auto md:h-[40px] w-[3.5rem] sm:w-[5.5rem] md:w-[7.5rem] lg:w-[9rem] max-w-[32vw] object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.65)]"
      />
      <img
        src={matchPrediction}
        alt="Match Predictions"
        className="mb-3 h-auto w-[8.5rem] sm:w-[13rem] md:w-[17rem] lg:w-[20rem] max-w-[65vw] object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.65)]"
      />
    </header>
  );
}