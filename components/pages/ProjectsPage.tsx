import React from 'react';
import { ProjectCrew } from '../ProjectCrew';
import type { Project } from '../../types';

interface ProjectsPageProps {
    projects: Project[];
    onToggleTask: (projectId: string, taskId: string) => void;
}

const ProjectsPage: React.FC<ProjectsPageProps> = ({ projects, onToggleTask }) => {
    return (
        <div>
            <h1 className="font-teko text-5xl mb-4">Mission Control Hub</h1>
            <p className="text-gray-400 mb-8">Jejak semua projek strategik anda dari idea hingga selesai. Tukar idea yang dijana AI kepada pelan tindakan.</p>
            <ProjectCrew projects={projects} onToggleTask={onToggleTask} />
        </div>
    );
};

export default ProjectsPage;
