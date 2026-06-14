import PhoneInput from './PhoneInput';
import VerificationBadge from './VerificationBadge';
import MatchInfo from './MatchInfo';
import TeamOption from './TeamOption';
import SubmitButton from './SubmitButton';
import { useWorldCupContext } from '../context/contextApi.jsx';

export default function PredictionCard({
  phone,
  setPhone,
  onSubmit,
  onPhoneBlur,
  phoneError,
  onVerify,
  isVerifying,
  isVerified,
  isSubmitting,
  modal,
  onCloseModal,
}) {
  const {
    matchup,
    selectedTeamId,
    setSelectedTeamId,
    loading,
    error,
  } = useWorldCupContext();

  return (
    <>
      <section className="mx-auto w-[90%] max-w-[650px] overflow-hidden rounded-[20px] border border-white/80 bg-white/97 px-1 py-8 text-center shadow-[0_28px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/30 backdrop-blur-sm max-sm:scale-[0.97] max-sm:origin-center sm:rounded-[32px] sm:w-full sm:px-3 sm:scale-100 lg:px-6 -translate-y-5">
        <form onSubmit={onSubmit} className="grid grid-cols-1 place-items-center w-full" aria-label="Match Prediction Form">
          <PhoneInput
            value={phone}
            onChange={setPhone}
            onBlur={onPhoneBlur}
            error={phoneError}
          />

          <VerificationBadge
            onClick={onVerify}
            isVerifying={isVerifying}
            isVerified={isVerified}
            disabled={phone.length !== 11}
          />

          {loading ? (
            <div className="my-8 flex w-full flex-col items-center justify-center">
              <p className="text-lg font-bold text-[#8f8f98] animate-pulse">Loading match data…</p>
            </div>
          ) : error || !matchup ? (
            <div className="my-8 flex w-full flex-col items-center justify-center">
              <p className="text-lg font-bold text-red-500">{error || 'No matches available'}</p>
            </div>
          ) : (
            <>
              <MatchInfo />

              <div
                className="mt-1 grid grid-cols-[1fr_auto_1fr] items-center justify-items-center w-full gap-1 sm:mt-2 sm:gap-6 lg:gap-8"
                role="radiogroup"
                aria-label="Match winner options"
              >
                <TeamOption
                  teamId={matchup.teams[0].id}
                  teamName={matchup.teams[0].name}
                  flagUrl={matchup.teams[0].flag}
                  selected={selectedTeamId === matchup.teams[0].id}
                  onSelect={setSelectedTeamId}
                />

                <div className="flex items-center justify-center select-none pt-1 sm:pt-2">
                  <span className="bg-gradient-to-b from-[#f2cc22] via-[#e3ac17] to-[#b87d07] bg-clip-text text-3xl font-black italic tracking-tight text-transparent drop-shadow-sm sm:text-4xl lg:text-5xl">
                    V/S
                  </span>
                </div>

                <TeamOption
                  teamId={matchup.teams[1].id}
                  teamName={matchup.teams[1].name}
                  flagUrl={matchup.teams[1].flag}
                  selected={selectedTeamId === matchup.teams[1].id}
                  onSelect={setSelectedTeamId}
                />
              </div>
            </>
          )}

          <SubmitButton disabled={!isVerified || loading || error || !matchup || isSubmitting} isSubmitting={isSubmitting} />
        </form>
      </section>

      {/* ── Verification Modal ── */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 backdrop-blur-sm px-3 py-4 sm:px-4 sm:py-6"
          style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))', paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          onClick={onCloseModal}
        >
          <div
            className="relative w-full max-w-[calc(100vw-1.5rem)] sm:max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close X button */}
            <button
              type="button"
              onClick={onCloseModal}
              className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 sm:right-3 sm:top-3"
              aria-label="Close modal"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {modal.type === 'submit_success' ? (
              <>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#bfe923] to-[#64b40f] sm:mb-4 sm:h-16 sm:w-16">
                  <svg className="h-6 w-6 text-white sm:h-8 sm:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="mb-4 text-center text-lg font-bold text-[#2d6a0e] sm:mb-5 sm:text-xl">
                  {modal.message}
                </h3>
                <div className="mt-5 flex justify-center sm:mt-6">
                  <button
                    type="button"
                    onClick={onCloseModal}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#bfe923] to-[#64b40f] px-6 py-2 text-sm font-bold text-white shadow-md transition duration-200 hover:brightness-110 active:scale-[0.97] sm:px-8 sm:py-2.5 sm:text-base"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Done
                  </button>
                </div>
              </>
            ) : modal.type === 'submit_error' ? (
              <>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#ff4d4d] to-[#cc0000] sm:mb-4 sm:h-14 sm:w-14">
                  <svg className="h-6 w-6 text-white sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <p className="text-center text-sm font-semibold text-red-700 leading-relaxed sm:text-base">
                  {modal.message}
                </p>
                <div className="mt-5 flex justify-center sm:mt-6">
                  <button
                    type="button"
                    onClick={onCloseModal}
                    className="rounded-xl bg-gray-200 px-6 py-2 text-sm font-bold text-gray-700 transition duration-200 hover:bg-gray-300 active:scale-[0.97] sm:px-8 sm:py-2.5 sm:text-base"
                  >
                    Close
                  </button>
                </div>
              </>
            ) : modal.success ? (
              <>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#bfe923] to-[#64b40f] sm:mb-4 sm:h-14 sm:w-14">
                  <svg className="h-6 w-6 text-white sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="mb-4 flex flex-col items-center gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d7f4ae] via-[#c2e56f] to-[#82b40f] px-4 py-2 text-sm font-semibold text-[#1f4b05] shadow-sm ring-1 ring-[#d7f4ae]">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Customer verification successful
                  </div>
                  <p className="max-w-sm text-center text-sm font-medium text-[#425056] sm:text-base">
                    Verified — now choose your team and make your prediction.
                  </p>
                </div>
                {/* <div className="space-y-2 rounded-xl bg-gray-50 p-3 text-left text-sm sm:p-4 sm:text-base">
                  {modal.data.map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <InfoRow label="Name" value={item.customer_name || item.cdCustomerName || '—'} />
                      <InfoRow label="Phone" value={item.customer_no || item.phone || '—'} />
                      <InfoRow label="Email" value={item.email || '—'} />
                      <InfoRow label="Caller ID" value={item['caller id'] || '—'} />
                      <InfoRow label="NID" value={item.nid || '—'} />
                      <InfoRow label="Address" value={item.address || '—'} />
                    </div>
                  ))}
                </div> */}

                <div className="mt-5 flex justify-center sm:mt-6">
                  <button
                    type="button"
                    onClick={onCloseModal}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#bfe923] to-[#64b40f] px-6 py-2 text-sm font-bold text-white shadow-md transition duration-200 hover:brightness-110 active:scale-[0.97] sm:px-8 sm:py-2.5 sm:text-base"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h14" />
                    </svg>
                    Predict Now
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#ff4d4d] to-[#cc0000] sm:mb-4 sm:h-14 sm:w-14">
                  <svg className="h-6 w-6 text-white sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>

                <p className="text-center text-sm font-semibold text-red-700 leading-relaxed sm:text-base">
                  {modal.message}
                </p>

                {/* Adding a div wrapper with flex/justify-center ensures the link is perfectly centered */}
                {/* <div className="flex justify-center mt-4">
                  <a
                    href="https://orbitalk.com.bd/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#69b81c] underline underline-offset-2 transition hover:text-[#5aa516]"
                  >
                    Register Now...
                  </a>
                </div> */}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="w-20 shrink-0 font-semibold text-gray-500">{label}</span>
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  );
}
