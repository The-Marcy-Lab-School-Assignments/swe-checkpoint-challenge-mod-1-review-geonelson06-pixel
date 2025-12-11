// Return a URL-friendly "slug": lowercase with hyphens instead of spaces.
// Return null if the title contains banned characters: "!", "#", "?"
const createSlug = (title) => {
  // banned characters
  if (title.includes('!') || title.includes('#') || title.includes('?')) {
    return null;
  }

  // convert to lowercase
  const lower = title.toLowerCase();

  // replace spaces with hyphens
  const slug = lower.split(' ').join('-');

  return slug;
};
