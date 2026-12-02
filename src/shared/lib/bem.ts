type Modifiers = Record<string, boolean | undefined>;

export function bem(block: string) {
  function classes(modifiers?: Modifiers): string;
  function classes(element: string, modifiers?: Modifiers): string;
  function classes(
    elementOrModifiers?: string | Modifiers,
    modifiers?: Modifiers,
  ) {
    const hasElement = typeof elementOrModifiers === 'string';
    const base = hasElement ? `${block}__${elementOrModifiers}` : block;
    const flags = hasElement ? modifiers : elementOrModifiers;
    if (!flags) return base;

    const names = [base];
    for (const [name, enabled] of Object.entries(flags)) {
      if (enabled) names.push(`${base}--${name}`);
    }
    return names.join(' ');
  }

  return classes;
}
