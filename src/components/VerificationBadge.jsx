export default function VerificationBadge({ onClick, isVerifying, isVerified, disabled }) {
  return (
    <div className="mt-2 select-none transition-transform duration-200 hover:scale-[1.02] sm:mt-3">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || isVerifying}
        className="rounded-lg border border-[#bfff43] bg-gradient-to-b from-[#bfe923] to-[#64b40f] px-4 py-1.5 text-center text-[clamp(0.8rem,1.8vw,1.05rem)] font-bold tracking-wide text-white shadow-[0_6px_14px_rgba(100,180,15,0.35)] sm:rounded-xl sm:px-6 sm:py-2 transition duration-200 hover:brightness-110 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isVerifying ? 'Checking…' : isVerified ? 'You Are Verified!' : 'Verify Now'}
      </button>
    </div>
  );
}
