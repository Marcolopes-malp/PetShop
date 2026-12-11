export const BTN = {
  /** Primary solid brand CTA — single primary color across the entire store */
  primary:
    'inline-flex items-center justify-center gap-2 border border-[#F26522] bg-[#F26522] font-bold text-white transition-colors hover:border-[#D94E0F] hover:bg-[#D94E0F]',

  /** Secondary outline button on light surfaces */
  secondary:
    'inline-flex items-center justify-center gap-2 border border-[#4A1E05] bg-white font-bold text-[#4A1E05] transition-colors hover:border-[#F26522] hover:bg-[#FAF6EF] hover:text-[#F26522]',

  /** Secondary outline button on dark (#4A1E05) surfaces */
  secondaryDark:
    'inline-flex items-center justify-center gap-2 border border-white/70 bg-transparent font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-[#4A1E05]',

  /** Utility / icon button on light surfaces */
  utility:
    'inline-flex items-center justify-center border border-stone-300 bg-white font-bold text-[#4A1E05] transition-colors hover:border-[#F26522] hover:text-[#F26522]',

  /** Active filter, nav, variant, payment or tab chip */
  chipActive: 'border border-[#F26522] bg-[#F26522] font-bold text-white transition-colors',

  /** Inactive filter, nav, variant, payment or tab chip */
  chipInactive:
    'border border-stone-300 bg-white font-semibold text-[#4A1E05] transition-colors hover:border-[#F26522] hover:text-[#F26522]',
} as const;
