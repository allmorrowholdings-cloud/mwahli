export const surpriseStyles = {
  tree: 'The Wishing Tree',
  parcels: 'Ribbon Parcels',
  evening: 'A Candlelit Celebration',
  film: 'A Note in Motion',
  folded: 'The Folded Letter',
  // BATCH05_PREMIUM
  'hug': 'Virtual hug',
  'birthday': 'Birthday card',
  'graduation': 'Graduation card',
  'condolence': 'Condolence card',
  'anniversary': 'Anniversary card',
  'congratulations': 'Congratulations',
  'gratitude': 'Thank you card',
  'get-well': 'Get well soon',
  'thinking': 'Thinking of you',
  'just-because': 'Just because',
  'new-baby': 'New baby card',
  'wedding': 'Wedding wishes',

};
export type SurpriseStyle = keyof typeof surpriseStyles;
export function isSurpriseStyle(value:string|null):value is SurpriseStyle {
  return value !== null && Object.hasOwn(surpriseStyles,value);
}
