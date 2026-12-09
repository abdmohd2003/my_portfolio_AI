import { siteConfig } from "@/content/site";
import { skillGroups } from "@/content/portfolio";

/** Hero signature piece: a silver handheld with an LCD readout and a skills ticker. */
export function StatusDevice() {
  const skills = skillGroups.flatMap((group) => group.items);

  return (
    <div className="y2k-device min-w-0">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="y2k-grille" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="y2k-led" aria-hidden="true" />
      </div>

      <div className="y2k-lcd px-4 py-4">
        <p className="text-lg tracking-[0.12em]">STATUS: ONLINE</p>
        <p className="mt-1 mb-4 text-base leading-6 text-lcd-fg/90">{siteConfig.profile.availability}</p>

        <div className="y2k-marquee">
          <div className="y2k-marquee-track">
            <ul className="y2k-marquee-list text-sm">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <ul className="y2k-marquee-list text-sm" aria-hidden="true">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="y2k-card px-4 py-3">
          <p className="font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">Primary focus</p>
          <p className="mt-1 text-sm leading-6 text-ink">
            Full-stack product engineering and AI-powered applications.
          </p>
        </div>
        <div className="y2k-card px-4 py-3">
          <p className="font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">Contact</p>
          <p className="mt-1 break-all text-sm leading-6 text-ink">{siteConfig.profile.email}</p>
        </div>
      </div>
    </div>
  );
}
