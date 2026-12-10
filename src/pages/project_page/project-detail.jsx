import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiExternalLink, FiCheckCircle, FiAlertCircle, FiImage, FiX, FiChevronLeft, FiChevronRight, FiChevronDown } from 'react-icons/fi';
import AnimatedSection from '../../effects/AnimatedSection.jsx';
import SmartImage from '../../components/SmartImage.jsx';
import leetxenderProject from '../../assets/images/leetxender/project.json';
import smmleetProject from '../../assets/images/smmleet/project.json';
import tcnMlpProject from '../../assets/images/tcn-mlp/project.json';
import nextStepProject from '../../assets/images/NextStep/project.json';
import fanHubProject from '../../assets/images/FanHub/project.json';
import routeXProject from '../../assets/images/RouteX/project.json';

const imageAssets = import.meta.glob(
  '../../assets/images/{leetxender,smmleet,tcn-mlp,NextStep,FanHub,RouteX}/**/*.webp',
  {
    eager: true,
    import: 'default'
  }
);

const projectData = [
  leetxenderProject,
  smmleetProject,
  tcnMlpProject,
  nextStepProject,
  fanHubProject,
  routeXProject
].reduce((projects, project) => {
  const resolveImage = (imagePath) =>
    imageAssets[`../../assets/images/${imagePath}`];

  projects[project.id] = {
    ...project,
    image: resolveImage(project.image),
    gallery: project.gallery.map(resolveImage)
  };
  return projects;
}, {});

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectData[id];
  const [activeImage, setActiveImage] = useState(0);
  const [isPortraitActiveImage, setIsPortraitActiveImage] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [showAllContributions, setShowAllContributions] = useState(false);
  const [showAllIssues, setShowAllIssues] = useState(false);
  const thumbnailCarouselRef = useRef(null);

  const closeGallery = () => setIsGalleryOpen(false);

  useEffect(() => {
    setActiveImage(0);
    setShowAllContributions(false);
    setShowAllIssues(false);
  }, [id]);

  useEffect(() => {
    const src = projectData[id]?.gallery[activeImage];
    if (!src) return undefined;

    const image = new Image();
    let isCancelled = false;
    image.onload = () => {
      if (!isCancelled) {
        setIsPortraitActiveImage(image.naturalHeight > image.naturalWidth);
      }
    };
    image.src = src;

    return () => {
      isCancelled = true;
    };
  }, [activeImage, id]);

  useEffect(() => {
    const carousel = thumbnailCarouselRef.current;
    const thumbnail = carousel?.children[activeImage];
    if (!carousel || !thumbnail) return;

    const thumbnailLeft = thumbnail.offsetLeft - carousel.offsetLeft;
    const thumbnailRight = thumbnailLeft + thumbnail.offsetWidth;
    const visibleLeft = carousel.scrollLeft;
    const visibleRight = visibleLeft + carousel.clientWidth;

    if (thumbnailLeft < visibleLeft) {
      carousel.scrollTo({ left: thumbnailLeft, behavior: 'smooth' });
    } else if (thumbnailRight > visibleRight) {
      carousel.scrollTo({
        left: thumbnailRight - carousel.clientWidth,
        behavior: 'smooth'
      });
    }
  }, [activeImage, id]);

  const showPreviousImage = () => {
    setActiveImage((current) => (current - 1 + project.gallery.length) % project.gallery.length);
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % project.gallery.length);
  };

  useEffect(() => {
    if (!isGalleryOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeGallery();
      if (event.key === 'ArrowLeft') showPreviousImage();
      if (event.key === 'ArrowRight') showNextImage();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isGalleryOpen]);

  if (!project) {
    return (
      <section className="px-5 py-24 md:px-6">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="font-headline text-4xl font-bold text-on-surface">
            Project Not Found
          </h2>
          <p className="mt-4 text-on-surface-variant">
            The project you're looking for doesn't exist.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 font-code text-sm text-primary-container hover:underline"
          >
            <FiArrowLeft size={16} />
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="px-5 py-24 md:px-6">
      <div className="mx-auto max-w-[1200px]">
        {/* Back Link */}
        <AnimatedSection animation="fade-up">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 font-code text-sm text-primary-container hover:underline mb-8 transition-transform"
          >
            <FiArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </Link>
        </AnimatedSection>

        {/* Hero Section */}
        <AnimatedSection animation="fade-up" className="mb-16">
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div className="w-full lg:w-1/2">
              <div className="group relative h-72 sm:h-80 rounded-3xl overflow-hidden border border-outline-variant bg-surface-dim shadow-xl">
                <SmartImage
                  src={project.image}
                  alt={project.title}
                  eager
                  wrapperClassName="absolute inset-0"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-outline-variant bg-surface/90 px-3.5 py-1.5 font-code text-xs text-primary-container backdrop-blur-md shadow-lg">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-primary-container" />
                  STATUS: DEPLOYED
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-code text-xs text-primary-container font-semibold uppercase tracking-wider mb-2">
                {project.highlight}
              </span>
              <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface leading-tight">
                {project.title}
              </h1>
              <p className="mt-4 text-on-surface-variant leading-relaxed text-base sm:text-lg">
                {project.overview}
              </p>
              
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map(tech => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface-variant shadow-sm hover:border-primary-container/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-primary-container/10 border border-primary-container/20 font-code text-sm text-primary-container hover:bg-primary-container/20 transition-all shadow-sm hover:shadow"
                >
                  <FiExternalLink size={16} />
                  View Live Project
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Project Gallery */}
        <AnimatedSection animation="fade-up" className="mb-16" id="project-gallery">
          <span className="font-code text-sm text-primary-container">
            // GALLERY
          </span>
          <h2 className="mt-2 font-headline text-2xl font-bold text-on-surface">
            Project Gallery
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6">
            <div>
              <button
                type="button"
                onClick={() => setIsGalleryOpen(true)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-low text-left"
                aria-label={`Open ${project.title} gallery in full view`}
              >
                <div
                  className={`relative overflow-hidden bg-surface-dim ${
                    isPortraitActiveImage
                      ? 'mx-auto h-[75vh] w-full max-h-[700px] max-w-[450px]'
                      : 'aspect-[16/9]'
                  }`}
                >
                  <SmartImage
                    src={project.gallery[activeImage]}
                    alt={`${project.title} screenshot ${activeImage + 1}`}
                    eager
                    wrapperClassName="absolute inset-0"
                    className={`h-full w-full ${isPortraitActiveImage ? 'object-contain' : 'object-cover group-hover:scale-105'} opacity-85 transition duration-700 group-hover:opacity-100`}
                  />
                </div>
                <span className="absolute bottom-4 right-4 rounded-lg border border-outline-variant bg-surface/90 px-3 py-2 font-code text-xs text-primary-container backdrop-blur">
                  Open full view
                </span>
              </button>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPreviousImage}
                  disabled={project.gallery.length < 2}
                  aria-label="Show previous screenshot"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-low text-on-surface transition hover:border-primary-container hover:text-primary-container disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronLeft size={18} />
                </button>
                <div
                  ref={thumbnailCarouselRef}
                  className="flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  aria-label="Project screenshots"
                >
                  {project.gallery.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      className={`relative aspect-[16/10] basis-[calc((100%_-_0.75rem)/2)] shrink-0 snap-start overflow-hidden rounded-lg border bg-surface-dim transition sm:basis-[calc((100%_-_1.5rem)/3)] ${
                        activeImage === index
                          ? 'border-primary-container shadow-[0_0_12px_rgba(0,240,255,0.18)]'
                          : 'border-outline-variant opacity-65 hover:border-primary-container/60 hover:opacity-100'
                      }`}
                      aria-label={`Show screenshot ${index + 1}`}
                      aria-pressed={activeImage === index}
                    >
                      <SmartImage
                        src={image}
                        alt=""
                        wrapperClassName="absolute inset-0"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={showNextImage}
                  disabled={project.gallery.length < 2}
                  aria-label="Show next screenshot"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-low text-on-surface transition hover:border-primary-container hover:text-primary-container disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronRight size={18} />
                </button>
              </div>
              <p className="mt-3 font-code text-xs text-on-surface-variant">
                {project.title} / screenshot {activeImage + 1} of {project.gallery.length}
              </p>
            </div>
            {/* <div className="rounded-2xl border border-outline-variant bg-surface-container-low p-6">
              <p className="font-code text-xs uppercase tracking-wider text-primary-container">
                Project snapshot
              </p>
              <h3 className="mt-3 font-headline text-xl font-bold text-on-surface">
                {project.highlight}
              </h3>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-outline-variant bg-surface-dim px-3 py-1.5 text-xs text-on-surface-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div> */}
          </div>
        </AnimatedSection>

        {isGalleryOpen && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} gallery full view`}
            onClick={closeGallery}
          >
            <div
              className="relative flex h-full w-full max-w-6xl items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={project.gallery[activeImage]}
                alt={`${project.title} screenshot ${activeImage + 1}`}
                className="max-h-[85vh] max-w-full rounded-xl border border-outline-variant object-contain shadow-2xl"
              />
              <button
                type="button"
                onClick={closeGallery}
                aria-label="Close full view"
                className="absolute right-0 top-0 rounded-full border border-outline-variant bg-surface-container-high p-3 text-on-surface transition hover:border-primary-container hover:text-primary-container"
              >
                <FiX size={22} />
              </button>
              <button
                type="button"
                onClick={showPreviousImage}
                aria-label="Show previous screenshot"
                className="absolute left-0 rounded-full border border-outline-variant bg-surface-container-high p-3 text-on-surface transition hover:border-primary-container hover:text-primary-container sm:left-4"
              >
                <FiChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={showNextImage}
                aria-label="Show next screenshot"
                className="absolute right-0 rounded-full border border-outline-variant bg-surface-container-high p-3 text-on-surface transition hover:border-primary-container hover:text-primary-container sm:right-4"
              >
                <FiChevronRight size={24} />
              </button>
              <span className="absolute bottom-0 rounded-full border border-outline-variant bg-surface-container-high px-4 py-2 font-code text-xs text-on-surface-variant">
                {activeImage + 1} / {project.gallery.length}
              </span>
            </div>
          </div>
        )}

        {/* Roles Section */}
        <AnimatedSection animation="fade-up" className="mb-16">
          <span className="font-code text-sm text-primary-container">
            // ROLES
          </span>
          <h2 className="mt-2 font-headline text-2xl font-bold text-on-surface">
            Roles & Responsibilities
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.roles.map((role, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-5 rounded-2xl bg-surface-container-low border border-outline-variant hover:border-outline transition-all shadow-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary-container/10 text-primary-container font-code font-bold text-sm">
                  0{idx + 1}
                </span>
                <p className="text-on-surface-variant text-sm leading-relaxed">{role}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Contributions Section */}
        <AnimatedSection animation="fade-up" className="mb-16">
          <span className="font-code text-sm text-primary-container">
            // CONTRIBUTIONS
          </span>
          <h2 className="mt-2 font-headline text-2xl font-bold text-on-surface">
            Key Contributions
          </h2>
          <div id="project-contributions" className="mt-6 space-y-4">
            {(showAllContributions
              ? project.contributions
              : project.contributions.slice(0, 3)
            ).map((contribution, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-5 rounded-2xl bg-surface-container-low border border-outline-variant hover:border-outline transition-all shadow-sm"
              >
                <FiCheckCircle className="text-primary-container shrink-0 mt-1" size={20} />
                <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">{contribution}</p>
              </div>
            ))}
          </div>
          {project.contributions.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAllContributions((showAll) => !showAll)}
              aria-expanded={showAllContributions}
              aria-controls="project-contributions"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-low px-4 py-2 font-code text-sm text-primary-container transition hover:border-primary-container/60 hover:bg-primary-container/10"
            >
              {showAllContributions ? 'Show less' : 'Read more'}
              <FiChevronDown
                size={16}
                className={`transition-transform ${showAllContributions ? 'rotate-180' : ''}`}
              />
            </button>
          )}
        </AnimatedSection>

        {/* Issues Resolved Section */}
        <AnimatedSection animation="fade-up" className="mb-16">
          <span className="font-code text-sm text-primary-container">
            // ISSUES_RESOLVED
          </span>
          <h2 className="mt-2 font-headline text-2xl font-bold text-on-surface">
            Issues Resolved & Engineering Decisions
          </h2>
          <div id="project-issues-resolved" className="mt-6 space-y-6">
            {(showAllIssues
              ? project.issuesResolved
              : project.issuesResolved.slice(0, 3)
            ).map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-surface-container-low border border-outline-variant overflow-hidden shadow-sm"
              >
                <div className="p-5 sm:p-6 border-b border-outline-variant/40 bg-surface-dim/40 flex gap-4 items-start">
                  <FiAlertCircle className="text-amber-500 shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="font-headline text-xs font-bold text-amber-500 uppercase tracking-wider mb-1">
                      Challenge / Issue
                    </h3>
                    <p className="text-on-surface text-sm sm:text-base leading-relaxed font-medium">
                      {item.issue}
                    </p>
                  </div>
                </div>
                <div className="p-5 sm:p-6 bg-primary-container/5 flex gap-4 items-start">
                  <FiCheckCircle className="text-primary-container shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="font-headline text-xs font-bold text-primary-container uppercase tracking-wider mb-1">
                      Solution & Impact
                    </h3>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                      {item.resolution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {project.issuesResolved.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAllIssues((showAll) => !showAll)}
              aria-expanded={showAllIssues}
              aria-controls="project-issues-resolved"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-low px-4 py-2 font-code text-sm text-primary-container transition hover:border-primary-container/60 hover:bg-primary-container/10"
            >
              {showAllIssues ? 'Show less' : 'Read more'}
              <FiChevronDown
                size={16}
                className={`transition-transform ${showAllIssues ? 'rotate-180' : ''}`}
              />
            </button>
          )}
        </AnimatedSection>

        {/* Bottom CTA */}
        <AnimatedSection animation="fade-up" className="mt-20 text-center border-t border-outline-variant/50 pt-10">
          <span className="font-code text-sm text-primary-container">
            // NAVIGATION
          </span>
          <h2 className="mt-2 font-headline text-xl font-bold text-on-surface">
            Continue Exploring
          </h2>
          <p className="mt-4 text-on-surface-variant mb-4 text-sm sm:text-base">
            Interested in exploring other pieces of work?
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container-low border border-outline-variant font-code text-sm text-on-surface hover:bg-surface-dim transition-all shadow-sm"
          >
            <FiArrowLeft size={16} />
            Back to All Projects
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}