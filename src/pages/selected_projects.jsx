import NextStepPreview from '../assets/images/NextStep/NextStep-Home.webp';
import FanHubPreview from '../assets/images/FanHub/FanHubPlus-Home.webp';
import TcnMlpPreview from '../assets/images/TCN_MLP_Preview.webp';
import { FiCode, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import AnimatedSection from '../effects/AnimatedSection.jsx';
import HoverCard from '../effects/HoverCard.jsx';
import SmartImage from '../components/SmartImage.jsx';

export default function Projects() {
  const projects = [
    {
      id: 4,
      name: 'NextStep Navigator',
      description:
        'A full-stack AI-powered career guidance platform for career discovery, personalized recommendations, skills roadmaps, and learning resources.',
      url: 'https://nextstep-phi-ruddy.vercel.app',
      image: NextStepPreview,
      tags: ['React', 'Django REST Framework', 'Google Gemini API'],
    },
    {
      id : 3,
      name: 'AI Crop-Climate Prediction and Evaluation',
      description:
        'A deep learning-based application for predicting and evaluating crop yields based on Nigeria 6 geographical region and climate data.',
      url: 'https://nig-climate-with-dl.streamlit.app/',
      image: TcnMlpPreview,
      tags: ['Streamlit', 'Python', 'Tensorflow/Keras'],
    },
  ];

return (
    <section id="projects" className="px-5 py-24 md:px-6">
      <div className="mx-auto max-w-[1200px]">
        <AnimatedSection animation="fade-up" className="mb-8">
          <span className="font-code text-sm text-primary-container">
            // DEPLOYMENTS
          </span>
          <h2 className="mt-2 font-headline text-4xl text-on-surface">
            Selected Projects
          </h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.name}
              animation="fade-up"
              delay={index * 150}
              className="h-full"
            >
              <HoverCard className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-low transition-all duration-300 hover:border-primary-container/50 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)]">
                  <Link
                    to={`/projects/${project.id}`}
                    aria-label={`More details about ${project.name}`}
                    className="absolute inset-0 z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-container focus-visible:outline-offset-[-4px]"
                  />
                  <div className="relative h-64 shrink-0 overflow-hidden border-b border-outline-variant bg-surface-dim">
                    <SmartImage
                      src={project.image}
                      alt={project.name}
                      wrapperClassName="absolute inset-0"
                      className="h-full w-full object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute top-4 right-4 flex items-center gap-2 rounded border border-outline-variant bg-surface/90 px-3 py-1 font-code text-xs text-primary-container backdrop-blur transition-all group-hover:bg-primary-container/10">
                      <div className="h-2 w-2 animate-pulse rounded-full bg-primary-container" />
                      STATUS: DEPLOYED
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-surface-variant px-2 py-1 font-code text-xs text-on-surface-variant transition-all hover:bg-primary-container/10 hover:text-primary-container"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-headline text-2xl text-on-surface transition-colors group-hover:text-primary-container">
                      {project.name}
                    </h3>

                    <p className="mt-2 mb-6 text-base text-on-surface-variant">
                      {project.description}
                    </p>

                    <div className="relative z-20 mt-auto flex items-center justify-between pt-4">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-1 font-code text-sm text-primary-container"
                      >
                        <FiCode size={18} />
                        <span className="relative">
                          View Project
                          <span className="absolute bottom-0 left-0 h-px w-0 bg-primary-container transition-all duration-300 group-hover/link:w-full" />
                        </span>
                      </a>
                      <Link
                        to={`/projects/${project.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-1 font-code text-sm text-primary-container"
                      >
                        More Details
                        <FiArrowRight
                          size={16}
                          className="transition-transform group-hover/link:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </HoverCard>
            </AnimatedSection>
          ))}
        </div>
        {/* Link to Projects Page */}
        <Link
          to="/projects"
          className="group/link mt-5 inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-low px-6 py-3 font-code text-sm text-primary-container transition-all duration-300 hover:border-primary-container/50 hover:bg-primary-container/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)]"
        >
          <span>View More Projects</span>
          <FiArrowRight
            size={18}
            className="transition-transform duration-300 group-hover/link:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}