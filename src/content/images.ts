// Locally hosted, licensed photographs of the Levant. Credits: image-credits.html.
export const imageSources = (src: string) => {
  const widths = src.includes('olives.') ? [240, 480, 1200] : [320, 640, src.includes('agriculture.') ? 1472 : 1600]
  const base = `${import.meta.env.BASE_URL}images/`
  return `${base}${src.replace('.webp', '-320.webp')} ${widths[0]}w, ${base}${src.replace('.webp', '-640.webp')} ${widths[1]}w, ${base}${src} ${widths[2]}w`
}

export const images = {
  heroPrimary: 'vocational.webp',
  heroSecondary: 'damascus.webp',
  heroDetail: 'olives.webp',
  vocational: 'vocational.webp',
  reconstruction: 'damascus.webp',
  community: 'classroom.webp',
  solar: 'solar.webp',
  forest: 'olives.webp',
  agriculture: 'agriculture.webp',
  desertification: 'agriculture.webp',
  studyGroup: 'classroom.webp',
  office: 'damascus.webp',
  meeting: 'vocational.webp',
  greenhouse: 'farm.webp',
  classroom: 'classroom.webp',
  group: 'vocational.webp',
  hands: 'vocational.webp',
  engineer: 'solar.webp',
  building: 'damascus.webp',
  construction: 'damascus.webp',
}
