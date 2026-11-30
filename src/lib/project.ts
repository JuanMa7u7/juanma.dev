import type { Project } from './schemas.ts';

export function projectHasDetails(project: Project): boolean {
  return Boolean(
    project.problem ||
    project.solution ||
    project.architecture?.length ||
    project.challenges?.length ||
    project.outcomes?.length,
  );
}
