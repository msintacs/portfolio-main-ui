import { profileData } from '../../data/profile';

export default function FooterInfoSection() {
  return (
    <div className="grid grid-cols-1 gap-8 text-[13px] sm:grid-cols-3">
      <div>
        <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
          EDUCATION
        </h2>
        <ul className="mt-4 space-y-3">
          {profileData.education.map((edu) => (
            <li key={edu.school}>
              <p className="font-medium text-neutral-900">{edu.school}</p>
              <p className="mt-0.5 text-[11.5px] text-neutral-500">
                {edu.major} · {edu.period}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
          CERTIFICATION
        </h2>
        <ul className="mt-4 space-y-3">
          {profileData.certifications.map((cert) => (
            <li key={cert.name}>
              <p className="font-medium text-neutral-900">{cert.name}</p>
              <p className="mt-0.5 text-[11.5px] text-neutral-500">
                {cert.issuer}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
          CONTACT
        </h2>
        <ul className="mt-4 space-y-1.5 text-neutral-700">
          <li>
            <a
              href={`mailto:${profileData.email}`}
              className="transition hover:text-accent hover:underline"
            >
              {profileData.email}
            </a>
          </li>
          <li>
            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-accent hover:underline"
            >
              {profileData.githubLabel}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
