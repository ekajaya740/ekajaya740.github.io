import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import type { WorkCard } from '@/components/sections/ProjectsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ProofSection } from '@/components/sections/ProofSection';
import { SkillsSection } from '@/components/sections/SkillsSection';

export default function HomeSections({ work }: { work: WorkCard[] }) {
  return (
    <>
      <AboutSection />
      <ProofSection />
      <ExperienceSection />
      <ProjectsSection work={work} />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
