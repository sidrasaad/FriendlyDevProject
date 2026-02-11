
import type { Route } from "./+types/index";
import FeaturedProjects from "~/components/FeaturedProjects";
import type { Project } from "~/types";
import AboutPreview from "~/components/AboutPreview";
import type { PostMeta } from "~/types";
import LatestPosts from "~/components/LatestPosts";


export function meta({ }: Route.MetaArgs) {
  return [
    { title: "The Friendly Dev | Welcome" },
    { name: "description", content: "Custom Website developement" },
  ];
}

export async function loader({ request }: Route.LoaderArgs): Promise<{ projects: Project[]; posts: PostMeta[] }> {

  const url = new URL(request.url);

  const [projectRes, postRes] = await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/projects`),
    fetch(new URL('/posts-meta.json', url))

  ]);

  if (!projectRes.ok || !postRes.ok) {
    throw new Error('Failed to fetch projects or posts');
  }

  const [projects, posts] = await Promise.all([
    projectRes.json(),
    postRes.json()
  ]);

  return { projects, posts };
}
const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const { projects, posts } = loaderData as { projects: Project[]; posts: PostMeta[] };
  return <>
    <FeaturedProjects projects={projects} count={2} />
    <AboutPreview />
    <LatestPosts posts={posts} limit={5} />
  </>;
}

export default HomePage;


//console.log("Home page rendered");
// const now = new Date().toISOString();
// if (typeof window === "undefined") {
//   console.log("Server render at: ", now);
// }
// else {
//   console.log("Client hydration at: ", now);
// }
// console.log(window.scrollX); // window is not avaiable on server

// useEffect(() => {
//   console.log(window.scrollX);
// }, []);