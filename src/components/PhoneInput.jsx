export default function PhoneInput({ value, onChange, onBlur, error }) {
  return (
    <div className="flex w-full flex-col items-center">
      <div className="text-center mb-0.5 sm:mb-1 w-[90%] max-w-[18rem] sm:w-full sm:max-w-[36rem] px-1 sm:px-4">
        <input
          type="tel"
          value={value}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, '');
            if (val.length <= 11) {
              onChange(val);
            }
          }}
          onBlur={onBlur}
          placeholder="Enter Your Register Phone Number"
          maxLength={11}
          aria-label="Register phone number"
          className={`h-9 w-full rounded-[10px] border bg-white px-2 text-center text-[clamp(0.75rem,1.5vw,0.9rem)] font-medium tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] outline-none transition duration-200 placeholder:text-[#b0b0b0] sm:h-10 sm:rounded-[14px] sm:px-3 ${
            error
              ? 'border-red-500 text-red-600 focus:border-red-500 focus:ring-4 focus:ring-red-500/20'
              : 'border-[#8f8f8f] text-[#595959] focus:border-[#69b81c] focus:ring-4 focus:ring-[#7bc11a]/20'
          }`}
        />
        {error && (
          <p className="mt-2 text-sm font-semibold text-red-500">{error}</p>
        )}
      </div>
    </div>
  );
}
