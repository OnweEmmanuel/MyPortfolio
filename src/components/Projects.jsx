import { projects } from "../data.js";
import EasyCryptoScene from "./projects/EasyCryptoScene.jsx";
import InfoDocsScene from "./projects/InfoDocsScene.jsx";
import KepaScene from "./projects/KepaScene.jsx";
import ProjectList from "./projects/ProjectList.jsx";

const byTitle = (title) => projects.find((project) => project.title === title);
const others = projects.filter((project) => !project.scene);

// Stacked scenes cover each other, so tabbing back can land on a control that
// is hidden under a later scene. Bring that control's scene back into view.
function revealCoveredFocus({ target, currentTarget }) {
  if (!target.matches(":focus-visible")) return;
  const scene = target.closest(".scene");
  if (getComputedStyle(scene).position !== "sticky") return;
  const box = target.getBoundingClientRect();
  const onTop = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
  if (target.contains(onTop)) return;

  const scenes = [...currentTarget.children];
  const before = scenes.slice(0, scenes.indexOf(scene)).reduce((sum, el) => sum + el.offsetHeight, 0);
  const top = currentTarget.getBoundingClientRect().top + window.scrollY + before;
  window.scrollTo({ top, behavior: "instant" });
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="scenes" onFocus={revealCoveredFocus}>
        <KepaScene project={byTitle("Kepa")} />
        <EasyCryptoScene project={byTitle("EasyCrypto")} />
        <InfoDocsScene project={byTitle("InfoDocs")} />
      </div>
      <ProjectList projects={others} />
    </section>
  );
}
