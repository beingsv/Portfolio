import SectionHeading from "@/components/SectionHeading";
import { skills } from "@/data/portfolio";

export default function Toolkit() {
  return (
    <section id="stack" className="section shell" aria-labelledby="stack-title">
      <SectionHeading id="stack-title" index="04" title="The" emphasis="toolkit" />
      <div className="toolkit">
        {skills.map((group) => (
          <div key={group.label} className="toolkit__group reveal">
            <h3 className="toolkit__label">{group.label}</h3>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
