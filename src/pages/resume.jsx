import { useRef, useState } from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import AnimatedSection from '../effects/AnimatedSection.jsx';

const EDUCATION_DATA = [
  {
    id: 1,
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'Bells University of Technology',
    location: 'Ota, Ogun State, Nigeria',
    date: '2021 – 2026',
    description: [
      'Focused on Software Engineering, Data Structures & Algorithms, Database Systems, and Distributed Systems.',
      'Active contributor to tech community initiatives and peer development sessions.',
    ],
    skills: ['Software Engineering', 'Algorithms', 'Database Design', 'Distributed Systems'],
  },
];

const EXPERIENCES_DATA = [
  {
    id: 5,
    role: 'Full-Stack Developer',
    company: 'Smmleet',
    website: 'https://smmleet.com',
    date: '2025 – Present',
    location: 'Remote',
    description: [
      'Built Django-based SMS activation and rental workflows using the GrizzlySMS API, including service selection, status tracking, and SMS-code retrieval.',
      'Designed REST API endpoints, models, migrations, views, serializers, and admin tooling for SMS activations.',
      'Optimized dashboard and announcement queries with deferred fields and SQL annotations, reducing page response times.',
      'Modernized the Django dashboard with modular templates, dynamic routing, responsive layouts, and wallet integration across payments and SMS workflows.',
    ],
    skills: ['Python / Django', 'REST API', 'SQL', 'Responsive Design', 'GrizzlySMS API'],
  },
  {
    id: 4,
    role: 'Full-Stack Developer',
    company: 'LeetXender',
    website: null,
    date: '2025 – Present',
    location: 'Remote',
    description: [
      'Redesigned a Django-based customer operations platform with Tailwind CSS and Bootstrap, improving support dashboards, ticketing, chat, and analytics.',
      'Built AJAX-driven CRUD, search, and caching workflows for contacts, automation rules, and campaigns.',
      'Improved inbox filtering, message validation, reply/forward handling, and campaign reporting across email and SMS.',
      'Shipped secure account-management features including password changes, account deletion, and profile validation.',
      'Developed mobile-first dashboards and global search with Python, Django, JavaScript, AJAX, and Chart.js.',
    ],
    skills: [
      'Python / Django',
      'JavaScript / AJAX',
      'Tailwind CSS',
      'Chart.js',
      'HTML5 / CSS3',
      'CSV Integration',
    ],
  },
  {
    id: 3,
    role: 'Full-Stack Software Intern',
    company: 'APTECH',
    website: null,
    date: 'March 2025 – August 2025',
    location: 'Abeokuta, Ogun State, Nigeria',
    description: [
      'Architected and deployed scalable full-stack web applications with Django (e-commerce website) and React frontends.',
      'Designed and optimized relational database schemas using SQL.',
      'Performed data analytics and business intelligence tasks using MS Excel for data analysis.',
    ],
    skills: ['Django', 'React', 'SQL', 'MS Excel'],
  },
];

const TABS = [
  {
    id: 'experience',
    label: 'Experience',
    count: EXPERIENCES_DATA.length,
    entries: EXPERIENCES_DATA,
  },
  {
    id: 'education',
    label: 'Education',
    count: EDUCATION_DATA.length,
    entries: EDUCATION_DATA,
  },
];

export default function Resume() {
  const [activeTab, setActiveTab] = useState('experience');
  const tabRefs = useRef({});

  const activeTabConfig = TABS.find((tab) => tab.id === activeTab) ?? TABS[0];
  const { entries } = activeTabConfig;

  const handleTabKeyDown = (event) => {
    const currentIndex = TABS.findIndex((tab) => tab.id === activeTab);
    let nextIndex = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setActiveTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <section id="resume" className="relative isolate overflow-hidden px-5 py-24 md:px-6">
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-96 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-container/5 blur-[120px]" />

      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <AnimatedSection animation="fade-up" className="mb-8">
          <span className="font-code text-sm text-primary-container">
            // CAREER_LOG
          </span>
          <h2 className="mt-2 font-headline text-4xl text-on-surface">
            Professional Roadmap
          </h2>

          {/* Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Resume sections"
            onKeyDown={handleTabKeyDown}
            className="mt-8 inline-flex rounded-xl border border-outline-variant/40 bg-surface-container-lowest/80 p-1.5 backdrop-blur-md"
          >
            {TABS.map((tab) => {
              const isSelected = tab.id === activeTab;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`resume-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls="resume-panel"
                  tabIndex={isSelected ? 0 : -1}
                  ref={(element) => {
                    tabRefs.current[tab.id] = element;
                  }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                    isSelected
                      ? 'bg-primary-container text-on-primary shadow-lg shadow-primary-container/25'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>
                    {tab.label} ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Timeline Content */}
        <div
          role="tabpanel"
          id="resume-panel"
          aria-labelledby={`resume-tab-${activeTab}`}
          tabIndex={0}
          className="relative"
        >
          <div className="space-y-10">
            {entries.map((item, index) => (
              <AnimatedSection
                key={item.id}
                animation="fade-up"
                delay={index * 120}
              >
                <div className="group relative flex gap-6 md:gap-10">
                  {/* Experience / Education Card */}
                  <div className="flex-1">
                    <div className="group/card relative overflow-hidden rounded-2xl border border-outline-variant/60 bg-surface-container-low/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-primary-container/60 hover:bg-surface-container-low/90 hover:shadow-[0_18px_40px_-16px_rgba(0,240,255,0.28)] md:p-8">
                      {/* Top Accent Line */}
                      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-primary-container/0 to-transparent transition-all duration-500 group-hover/card:via-primary-container" />

                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <h3 className="font-headline text-2xl font-semibold tracking-tight text-on-surface transition-colors group-hover/card:text-primary-container">
                            {item.role || item.degree}
                          </h3>

                          <div className="mt-1 oflex flex-wrap items-center gap-2">
                            <span className="text-base font-semibold text-primary-container">
                              {item.company || item.institution}
                            </span>
                          </div>
                        </div>

                        {/* Date Badge */}
                        <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-outline-variant/50 bg-surface-dim/80 px-3.5 py-1 text-xs font-medium text-on-surface-variant backdrop-blur-sm">
                          <FaCalendarAlt size={12} className="text-primary-container" />
                          <span>{item.date}</span>
                        </div>
                      </div>

                      {/* Location Tag */}
                      {item.location && (
                        <div className="mt-2 flex items-center gap-1.5 text-xs text-on-surface-variant">
                          <FaMapMarkerAlt size={12} className="text-primary-container/70" />
                          <span>{item.location}</span>
                        </div>
                      )}

                      {/* Bulleted Description */}
                      {item.description?.length > 0 && (
                        <ul className="mt-6 max-w-3xl space-y-2.5 text-sm leading-relaxed text-on-surface-variant">
                          {item.description.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-container/60 group-hover/card:bg-primary-container" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tech Stack / Skill Tags */}
                      {item.skills?.length > 0 && (
                        <div className="mt-6 border-t border-outline-variant/30 pt-5">
                          <div className="flex flex-wrap gap-2">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-primary-container/10 bg-primary-container/5 px-3 py-1 text-xs font-medium text-primary-container transition-all duration-200 hover:border-primary-container/40 hover:bg-primary-container/15 hover:shadow-sm"
                              >
                                {/* <span className="h-1 w-1 rounded-full bg-primary-container" /> */}
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
