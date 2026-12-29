import { Link, createFileRoute } from '@tanstack/react-router'
import { WhatsAppButton, buttonBase, outlineButton } from '@/components/buttons'
import { Picture } from '@/components/picture'
import { DELIVERY_AREA } from '@/lib/site'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/our-story')({ component: OurStoryPage })

const IMAGES = 'https://files.monstarx.app/u9oloanbc0/public/images/'

const TIMELINE = [
  {
    title: '1990: the stall',
    image: `${IMAGES}story-stall.webp`,
    alt: 'Sketch of a pavement sandwich stall',
    text: 'Balu (Baban Sable) came to Mumbai and learned sandwiches working at a food stall. Then he opened his own, on a Dadar pavement.',
  },
  {
    title: 'The corner shop',
    image: `${IMAGES}story-corner-shop.webp`,
    alt: 'Sketch of the first corner shop',
    text: 'People kept coming back, so he rented a shop on that same corner. Then came pizza, grilled sandwiches and juices, so there was more to share.',
  },
  {
    title: 'Today: three shops',
    image: `${IMAGES}find-three-shops.webp`,
    alt: 'Sketch of three shop fronts side by side',
    text: 'Students came with friends, and office workers with colleagues. Brothers and sisters drop in, kids bring their kids, and joint families are regulars.',
  },
]

function OurStoryPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-14 text-center sm:px-6">
        <h1 className="mx-auto max-w-3xl font-display text-4xl leading-tight text-brick sm:text-5xl">
          Same corner, same chutney since 1990
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
          Balu started with one stall on the pavement. People came back with their friends, and now there are three
          shops in Dadar.
        </p>
        <Picture
          src={`${IMAGES}story-street.webp`}
          alt="Sketch of a stall with customers near an old cinema"
          eager
          className="mt-10 aspect-video"
        />
      </section>

      <section aria-labelledby="timeline-title" className="border-y-2 border-ink bg-mustard/25">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="timeline-title" className="font-display text-3xl text-brick sm:text-4xl">
            First a stall, then a shop, then two more
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {TIMELINE.map((step) => (
              <li key={step.title} className="min-w-0 rounded-3xl border border-line bg-paper p-4 shadow-sm">
                <Picture src={step.image} alt={step.alt} />
                <h3 className="mt-4 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-16 px-4 py-16 sm:px-6">
        <StorySection
          title="The recipe is a secret. The cook isn't."
          image={`${IMAGES}story-chutney.webp`}
          alt="Sketch of a jar of green chutney with a mortar and pestle"
        >
          <p>
            Balu makes every chutney himself, just as he did at the first stall. Ask him what goes in, but don&rsquo;t
            expect an answer.
          </p>
        </StorySection>

        <StorySection
          title="It's still a family shop"
          image={`${IMAGES}story-family.webp`}
          alt="Sketch of three people behind a stall counter"
          caption="Sketching for now. The real family photo goes here."
          flip
        >
          <p>
            Say hello when you come by. Balu runs the shops with his brother-in-law Ramchandra Halde and his son
            Rakesh Sable.
          </p>
        </StorySection>

        <StorySection
          title="Pure veg, and a favourite with Jain families"
          image={`${IMAGES}cat-grills.webp`}
          alt="Sketch of a stacked grilled sandwich on a plate"
        >
          <p>Most sandwiches, grills, pizzas and frankies can be made Jain.</p>
          <Link to="/menu" className={cn(buttonBase, outlineButton, 'mt-5')}>
            See the menu
          </Link>
        </StorySection>
      </div>

      <section aria-labelledby="eat-title" className="bg-brick text-white">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
          <h2 id="eat-title" className="font-display text-3xl sm:text-4xl">
            Enough reading. Time to eat.
          </h2>
          <WhatsAppButton className="mt-6 border-2 border-white" />
          <p className="mt-4 text-lg">{DELIVERY_AREA}</p>
        </div>
      </section>
    </>
  )
}

function StorySection({
  title,
  image,
  alt,
  caption,
  flip = false,
  children,
}: {
  title: string
  image: string
  alt: string
  caption?: string
  flip?: boolean
  children: React.ReactNode
}) {
  return (
    <section className="grid items-center gap-8 md:grid-cols-2">
      <figure className={cn('min-w-0', flip && 'md:order-2')}>
        <Picture src={image} alt={alt} />
        {caption ? <figcaption className="mt-2 text-center text-sm text-muted italic">{caption}</figcaption> : null}
      </figure>
      <div className="min-w-0 text-lg">
        <h2 className="font-display text-3xl text-brick">{title}</h2>
        <div className="mt-4 text-muted">{children}</div>
      </div>
    </section>
  )
}
