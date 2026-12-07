window.REA = window.REA || {};
REA.config = {
  name: 'Chelsea Kate Casing',
  github: '',
  githubProfileUrl: '',
  githubUser: '',
  email: 'chelseakatecasing@gmail.com',
  fallbackRepoCount: 0
};

REA.projects = [
  {
    id: 'cacao',
    index: '01',
    title: 'Cacao Black Pod Rot Severity Classification',
    status: 'Ongoing team thesis',
    statusKind: 'Research',
    short: 'A research project on visible cacao pod disease severity.',
    desc: 'A group thesis project developing and evaluating a Convolutional Neural Network approach for classifying Black Pod Rot severity in cacao pods.',
    tech: ['CNN', 'Bayesian HPO', 'Python', 'Flutter'],
    repo: null,
    repoLabel: 'Group research project',
    demo: null,
    accent: '#c4452d',
    problem: 'Black Pod Rot can seriously affect cacao production. The research focuses on classifying visible symptoms into useful severity categories.',
    purpose: 'The study compares a baseline CNN with a Bayesian hyperparameter-optimized CNN using Low, Moderate, and Severe severity classes.',
    build: [
      'Collaborative thesis research focused on Black Pod Rot in cacao pods',
      'Research documentation and organization of study materials',
      'Severity categories include Low, Moderate, and Severe',
      'The study evaluates a baseline CNN against a Bayesian-optimized CNN'
    ],
    current: 'This is ongoing group research. Final model results and evaluation have not yet been established.',
    shots: []
  },
  {
    id: 'gnlr',
    index: '02',
    title: 'Gender-Neutral Language Recognizer',
    status: 'Academic group project',
    statusKind: 'Project',
    short: 'A language tool that helps identify gender-specific wording.',
    desc: 'A group project exploring a web-based tool that checks text for configured gender-specific terms and offers gender-neutral alternatives.',
    tech: ['Python', 'Flask', 'Finite State Automata', 'HTML', 'CSS'],
    repo: null,
    repoLabel: 'Academic group project',
    demo: null,
    accent: '#ece4d4',
    problem: 'Gender-specific wording can appear in documents and written communication, and may be overlooked during editing.',
    purpose: 'The project explores how configured terms and matching rules can help users notice gendered language and consider neutral alternatives.',
    build: [
      'Review text for configured gender-specific terms',
      'Identify matching words and phrases',
      'Present suggested gender-neutral alternatives where available',
      'Support more inclusive document review'
    ],
    current: 'Academic group project. Individual technical responsibilities are not specified in this portfolio.',
    shots: []
  },
  {
    id: 'void',
    index: '03',
    title: 'Food Services and Hospitality Website',
    status: 'Class group assignment',
    statusKind: 'Coursework',
    short: 'A website project focused on local hospitality services.',
    desc: 'A class website project focused on Food Services and Hospitality in Guindulman, with attention to presenting local services and organizing useful website information.',
    tech: ['Research', 'Document analysis', 'Content organization'],
    repo: null,
    repoLabel: 'Class group assignment',
    demo: null,
    accent: '#d89b3c',
    problem: 'Visitors need clear and organized information when exploring food, accommodation, and hospitality services in a local area.',
    purpose: 'The project explores how a website can present local food and hospitality information in an accessible format.',
    build: [
      'Document analysis and organization of project information',
      'Support the team by keeping content and requirements clear',
      'Focus on Food Services and Hospitality in Guindulman',
      'Contribute to a structured class website project'
    ],
    current: 'Course group assignment. Chelsea’s recorded role for this task is document analyst.',
    shots: []
  }
];

REA.extraScreens = [
  { id: 'identity', title: 'Academic profile', kind: 'identity' },
  { id: 'code', title: 'Learning and project work', kind: 'code' }
];

REA.toolkit = [
  {
    name: 'Research and documentation',
    items: ['Research documentation', 'Document analysis', 'Information organization', 'Academic writing']
  },
  {
    name: 'Collaboration',
    items: ['Team communication', 'Task coordination', 'Content review', 'Presentation preparation']
  },
  {
    name: 'Currently learning',
    items: ['HTML', 'CSS', 'JavaScript', 'Web development']
  }
];
