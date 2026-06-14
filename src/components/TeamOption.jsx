// export default function TeamOption({ teamId, teamName, flagUrl, selected, onSelect }) {
//   return (
//     <button
//       type="button"
//       onClick={() => onSelect(teamId)}
//       className="flex flex-col items-center gap-1 xs:gap-1.5 sm:gap-2 group focus:outline-none min-w-0"
//       aria-pressed={selected}
//       aria-label={`Select ${teamName}`}
//     >
//       {/* Team name */}
//       <span className="
//         block w-full text-center
//         text-[clamp(0.6rem,2.8vw,0.95rem)]
//         font-black uppercase tracking-wider
//         text-[#1e8c3a] leading-none
//         truncate max-w-[clamp(4rem,18vw,8rem)]
//       ">
//         {teamName}
//       </span>

//       {/* Flag */}
//       <div
//         className="
//           aspect-[4/3] rounded-[6px] sm:rounded-[8px]
//           overflow-hidden
//           shadow-[0_3px_12px_rgba(0,0,0,0.18)]
//           transition-all duration-150
//           group-hover:scale-[1.03]
//           group-active:scale-[0.97]
//         "
//         style={{
//           width: 'clamp(3.5rem, 16vw, 7.5rem)',
//           outline: selected ? '2.5px solid #1e8c3a' : '2px solid #e5e7eb',
//         }}
//       >
//         <img
//           src={flagUrl}
//           alt={`${teamName} flag`}
//           className="h-full w-full object-cover"
//         />
//       </div>

//       {/* Checkbox */}
//       <div
//         className="
//           mt-0.5 shrink-0
//           flex items-center justify-center
//           rounded-[4px] sm:rounded-[6px]
//           border-2
//           transition-all duration-150
//         "
//         style={{
//           width: 'clamp(1.4rem, 5vw, 2rem)',
//           height: 'clamp(1.4rem, 5vw, 2rem)',
//           borderColor: selected ? '#e03a2a' : '#d1d5db',
//           backgroundColor: 'transparent',
//         }}
//       >
//         {selected && (
//           <svg
//             viewBox="0 0 20 20"
//             fill="none"
//             stroke="#1e8c3a"
//             strokeWidth="2.8"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             style={{ width: 'clamp(0.75rem, 3vw, 1.1rem)', height: 'clamp(0.75rem, 3vw, 1.1rem)' }}
//           >
//             <path d="M4 10l4.5 4.5L16 6" />
//           </svg>
//         )}
//       </div>
//     </button>
//   );
// }

export default function TeamOption({ teamId, teamName, flagUrl, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(teamId)}
      className="flex flex-col items-center gap-1 sm:gap-2 group focus:outline-none min-w-0"
      aria-pressed={selected}
      aria-label={`Select ${teamName}`}
    >
      {/* Team name */}
      <span className="
        block w-full text-center
        text-[clamp(0.6rem,2.8vw,0.95rem)]
        font-black uppercase tracking-wider
        text-[#1e8c3a] leading-none
        truncate max-w-[clamp(4rem,18vw,8rem)]
      ">
        {teamName}
      </span>

      {/* Flag — fixed 200px height */}
      <div
        className="
          rounded-[6px] sm:rounded-[8px]
          overflow-hidden
          shadow-[0_3px_12px_rgba(0,0,0,0.18)]
          transition-all duration-150
          group-hover:scale-[1.03]
          group-active:scale-[0.97]
        "
        style={{
          height: 'clamp(45px, 9vh, 65px)',
          width: 'auto',
          aspectRatio: '4/3',
          outline: selected ? '2.5px solid #e03a2a' : '2px solid #e5e7eb',
        }}
      >
        <img
          src={flagUrl}
          alt={`${teamName} flag`}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Checkbox */}
      <div
        className="
          mt-0.5 shrink-0
          flex items-center justify-center
          rounded-[4px] sm:rounded-[6px]
          border-2
          transition-all duration-150
        "
        style={{
          width: 'clamp(1.4rem, 5vw, 2rem)',
          height: 'clamp(1.4rem, 5vw, 2rem)',
          borderColor: selected ? '#e03a2a' : '#e03a2a',
          backgroundColor: 'transparent',
        }}
      >
        {selected && (
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="#1e8c3a"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: 'clamp(0.75rem, 3vw, 1.1rem)', height: 'clamp(0.75rem, 3vw, 1.1rem)' }}
          >
            <path d="M4 10l4.5 4.5L16 6" />
          </svg>
        )}
      </div>
    </button>
  );
}