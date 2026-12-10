import ExperienceTabs from "@/components/ExperienceTabs";
import SectionHeading from "@/components/SectionHeading";
import { jobs } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section shell" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" index="02" title="Where I've" emphasis="worked" />
      <ExperienceTabs jobs={jobs} />
    </section>
  );
}
