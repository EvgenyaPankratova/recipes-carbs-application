export const inputBaseClasses = `
  w-full bg-white
  shadow-[0_4px_10px_rgba(0,0,0,0.25)]
  rounded-2xl lg:rounded-4xl
  p-2 lg:px-6 lg:py-3
  outline-none border
  transition-all duration-200
  placeholder:text-black/40
  disabled:opacity-60 disabled:cursor-not-allowed
`;

export const inputStateClasses = {
  normal: "border-white focus:ring-2 focus:ring-orange focus:border-orange",
  error:
    "border-red-700 focus:ring-2 focus:ring-red-700/40 focus:border-red-700",
} as const;
