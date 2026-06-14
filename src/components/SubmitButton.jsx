export default function SubmitButton({ disabled, isSubmitting }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="mt-2 h-10 w-full max-w-[10rem] rounded-xl bg-[#ec1b1b] text-[clamp(0.8rem,1.8vw,0.95rem)] font-black tracking-widest text-white shadow-[0_4px_10px_rgba(236,27,27,0.35)] transition duration-200 hover:bg-[#d61515] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-red-300 sm:mt-1 sm:h-12 sm:max-w-[12rem] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isSubmitting ? 'SUBMITTING…' : 'SUBMIT'}
    </button>
  );
}

