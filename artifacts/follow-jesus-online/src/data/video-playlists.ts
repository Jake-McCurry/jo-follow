export interface PlaylistVideo {
  id: string;
  title: string;
}

export interface VideoPlaylist {
  slug: string;
  title: string;
  videos: readonly PlaylistVideo[];
}

export const VIDEO_PLAYLISTS: readonly VideoPlaylist[] = [
  {
    slug: "hope-in-times-of-crisis",
    title: "Hope in Times of Crisis",
    videos: [
      { id: "cIATt88b_MM", title: "Hope in Times of Crisis" },
      { id: "j6NDvGvLgDU", title: "God is Greater Than You Think" },
      { id: "xM-SlFmGQps", title: "God Loves You More Than You Know" },
      { id: "WQpQlkFMwgk", title: "God Keeps His Promises" },
      { id: "SsEQ8L5RoLM", title: "God is Dependable" },
      { id: "wgUGXg91NPg", title: "God Is Always With You" },
      { id: "bjnBFHzL-Hw", title: "God Promises Good Out of Bad" },
      { id: "qTMh6RkueNw", title: "God is Blessing You Today" },
      { id: "bVm3Zm5Xv1A", title: "God Provides for You Daily" },
      { id: "VpqNXJVi6NY", title: "God Has a Good Plan for You" },
      { id: "Pu5ta7Bl648", title: "God Guides Your Steps" },
      { id: "RnamB7uZn4M", title: "God Responds to Prayer" },
      { id: "Z4oCJS7dvu4", title: "God's Help is on the Way" },
      { id: "FXSnt4LeW1U", title: "God Offers Supernatural Power" },
      { id: "Efoi9DlbNQo", title: "God Offers Supernatural Freedom" },
      { id: "AXVd8O3MI84", title: "God Offers Supernatural Peace" },
      { id: "QE1p8oMHTfk", title: "Growing in Tough Times" },
    ],
  },
  {
    slug: "life-in-the-spirit",
    title: "Life In The Spirit",
    videos: [
      { id: "jyrfnhJ7im8", title: "Be Sure You're A Christian (1)" },
      { id: "00p-3kawbps", title: "Be Sure You're A Christian (2)" },
      { id: "MtbBfCongQg", title: "Be Sure You're A Christian (3)" },
      { id: "PlQQ203hrXA", title: "Be Sure You're A Christian (4)" },
      { id: "1IXa5MxBIKc", title: "Experience God's Love (1)" },
      { id: "1EE08x4-_z8", title: "Experience God's Love (2)" },
      { id: "YJ2sady9plY", title: "Experience God's Love (3)" },
      { id: "fsUU6Fep75E", title: "Experience God's Love (4)" },
      { id: "R-x5yIGCmm0", title: "Be Filled with the Holy Spirit (1)" },
      { id: "zDl4o8tdHRE", title: "Be Filled with the Holy Spirit (2)" },
      { id: "M9JPkpg8M00", title: "Be Filled with the Holy Spirit (3)" },
      { id: "7dFf4QM1h0s", title: "Be Filled with the Holy Spirit (4)" },
      { id: "B_jbfBITH4Q", title: "Walk in the Spirit: Be Sure You are Filled with the Holy Spirit (1)" },
      { id: "dh1im2sOc_c", title: "Walk in the Spirit: Be Prepared for Spiritual Conflict (2)" },
      { id: "Wh4Zv2dAy_4", title: "Walk in the Spirit: Know Your Resources as a Child of God (3)" },
      { id: "LiqyRCRlItA", title: "Walk in the Spirit: Faith Blocks Illustration (4)" },
    ],
  },
  {
    slug: "7-habits-deeper-relationship-with-god",
    title: "7 Habits For A Deeper Relationship with God",
    videos: [
      { id: "c2QgWzLjLco", title: "7 Habits for a Deeper Relationship with God" },
      { id: "93VUhqo3a88", title: "Habit 1: Desire God" },
      { id: "jlq4GkQZ3QE", title: "Habit 2: Pursue God" },
      { id: "bYVOjn8mVWo", title: "Habit 3: Know God" },
      { id: "_G0lQpgnEcI", title: "Habit 4: Love God" },
      { id: "5uXmsw4MrWY", title: "Habit 5: Fear God" },
      { id: "2ulB10dIyZ0", title: "Habit 6: Trust God" },
      { id: "Ng8Y_CcC7I0", title: "Habit 7: Enjoy God" },
    ],
  },
  {
    slug: "experience-gods-love",
    title: "Experience God's Love",
    videos: [
      { id: "_OK277lraUg", title: "You Are Precious To God" },
      { id: "w_UUB6dDU60", title: "God, Know My Heart" },
      { id: "YxQQqnHaN6E", title: "Everlasting Lovingkindness" },
      { id: "Kd4wxIqjCz8", title: "God Is Love" },
      { id: "l9zLcyKtZn0", title: "Born To Be Loved" },
    ],
  },
  {
    slug: "5-steps-to-break-destructive-behavior",
    title: "5 Steps to Break Destructive Behavior",
    videos: [
      { id: "2GRTSDSxjhI", title: "5 Steps to Break Destructive Behavior" },
    ],
  },
  {
    slug: "total-life-discipleship-kingdom-perspective",
    title: "Total Life Discipleship - Kingdom Perspective",
    videos: [
      { id: "ysSDA-Aq_ck", title: "Total Life Discipleship: Kingdom Maturity" },
      { id: "M2rPlUzj50Y", title: "Total Life Discipleship: Kingdom Faith" },
      { id: "E78uWvxZOOM", title: "Total Life Discipleship: Kingdom Power - Be Filled with the Holy Spirit" },
      { id: "S-4pXuEF1FI", title: "Total Life Discipleship: Kingdom Power - Walk in the Spirit" },
      { id: "MtX-fFMtXG4", title: "Total Life Discipleship: Kingdom Prayer - Topics" },
      { id: "E46dx0kLSRQ", title: "Total Life Discipleship: Kingdom Prayer - Building Blocks" },
      { id: "You5ArBCx1U", title: "Total Life Discipleship: Kingdom Promises" },
      { id: "gAInNUwcbpU", title: "Total Life Discipleship: Kingdom Authority" },
    ],
  },
];

export function getVideoPlaylist(slug: string): VideoPlaylist | undefined {
  return VIDEO_PLAYLISTS.find((playlist) => playlist.slug === slug);
}

export function playlistThumbnailUrl(playlist: VideoPlaylist): string {
  return `https://i.ytimg.com/vi/${playlist.videos[0].id}/hqdefault.jpg`;
}
