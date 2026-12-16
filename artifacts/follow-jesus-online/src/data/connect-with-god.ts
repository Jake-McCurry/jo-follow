export interface TopicMenuLink {
  label: string
  href: string
}

export interface ConnectWithGodResource {
  title: string
  description: string
  href: string
}

export const TOPIC_MENU_LINKS: TopicMenuLink[] = [
  { label: "Bible", href: "/bible/John/1" },
  { label: "Holy Spirit", href: "/gf/walking-in-the-spirit" },
  { label: "Prayer", href: "/prayer" },
  { label: "Promises", href: "/promises" },
  { label: "Knowing God", href: "/knowing-god" },
  { label: "Hope", href: "/hope" },
  { label: "Relationships", href: "/relationships" },
  { label: "Discipleship", href: "https://equip.jesusonline.com" },
  { label: "Books", href: "/gf/" },
  { label: "Videos", href: "/videos" },
]

export const CONNECT_WITH_GOD_RESOURCES: ConnectWithGodResource[] = [
  // Column 1
  {
    title: "Read the Bible",
    description: "Open the Word. Meet the Father.",
    href: "/bible/John/1",
  },
  {
    title: "Knowing God / Topical Concordance",
    description: "A new view of the Father, one topic at a time.",
    href: "/knowing-god",
  },
  {
    title: "Truths Jesus Taught",
    description: "Discover the life-changing words of Jesus and learn to live them out.",
    href: "/jesus-truths",
  },
  {
    title: "Truths the Disciples Taught",
    description: "Discover the foundational truths the early disciples proclaimed and learn to live them out.",
    href: "/disciples-truths",
  },
  // Column 2
  {
    title: "God\u2019s Promises for Hope",
    description: "When feelings fail, His promises still stand.",
    href: "/promises",
  },
  {
    title: "Experiencing God 24/7",
    description: "Practice His presence from first light to last thought.",
    href: "/experiencing-god",
  },
  {
    title: "Prayer Starters",
    description: "Begin the conversation.",
    href: "/prayer",
  },
  {
    title: "The Lord\u2019s Prayer Guide",
    description: "Pray as Jesus taught\u2014one topic at a time.",
    href: "/lords-prayer",
  },
  // Column 3
  {
    title: "God\u2019s Majesty",
    description: "Because of who God is, I worship.",
    href: "/because/gods-majesty",
  },
  {
    title: "Your Identity in Christ",
    description: "Because of who I am in Christ, I belong.",
    href: "/because/your-identity-in-christ",
  },
  {
    title: "The Work of the Holy Spirit",
    description: "Because of what the Spirit does, I walk.",
    href: "/because/the-work-of-the-holy-spirit",
  },
  {
    title: "Faith: Believing God for the Impossible",
    description: "Learn to trust God fully and believe Him for what only He can do.",
    href: "/faith",
  },
]
