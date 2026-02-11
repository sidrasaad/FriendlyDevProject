import type { Project } from "~/types";
import type { Route } from "./+types/details";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";

export async function clientLoader({ request, params }: Route.ClientLoaderArgs): Promise<Project> {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/projects/${params.id}`);
    if (!res.ok) {
        throw new Response("Project not found", { status: 404 });
    }
    const project: Project = await res.json();
    return project;
}

export function HydrateFallback() {
    return <div className="text-center text-gray-400 py-20">
        Loading project details...
    </div>;
}
const ProjectDetailsPage = ({ loaderData }: Route.ComponentProps) => {
    const project = loaderData as Project;
    console.log("Project details loaded:", project);
    return (<>
        <Link
            to='/projects'
            className='flex items-center text-blue-400 hover:text-blue-500 mb-6 transition'
        >
            <FaArrowLeft className='mr-2' />
            Back to Projects
        </Link>

        <div className='grid md:grid-cols-2 gap-8 items-start'>
            <div>
                <img
                    src={project.image}
                    alt={project.title}
                    className='w-full rounded-lg shadow-md'
                />
            </div>

            <div>
                <h1 className='text-3xl font-bold text-blue-400 mb-4'>
                    {project.title}
                </h1>

                <p className='text-gray-300 text-sm mb-4'>
                    {new Date(project.date).toLocaleDateString()} • {project.category}
                </p>

                <p className='text-gray-200 mb-6'>
                    {project.description}
                </p>

                <a
                    href={project.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition'
                >
                    View Live Site →
                </a>
            </div>
        </div>
    </>);
}

export default ProjectDetailsPage;