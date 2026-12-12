import { siteConfig } from "@/content/site";
import { skillGroups } from "@/content/portfolio";

/**
 * Hero readout: the handheld's LCD flattened into one console bar,
 * so the 3D sculpture above it becomes the hero's signature object.
 */
export function StatusDevice() {
  const skills = skillGroups.flatMap((group) => group.items);

  return (
    <div className="y2k-lcd mt-8 flex items-center gap-4 px-4 py-2.5">
      <span className="flex shrink-0 items-center gap-2 text-[0.68rem] tracking-[0.16em]">
        <span className="y2k-led" aria-hidden="true" />
        STATUS: ONLINE
      </span>

      <span className="hidden shrink-0 text-[0.68rem] tracking-[0.12em] text-lcd-fg/70 sm:inline">
        {siteConfig.profile.availability}
      </span>

      <div className="y2k-marquee min-w-0 flex-1 border-0 pt-0">
        <div className="y2k-marquee-track">
          <ul className="y2k-marquee-list text-[0.72rem]">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <ul className="y2k-marquee-list text-[0.72rem]" aria-hidden="true">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
