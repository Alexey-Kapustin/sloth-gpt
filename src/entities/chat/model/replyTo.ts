export function replyTo(text: string): string {
  if (/android|dream|sheep/i.test(text))
    return 'Philip K. Dick leaves the question open. Which part interests you most: empathy, memory, or the boundary between human and machine?';
  if (/hello|hi\b|привет/i.test(text))
    return 'Hello! What would you like to work on today?';
  if (/react|code|component/i.test(text))
    return 'Start with the component’s inputs and the state it owns. Which interaction would you like to implement first?';
  return `I received your message about "${text.slice(
    0,
    100,
  )}". What detail would you like to explore next?`;
}
