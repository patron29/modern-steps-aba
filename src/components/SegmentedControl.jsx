// Adapted from Hairline UI's segmented control.
// MIT License, Copyright (c) 2026 Hairline UI, https://hairlineui.com/license#components

// One of a few options, side by side. Works as a radio group: one tab stop,
// and the arrow keys, Home and End move the choice.
export default function SegmentedControl({ options, value, onValueChange, label }) {
  const onKeyDown = (e) => {
    const index = options.findIndex((o) => o.value === value);
    const last = options.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onValueChange(options[next].value);
    e.currentTarget.children[next].focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="inline-flex rounded-full border border-line bg-white p-1"
    >
      {options.map((option) => {
        const checked = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onValueChange(option.value)}
            className={`min-h-11 cursor-pointer rounded-full px-4 font-semibold whitespace-nowrap transition-colors duration-150 max-[359px]:px-2.5 max-[359px]:text-sm sm:px-5 ${
              checked ? 'bg-primary text-white' : 'text-muted hover:text-primary'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
