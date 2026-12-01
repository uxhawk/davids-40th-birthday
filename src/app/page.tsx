import Link from "next/link";
import { Countdown } from "@/components/countdown";
import { HeroSkyline } from "@/components/hero-skyline";
import { PhotoGallery } from "@/components/photo-gallery";
import { Timeline } from "@/components/timeline";
import { VideoEmbed } from "@/components/video-embed";
import { rsvpIsOpen, site } from "@/content/site";
import { stayPhotos } from "@/content/stay-photos";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Only the signed-in host sees the admin button; guests never do.
  const admin = await isAdmin();
  const open = rsvpIsOpen();
  return (
    <main>
      <section className="relative overflow-hidden px-5 pt-14 text-center">
        <p className="eyebrow">
          {site.country} · {site.dateLabel}
        </p>
        {/* Artwork with the title laid over it. Edge to edge on phones. */}
        {/* Sizes inside are in cqw (percent of the artwork's width) so the title
            always fits the open sky inside the sun outline. */}
        <div className="relative -mx-5 mt-3 [container-type:inline-size] sm:mx-auto sm:max-w-xl">
          <HeroSkyline className="block w-full drop-shadow-[0_0_40px_rgb(255_94_58_/_0.45)] sm:[mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" />
          <h1 className="display absolute inset-x-0 top-[18%] text-cream drop-shadow-[0_3px_0_var(--color-night)]">
            <span className="block text-[7.5cqw]">David&apos;s</span>
            <span className="block text-[25cqw] leading-[0.85] text-gold">
              {/* The "th" hangs off the top right so the 40 stays centered. */}
              <span className="relative inline-block">
                <span className="drop-shadow-[1.2cqw_1.2cqw_0_var(--color-rose)]">40</span>
                <span className="absolute left-full top-[0.06em] ml-[0.03em] text-[0.27em] leading-none drop-shadow-[0.45cqw_0.45cqw_0_var(--color-rose)]">
                  th
                </span>
              </span>
            </span>
          </h1>
        </div>
        <p className="mx-auto mt-6 max-w-sm text-lg text-cream">{site.tagline}</p>
        <div className="mt-4">
          <Countdown to={site.start.toISOString()} />
        </div>
        <div className="mt-7">
          <Link href="/rsvp" className="btn">
            {open ? "RSVP" : "View my RSVP"}
          </Link>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-mute">
            {open ? `Reply by ${site.rsvpDeadlineLabel}` : "RSVPs are closed"}
          </p>
        </div>
        {/* Dunes */}
        <svg viewBox="0 0 600 90" preserveAspectRatio="none" className="mt-10 block h-20 w-[calc(100%+2.5rem)] -mx-5" aria-hidden>
          <path d="M0 60 C120 10 220 80 340 45 S520 20 600 55 V90 H0Z" fill="#3b2f7a" />
          <path d="M0 75 C150 35 260 95 400 62 S540 50 600 70 V90 H0Z" fill="#221850" />
        </svg>
      </section>

      <div className="bg-dusk px-5 pb-16">
        <div className="mx-auto max-w-2xl space-y-12 pt-6">
          <section aria-labelledby="brief">
            <p className="eyebrow">Mission brief</p>
            <h2 id="brief" className="display mt-2 text-3xl text-gold">
              The details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <article className="card !bg-night sm:col-span-2">
                <h3 className="display text-xl text-sun">{site.intro.title}</h3>
                <div className="mt-2 text-sm leading-relaxed text-cream/90">
                  <p>{site.intro.lead}</p>
                  <h4 className="eyebrow mt-5">{site.intro.pointsTitle}</h4>
                  <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-sun">
                    {site.intro.points.map((point) => (
                      <li key={point.label}>
                        <strong className="font-medium text-gold">{point.label}:</strong> {point.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
              <article className="card !bg-night sm:col-span-2">
                <h3 className="display text-xl text-sun">{site.plan.title}</h3>
                <Timeline days={site.plan.days} />
              </article>
              <article className="card !bg-night sm:col-span-2">
                <h3 className="display text-xl text-sun">{site.stay.title}</h3>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-cream/90">
                  {site.stay.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
                <div className="mt-4">
                  <PhotoGallery photos={stayPhotos} />
                </div>
              </article>
            </div>
          </section>

          <section aria-labelledby="watch">
            <p className="eyebrow">Preview</p>
            <h2 id="watch" className="display mt-2 text-3xl text-gold">
              {site.video.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-cream/90">{site.video.blurb}</p>
            <div className="mt-5">
              <VideoEmbed youtubeId={site.video.youtubeId} title={`${site.title} video`} />
            </div>
          </section>

          {/* Maps are hidden for now. To bring them back, render a
              <LocationMap> from components/location-map for each site.locations entry. */}

          <section className="card text-center !border-sun">
            <h2 className="display text-3xl text-gold">{open ? "Are you in?" : "RSVPs are closed"}</h2>
            <p className="mx-auto mt-2 max-w-xs text-sm text-cream/90">
              {open
                ? `Let ${site.host} know by ${site.rsvpDeadlineLabel}. You can change your answer any time before then.`
                : `Contact ${site.host} directly if your plans have changed.`}
            </p>
            <Link href="/rsvp" className="btn mt-5">
              {open ? "RSVP" : "View my RSVP"}
            </Link>
          </section>
        </div>
      </div>

      <footer className="bg-dusk px-5 pb-10 text-center font-mono text-[0.7rem] uppercase tracking-widest text-mute">
        {site.title} · {site.country} {site.start.getUTCFullYear()}
        {admin && (
          <div className="mt-6">
            <Link href="/admin" className="btn btn-quiet">
              View admin
            </Link>
          </div>
        )}
      </footer>
    </main>
  );
}
