export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  shape: 'sphere' | 'torusKnot' | 'dodecahedron';
}

export const processConfig: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      "Discuss the client's requirements, business challenges and project goals.",
    shape: 'sphere',
  },
  {
    step: '02',
    title: 'Design & Develop',
    description:
      'Create the design, develop the solution and provide progress updates.',
    shape: 'torusKnot',
  },
  {
    step: '03',
    title: 'Launch & Grow',
    description:
      'Test, deploy and support the completed product according to the agreed scope.',
    shape: 'dodecahedron',
  },
];
