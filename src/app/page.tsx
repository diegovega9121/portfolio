import { articleLink, getArticles, getProjects, projectLink } from "@/content";
import { PieceList } from "@/ui/components/PieceList";

export default function HomePage() {
  return (
    <>
      <h1 className="text-4xl font-medium">Diego Vega</h1>
      <p className="mt-4 text-xl text-text-secondary">
        Portafolio de ciencia de datos e IA. Sitio en construcción.
      </p>
      <PieceList id="projects" title="Proyectos" items={getProjects().map(projectLink)} />
      <PieceList id="articles" title="Artículos" items={getArticles().map(articleLink)} />
    </>
  );
}
