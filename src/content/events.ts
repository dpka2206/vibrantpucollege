const e = (id: string, caption: string) => ({ src: `/images/events/${id}.jpg`, caption });

export const eventGroups = [
  { title: "Vibrant Day", photos: [e("vibrant-day-1", "Stage felicitation"), e("vibrant-day-2", "Honouring guests"), e("vibrant-day-3", "Dance performance"), e("vibrant-day-4", "Cultural show"), e("vibrant-day-5", "Folk and classical art")] },
  { title: "V-Prerana", photos: [e("orientation", "Orientation Programme"), e("soft-skills", "Soft Skills Training"), e("yoga-day", "Yoga Day"), e("meditation-day", "Meditation Day"), e("career-guidance", "Career Guidance")] },
  { title: "V-Programmes", photos: [e("shikshana-chetana", "Vibrant Shikshana Chetana"), e("vigyan-ratna", "Vibrant Vigyan Ratna"), e("sports-day", "Sports Day"), e("rank-holders", "State Rank Holders"), e("adieu", "V-Adieu")] },
  { title: "National & Cultural Days", photos: [e("independence-day", "Independence Day"), e("republic-day", "Republic Day"), e("rajyotsava", "Kannada Rajyotsava"), e("hindi-divas", "Hindi Divas"), e("environment-day", "Environment Day")] },
];
