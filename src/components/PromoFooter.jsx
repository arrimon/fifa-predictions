// import agentCall from '../assets/agent-call.png';
// import agent from '../assets/agent.png';
// import promoText from '../assets/text.png';
// import price35 from '../assets/35-cent.png';
// import vat from '../assets/vat.png';

// export default function PromoFooter() {
//   return (
//     <footer
//       className="relative z-20 w-full shrink-0 select-none"
//       aria-label="Orbitalk hotline and pricing"
//     >
//       <div className="mx-auto flex w-full max-w-[1180px] items-end justify-between gap-1 px-1 pb-[max(0.35rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-4 sm:pb-4">
//         {/* Left: hotline icon + number */}
//         <div className="flex w-[30%] min-w-0 max-w-[6.75rem] shrink-0 items-end gap-1 sm:max-w-none sm:w-auto sm:gap-2">
//           <img
//             src={agentCall}
//             alt=""
//             aria-hidden="true"
//             className="h-[clamp(2.25rem,9vw,3rem)] w-[clamp(2.25rem,9vw,3rem)] shrink-0 object-contain sm:h-12 sm:w-12"
//           />
//           <div className="flex min-w-0 flex-col leading-none text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
//             <span className="text-[clamp(0.45rem,2.2vw,0.6rem)] font-bold uppercase tracking-[0.12em]">
//               Hotline
//             </span>
//             <span className="text-[clamp(1.05rem,5.2vw,1.35rem)] font-black tracking-tight">
//               16590
//             </span>
//           </div>
//         </div>

//         {/* Center: agent */}
//         <div className="flex flex-1 items-end justify-center self-end">
//           <img
//             src={agent}
//             alt="Orbitalk customer service representative"
//             className="h-[clamp(5rem,24vh,8.5rem)] w-auto max-w-[42vw] object-contain object-bottom sm:h-36 sm:max-w-[12rem] md:h-44"
//           />
//         </div>

//         {/* Right: promo copy + price + VAT */}
//         <div className="flex w-[34%] min-w-0 max-w-[7.5rem] shrink-0 flex-col items-end justify-end gap-[0.15rem] sm:max-w-none sm:w-auto sm:gap-1">
//           <img
//             src={promoText}
//             alt="দিনে কিংবা রাতে কথা হবে মন খুলে Orbitalk-এ"
//             className="h-auto w-full max-h-[clamp(2.4rem,11vh,3.25rem)] object-contain object-right sm:max-h-16"
//           />
//           <img
//             src={price35}
//             alt="৩৫ পয়সা প্রতি মিনিট"
//             className="h-auto w-full max-h-[clamp(1.85rem,8.5vh,2.5rem)] object-contain object-right sm:max-h-12"
//           />
//           <img
//             src={vat}
//             alt="+VAT"
//             className="h-auto w-[clamp(2.1rem,10vw,2.75rem)] object-contain object-right sm:w-auto"
//           />
//         </div>
//       </div>
//     </footer>
//   );
// }


// import agentCall from '../assets/agent-call.png';
// import agent from '../assets/agent.png';
// import promoText from '../assets/text.png';
// import price35 from '../assets/35-cent.png';
// import vat from '../assets/vat.png';

// export default function PromoFooter() {
//   return (
//     <footer
//       className="relative z-20 w-full shrink-0 select-none"
//       aria-label="Orbitalk hotline and pricing"
//     >
//       {/* Agent image: anchored to footer bottom, rises tall into card zone */}
//       <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-30">
//         <img
//           src={agent}
//           alt="Orbitalk customer service representative"
//           className="
//             w-[clamp(8rem,40vw,14rem)]
//             h-auto
//             object-contain object-bottom
//             sm:w-[14rem]
//             md:w-[16rem]
//             lg:w-[18rem]
//           "
//         />
//       </div>

//       <div className="mx-auto flex w-full max-w-[1180px] items-end justify-between gap-1 px-2 pb-[max(0.4rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-4 sm:pb-5">
//         {/* Left: hotline icon + number */}
//         <div className="flex w-[30%] min-w-0 max-w-[7rem] shrink-0 items-end gap-1 sm:max-w-none sm:w-auto sm:gap-2 pb-1 sm:pb-2">
//           <img
//             src={agentCall}
//             alt=""
//             aria-hidden="true"
//             className="h-[clamp(2.25rem,9vw,3rem)] w-[clamp(2.25rem,9vw,3rem)] shrink-0 object-contain sm:h-12 sm:w-12"
//           />
//           <div className="flex min-w-0 flex-col leading-none text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
//             <span className="text-[clamp(0.45rem,2.2vw,0.6rem)] font-bold uppercase tracking-[0.12em]">
//               Hotline
//             </span>
//             <span className="text-[clamp(1.05rem,5.2vw,1.35rem)] font-black tracking-tight">
//               16590
//             </span>
//           </div>
//         </div>

//         {/* Center: spacer for agent overlap zone */}
//         <div className="flex flex-1 h-[clamp(7rem,22vh,11rem)] sm:h-24 md:h-28 lg:h-32" />

//         {/* Right: promo copy + price + VAT */}
//         <div className="flex w-[34%] min-w-0 max-w-[7.5rem] shrink-0 flex-col items-end justify-end gap-[0.15rem] sm:max-w-none sm:w-auto sm:gap-1 pb-1 sm:pb-2">
//           <img
//             src={promoText}
//             alt="দিনে কিংবা রাতে কথা হবে মন খুলে Orbitalk-এ"
//             className="h-auto w-full max-h-[clamp(2.4rem,11vh,3.25rem)] object-contain object-right sm:max-h-16"
//           />
//           <img
//             src={price35}
//             alt="৩৫ পয়সা প্রতি মিনিট"
//             className="h-auto w-full max-h-[clamp(1.85rem,8.5vh,2.5rem)] object-contain object-right sm:max-h-12"
//           />
//           <img
//             src={vat}
//             alt="+VAT"
//             className="h-auto w-[clamp(2.1rem,10vw,2.75rem)] object-contain object-right sm:w-auto"
//           />
//         </div>
//       </div>
//     </footer>
//   );
// }


import agentCall from '../assets/agent-call.png';
import agent from '../assets/agent.png';
import promoText from '../assets/text.png';
import price35 from '../assets/35-cent.png';
import vat from '../assets/vat.png';

export default function PromoFooter() {
  return (
    <footer
      className="relative z-10 w-full shrink-0 select-none"
      aria-label="Orbitalk hotline and pricing"
    >
      {/* Agent: centered, anchored to bottom, rises up over card */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-30">
        <img
          src={agent}
          alt="Orbitalk customer service representative"
          className="
            w-[clamp(6.5rem,28vw,9.5rem)]
            sm:w-[10.5rem]
            md:w-[11rem]
            lg:w-[11rem]
            xl:w-[11rem]
            h-auto object-contain object-bottom
          "
        />
      </div>

      <div className="mx-auto grid grid-cols-[auto_1fr_auto] w-[90%] sm:w-full max-w-[650px] items-end px-1
        pb-[max(0.4rem,env(safe-area-inset-bottom))] sm:pb-2 lg:pb-3"
      >
        {/* Left: hotline */}
        <div className="flex shrink-0 items-end gap-1.5 sm:gap-2 pb-1 sm:pb-2">
          <img
            src={agentCall}
            alt=""
            aria-hidden="true"
            className="
              h-[clamp(2rem,8vw,2.75rem)] w-[clamp(2rem,8vw,2.75rem)]
              sm:h-10 sm:w-10
              md:h-10 md:w-10
              lg:h-12 lg:w-14
              shrink-0 object-contain
            "
          />
          <div className="flex flex-col leading-none text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <span className="
              text-[clamp(0.4rem,1.8vw,0.6rem)]
              sm:text-[0.55rem] md:text-[0.65rem] lg:text-[0.75rem]
              font-bold uppercase tracking-[0.15em]
            ">
              Hotline
            </span>
            <span className="
              text-[clamp(0.95rem,4.5vw,1.25rem)]
              sm:text-xl md:text-2xl lg:text-3xl
              font-black tracking-tight
            ">
              16590
            </span>
          </div>
        </div>

        {/* Center spacer — tall enough for agent on all screens */}
        <div className="
          flex flex-1
          h-[clamp(5rem,16vh,8rem)]
          sm:h-24
          md:h-28
          lg:h-32
          xl:h-36
        " />

        {/* Right: promo text + price + VAT */}
        <div className="grid grid-cols-1 justify-items-end content-end gap-y-[0.1rem]">
          <img
            src={promoText}
            alt="দিনে কিংবা রাতে কথা হবে মন খুলে Orbitalk-এ"
            className="
    h-auto w-auto
    max-h-[60px] sm:max-h-[70px] lg:max-h-[80px]
    min-w-[96px] max-w-[144px]
    sm:max-w-[192px] md:max-w-[208px] lg:max-w-[224px] xl:max-w-[256px]
    object-contain object-right
  "
          />
          <img
            src={price35}
            alt="৩৫ পয়সা প্রতি মিনিট"
            className="
              h-[60px] sm:h-[70px] lg:h-[80px] object-contain object-right
              w-[clamp(5rem,18vw,7.5rem)]
              sm:w-32 md:w-40 lg:w-48 xl:w-52
            "
          />
          <img
            src={vat}
            alt="+VAT"
            className="
              h-[25px] sm:h-[30px] lg:h-[35px] object-contain object-right
              w-[clamp(2.5rem,9vw,3.5rem)]
              sm:w-14 md:w-16 lg:w-20
            "
          />
        </div>
      </div>
    </footer>
  );
}