import { motion, MotionConfig } from "framer-motion";

const bodycamVideos = [
  { id: "BHt7KniCkvo", title: "Bodycam edit 01" },
  { id: "ZJptMzqWZF8", title: "Bodycam edit 02" },
  { id: "S1aGNd7AUdk", title: "Bodycam edit 03" },
];

const entertainmentVideos = [
  { id: "4_cL_qAvAeA", title: "Entertainment edit 01" },
];

const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.15 },
};

// Viewfinder brackets that frame a video on hover or keyboard focus
const corners = [
  "-left-2 -top-2 rounded-tl-lg border-l-2 border-t-2",
  "-right-2 -top-2 rounded-tr-lg border-r-2 border-t-2",
  "-bottom-2 -left-2 rounded-bl-lg border-b-2 border-l-2",
  "-bottom-2 -right-2 rounded-br-lg border-b-2 border-r-2",
];

function VideoCard({ video, className = "" }) {
  return (
    <motion.article variants={reveal} className={`group min-w-0 ${className}`}>
      <div className="relative transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none">
        {corners.map((position) => (
          <span
            key={position}
            aria-hidden="true"
            className={`pointer-events-none absolute h-6 w-6 border-cyan-400 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100 ${position}`}
          />
        ))}

        <div className="overflow-hidden rounded-xl bg-slate-900 shadow-xl ring-1 ring-white/10 transition-shadow duration-300 group-hover:shadow-2xl group-hover:ring-cyan-400/30">
          <div className="aspect-video bg-black">
            <iframe
              className="h-full w-full border-0"
              src={`https://www.youtube.com/embed/${video.id}?rel=0`}
              title={video.title}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-4">
            <h4 className="min-w-0 text-sm font-semibold text-slate-100">
              {video.title}
            </h4>
            <a
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${video.title} on YouTube`}
              className="shrink-0 rounded text-xs text-slate-400 transition-colors hover:text-cyan-300 focus-visible:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Watch on YouTube
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function CategoryHeader({ label, description }) {
  return (
    <motion.div variants={reveal} className="border-l-2 border-cyan-400 pl-5">
      <h3 className="text-xl font-bold uppercase tracking-widest text-white sm:text-2xl">
        {label}
      </h3>
      <p className="mt-2 max-w-md leading-relaxed text-slate-400">
        {description}
      </p>
    </motion.div>
  );
}

export default function Project() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        className="overflow-hidden bg-slate-950 px-6 py-24 text-white sm:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <motion.header {...inView} variants={reveal}>
            <div className="flex items-center gap-5">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                <span className="mr-3 font-mono text-lg text-cyan-400 sm:text-xl">
                  03.
                </span>
                Work &amp; Projects
              </h2>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-cyan-400 to-transparent opacity-40"
              />
            </div>

            <p className="mt-12 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl sm:leading-tight">
              Video editor specialising in bodycam and true crime.
            </p>
            <p className="mt-4 text-lg text-slate-400">
              I also edit entertainment videos.
            </p>
          </motion.header>

          <motion.div {...inView} variants={group} className="mt-20 sm:mt-24">
            <CategoryHeader
              label="Bodycam"
              description="Police bodycam and true crime stories, edited for YouTube."
            />
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {bodycamVideos.map((video, index) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  // Full width on tablet so the third card is never orphaned
                  className={index === 0 ? "md:col-span-2 lg:col-span-1" : ""}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            {...inView}
            variants={group}
            className="mt-24 grid items-center gap-10 border-t border-white/10 pt-20 lg:grid-cols-2"
          >
            <CategoryHeader
              label="Entertainment"
              description="My editing range beyond crime content."
            />
            <div className="grid gap-8">
              {entertainmentVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
