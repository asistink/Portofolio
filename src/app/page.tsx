import { CopticHero } from "@/components/CopticHero";
import { FooterLedger } from "@/components/FooterLedger";
import { InteractiveQALab } from "@/components/InteractiveQALab";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SkillsAndExperience } from "@/components/SkillsAndExperience";

export default function HomePage() {
  return (
    <>
      <main id="main-content" className="min-h-screen w-full">
        {/* First-viewport Coptic Exposed Binding Dossier Hero */}
        <CopticHero />

        {/* Below-the-fold folio sections inheriting rag-paper & hairline grammar */}
        <div className="relative mx-auto max-w-6xl space-y-16 px-4 pt-14 sm:px-6 lg:space-y-20 lg:px-8 lg:pt-16">
          {/* Interactive QA Verification Workbench */}
          <div id="workbench" className="scroll-mt-8">
            <InteractiveQALab id="qa-workbench" />
          </div>

          {/* Paired blind-tooled double-rule section divider */}
          <div
            aria-hidden="true"
            className="h-[5px] border-y border-[#C7BCAE]"
          />

          {/* Filterable 5-Project Case Study Register */}
          <div id="case-studies" className="scroll-mt-8">
            <ProjectShowcase id="projects" />
          </div>

          {/* Paired blind-tooled double-rule section divider */}
          <div
            aria-hidden="true"
            className="h-[5px] border-y border-[#C7BCAE]"
          />

          {/* Proof-Mapped Skill Matrix, Experience & UGM Education */}
          <div className="scroll-mt-8">
            <SkillsAndExperience id="experience" />
          </div>
        </div>
      </main>

      <FooterLedger />
    </>
  );
}
