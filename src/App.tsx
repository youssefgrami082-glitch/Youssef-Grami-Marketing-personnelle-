import {useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {ExperienceModal} from './components/ExperienceModal';
import {PassionsSection} from './components/PassionsSection';
import {ContactSection} from './components/ContactSection';
import {VentureLogo} from './components/VentureLogo';
import {
  CONTACT_CHANNELS,
  EDUCATION,
  EXPERIENCES,
  ExperienceCategory,
  ExperienceItem,
  HERO_PILLARS,
  OBJECTIVE_PILLARS,
  PORTFOLIO_IMAGES,
  SKILLS,
} from './data/portfolioData';

type ParcoursFilter = 'all' | ExperienceCategory;
type SkillFilter = 'all' | 'business' | 'digital' | 'langues';

export default function App() {
  const [parcoursFilter, setParcoursFilter] = useState<ParcoursFilter>('all');
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);

  const visibleExperiences =
    parcoursFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) => exp.category === parcoursFilter);

  const visibleSkills =
    skillFilter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === skillFilter);

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#111111]">
      <Header />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-neutral-500">
                  Tunis, Tunisie · Anthropic Approved Claude SMB Trainer
                </p>

                <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-[#111111] sm:text-6xl lg:text-[4rem] lg:leading-[1.03] text-balance">
                  Youssef Grami
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-700 sm:text-xl">
                  Étudiant en management, commercial de terrain, fondateur d’une agence web à Tunis
                  et Anthropic Approved Claude SMB Trainer.
                </p>

                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-neutral-600">
                  J’allie la rigueur du terrain commercial à l’exécution entrepreneuriale : écouter,
                  convaincre, structurer des projets numériques et préparer une ambition industrielle
                  dans l’automobile sportive.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-neutral-700"
                >
                  <span>Me contacter</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#parcours"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#111111]"
                >
                  <span>Voir mon parcours</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] h-full min-h-[380px] overflow-hidden rounded-2xl border border-neutral-200 bg-white lg:aspect-auto">
                <ResilientImage
                  src={PORTFOLIO_IMAGES.portrait}
                  alt="Portrait de Youssef Grami"
                  fallbackLabel="Portrait de Youssef Grami"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* 4-column Pillars Strip directly below the split */}
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_PILLARS.map((pillar) => (
              <div key={pillar.index} className="bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <span className="font-mono tabular-nums font-medium text-[#111111]">
                    {pillar.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#111111]">{pillar.label}</span>
                </div>
                <p className="mt-2 text-sm leading-snug text-neutral-700">{pillar.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div className="overflow-hidden border-y border-neutral-200 bg-white py-3.5">
          <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium text-neutral-500 whitespace-nowrap">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex items-center gap-8">
                <span>Management · ISCAE Manouba</span>
                <span aria-hidden="true">·</span>
                <span>Choufli Cité · Agence Web &amp; IA</span>
                <span aria-hidden="true">·</span>
                <span>tap.tn · E-commerce Tunisie</span>
                <span aria-hidden="true">·</span>
                <span>BNA Assurance · Vente terrain</span>
                <span aria-hidden="true">·</span>
                <span>Z&amp;Y Corporation · Design d’intérieur</span>
                <span aria-hidden="true">·</span>
                <span>Objectif · Marque de voitures de sport</span>
                <span aria-hidden="true">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* À propos */}
        <section id="apropos" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-neutral-500">À propos</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl text-balance">
                Écouter, convaincre, et transformer une idée en projet qui tourne.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-neutral-700 lg:col-span-7">
              <p>
                Je m’appelle Youssef, j’étudie le management à l’ISCAE Manouba et je travaille au
                contact direct des clients en tant que commercial chez BNA Assurance. Je suis
                également Anthropic Approved Claude SMB Trainer.
              </p>
              <p>
                J’ai co-fondé et dirigé une agence de design d’intérieur à Tunis, et je construis
                aujourd’hui Choufli Cité, une agence web et d’automatisation IA pour les PME
                tunisiennes, ainsi que la plateforme e-commerce tap.tn.
              </p>
              <p className="border-t border-neutral-200 pt-6 font-medium text-[#111111]">
                Ce qui me motive : écouter, convaincre, et transformer une idée en projet qui
                tourne.
              </p>
            </div>
          </div>
        </section>

        {/* Parcours */}
        <section
          id="parcours"
          className="scroll-mt-20 border-y border-neutral-200 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wide text-neutral-500">Parcours</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl text-balance">
                  Projets fondés et expériences de terrain.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filtrer le parcours"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-neutral-200 bg-[#FAFAFA] p-1"
              >
                {[
                  {id: 'all' as const, label: 'Tout'},
                  {id: 'entrepreneuriat' as const, label: 'Entrepreneuriat'},
                  {id: 'commercial' as const, label: 'Commercial & Client'},
                ].map((tab) => {
                  const active = parcoursFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setParcoursFilter(tab.id)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        active
                          ? 'bg-[#111111] text-white'
                          : 'text-neutral-600 hover:text-[#111111]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured ventures with imagery (when visible in filter) */}
            {visibleExperiences.some((exp) => exp.featured) && (
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                {visibleExperiences
                  .filter((exp) => exp.featured)
                  .map((exp) => (
                    <article
                      key={exp.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-[#FAFAFA]"
                    >
                      <div>
                        {exp.image && (
                          <div className="aspect-video overflow-hidden border-b border-neutral-200 bg-neutral-100">
                            <ResilientImage
                              src={exp.image}
                              alt={exp.imageAlt ?? exp.organization}
                              fallbackLabel={exp.organization}
                              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                            />
                          </div>
                        )}

                        <div className="p-6 sm:p-7">
                          <div className="flex items-center gap-2 text-xs text-neutral-500">
                            <span className="font-mono tabular-nums font-medium text-[#111111]">
                              {exp.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{exp.role}</span>
                            <span aria-hidden="true">·</span>
                            <span>{exp.subtitle}</span>
                          </div>

                          <div className="mt-3 flex items-center gap-3">
                            <VentureLogo id={exp.id} size="md" />
                            <h3 className="font-display text-2xl font-bold tracking-tight text-[#111111]">
                              {exp.organization}
                            </h3>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                            {exp.summary}
                          </p>

                          <ul className="mt-5 space-y-2 border-t border-neutral-200 pt-4">
                            {exp.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-700"
                              >
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#111111]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.clientUrl && exp.clientName && (
                            <div className="mt-4 border-t border-neutral-200 pt-4 text-xs">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-medium text-neutral-500">
                                  {exp.clientLabel ?? 'Le client le plus important'}
                                </span>
                                <a
                                  href={exp.clientUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-[#111111] underline-offset-4 hover:underline"
                                >
                                  <span>{exp.clientName}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              </div>
                              {exp.clientDescription && (
                                <p className="mt-2 leading-relaxed text-neutral-600">
                                  {exp.clientDescription}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-white px-6 py-4">
                        <button
                          type="button"
                          onClick={() => setSelectedExperience(exp)}
                          className="text-xs font-semibold text-[#111111] underline-offset-4 hover:underline"
                        >
                          Lire le détail complet
                        </button>

                        {exp.url && (
                          <a
                            href={exp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] transition-colors hover:text-neutral-600"
                          >
                            <span>Tap to access</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
              </div>
            )}

            {/* Editorial list for field & managerial experiences */}
            <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {visibleExperiences
                .filter((exp) => !exp.featured)
                .map((exp) => (
                  <article
                    key={exp.id}
                    className="grid gap-4 py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
                  >
                    <div className="sm:col-span-4">
                      <div className="flex items-center gap-2 text-xs text-neutral-500">
                        <span className="font-mono tabular-nums font-medium text-[#111111]">
                          {exp.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.categoryLabel}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#111111]">
                        {exp.role}, {exp.organization}
                      </h3>
                      <p className="mt-0.5 text-xs text-neutral-500">{exp.subtitle}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-neutral-700 sm:col-span-6">
                      {exp.summary}
                    </p>

                    <div className="flex sm:col-span-2 sm:justify-end">
                      <button
                        type="button"
                        onClick={() => setSelectedExperience(exp)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-[#FAFAFA] px-3.5 py-2 text-xs font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-colors hover:border-[#111111] hover:bg-white"
                      >
                        <span>Détails</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>

        {/* Formation */}
        <section id="formation" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 lg:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-neutral-500">Formation</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl text-balance">
              Parcours académique.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span className="font-mono tabular-nums font-medium text-[#111111]">
                      {edu.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#111111]">{edu.period}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#111111]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-neutral-500">{edu.program}</p>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-600">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Passions */}
        <div className="border-t border-neutral-200 bg-[#FAFAFA]">
          <PassionsSection />
        </div>

        {/* Mon Objectif — Light Monochrome Architectural Chapter */}
        <section
          id="objectif"
          className="scroll-mt-20 border-y border-neutral-200 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-neutral-500">Mon objectif</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] text-balance">
                  Créer ma propre marque de voitures de sport.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">
                  Je suis passionné, et même amoureux, de tout ce qui fonctionne avec un moteur
                  thermique. C’est cette passion qui nourrit mon envie de créer ma propre marque.
                  Pour moi, la voiture de sport est l’objet où la technique et l’émotion se
                  rejoignent.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-video overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
                  <ResilientImage
                    src={PORTFOLIO_IMAGES.sportsCar}
                    alt="Concept de voiture de sport à moteur central"
                    fallbackLabel="Concept Marque Automobile"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-8 border-t border-neutral-200 pt-10 lg:grid-cols-12">
              <div className="space-y-4 text-[15px] leading-relaxed text-neutral-700 lg:col-span-6">
                <p>
                  La Formule 1 m’a appris ce que veulent dire la précision et la recherche de la
                  performance. Le design d’intérieur a formé mon œil aux volumes, à la lumière et aux
                  matières. Mes expériences d’entrepreneur m’ont montré comment bâtir une entreprise
                  de zéro, convaincre des clients et faire avancer une équipe.
                </p>
              </div>
              <div className="space-y-4 text-[15px] leading-relaxed text-neutral-700 lg:col-span-6">
                <p>
                  Mon ambition est de réunir tout cela dans une marque à moi : des voitures de sport
                  pensées jusqu’au dernier détail, au design soigné et à la performance assumée.
                  Je sais que le chemin est long. Chaque projet que je mène aujourd’hui, de Choufli
                  Cité à mes études de management, est une étape pour y arriver.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {OBJECTIVE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-xl border border-neutral-200 bg-[#FAFAFA] p-6"
                >
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span className="font-mono tabular-nums font-medium text-[#111111]">
                      {pillar.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Pilier fondateur</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compétences & Langues */}
        <section id="competences" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-neutral-500">Compétences</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl text-balance">
                Savoir-faire terrain, digital et cinq langues.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filtrer les compétences"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-neutral-200 bg-white p-1"
            >
              {[
                {id: 'all' as const, label: 'Tout'},
                {id: 'business' as const, label: 'Business & Terrain'},
                {id: 'digital' as const, label: 'Digital & IA'},
                {id: 'langues' as const, label: 'Langues'},
              ].map((tab) => {
                const active = skillFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSkillFilter(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'bg-[#111111] text-white'
                        : 'text-neutral-600 hover:text-[#111111]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkills.map((skill) => (
              <div key={skill.id} className="flex flex-col justify-between bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                    <span className="font-mono tabular-nums font-medium text-[#111111]">
                      {skill.index}
                    </span>
                    <span>{skill.categoryLabel}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[#111111]">
                    {skill.name}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">{skill.context}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <ContactSection />
      </main>

      <footer className="border-t border-neutral-200 bg-[#FAFAFA] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-neutral-600 sm:flex-row sm:items-center">
          <p>© 2026 Youssef Grami · {CONTACT_CHANNELS.location}</p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#apropos" className="transition-colors hover:text-[#111111]">
              À propos
            </a>
            <a href="#parcours" className="transition-colors hover:text-[#111111]">
              Parcours
            </a>
            <a href="#objectif" className="transition-colors hover:text-[#111111]">
              Objectif
            </a>
            <a href="#top" className="font-semibold text-[#111111] transition-colors hover:text-neutral-600">
              Haut de page
            </a>
          </div>
        </div>
      </footer>

      <ExperienceModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </div>
  );
}
