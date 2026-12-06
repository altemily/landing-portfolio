import type { Project } from "../../types/portfolio";

type SmartphoneMockupProps = Pick<Project, "icon" | "screenshot">;

export default function SmartphoneMockup({ icon, screenshot }: SmartphoneMockupProps) {
  return (
    <div className="smartphone-mockup">
      <div className="smartphone-screen">
        {screenshot ? (
          <img className="project-screenshot" src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} loading="lazy" />
        ) : (
          <img className="smartphone-brand" src={icon} alt="" width={64} height={64} />
        )}
      </div>
    </div>
  );
}
