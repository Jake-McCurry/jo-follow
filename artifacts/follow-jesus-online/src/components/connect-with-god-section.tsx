import { Link } from "wouter"
import { CONNECT_WITH_GOD_RESOURCES } from "@/data/connect-with-god"

const resourceGroups = [0, 4, 8].map((start) => ({
  start,
  resources: CONNECT_WITH_GOD_RESOURCES.slice(start, start + 4),
}))

export function ConnectWithGodSection({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section
      id="connect-with-god"
      aria-labelledby="connect-with-god-heading"
      className="scroll-mt-32"
    >
      <div className="mb-6 text-center">
        <Heading id="connect-with-god-heading" className="mb-4 text-3xl font-bold text-foreground">
          Connect with God
        </Heading>
        <div className="mx-auto h-1 w-16 rounded-full bg-warm-accent" />
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch md:gap-6">
        {resourceGroups.map(({ resources, start }) => (
          <li key={resources[0].title} className="flex overflow-hidden rounded-xl border border-card-border bg-card">
            <ul className="grid w-full grid-rows-4 divide-y divide-warm-200">
              {resources.map((item, itemIndex) => (
                <li key={item.title} className="flex">
                  <Link
                    href={item.href}
                    data-testid={`link-connect-${start + itemIndex}`}
                    className="group flex w-full min-w-0 flex-col justify-center px-4 py-3.5 transition-colors hover:bg-warm-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0095FF] sm:px-5"
                  >
                    <h3
                      title={item.title}
                      className="truncate text-[0.95rem] font-bold leading-snug text-card-foreground group-hover:underline group-hover:underline-offset-4 lg:text-base"
                    >
                      {item.title}
                    </h3>
                    <p
                      title={item.description}
                      className="mt-1 truncate text-sm leading-snug text-muted-foreground"
                    >
                      {item.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
