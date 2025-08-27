export const isVegan = (label) => {
  if (!label) return false;
  const labelLower = label.toLowerCase();
  return (labelLower.includes('vegan friendly') || labelLower.includes('vegan')) && !labelLower.includes('not vegan');
};
