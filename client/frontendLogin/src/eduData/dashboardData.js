// Modules configuration data for a disaster management website with links added
export const modulesData = [
  {
    id: 1,
    title: "Disaster Preparedness Fundamentals",
    description: "Learn essential skills for readiness and safety before any disaster",
    progress: 0,
    totalLessons: 12,
    completedLessons: 0,
    content: [
      {
        type: "video",
        title: "Introduction to Disaster Management",
        duration: "17 min",
        completed: false,
        link: "https://youtube.com/embed/DTqIula_ReU" // Embedded video URL
      },
      {
        type: "reading",
        title: "Creating an Emergency Plan",
        duration: "10 min",
        completed: false,
        link: "/module/1/reading/6" // Placeholder link
      },
      {
        type: "video",
        title: "Building a Go-Kit",
        duration: "15 min",
        completed: false,
        link: "https://www.youtube.com/embed/cUq5dT1IAAk" // Embedded video URL
      },
      {
        type: "quiz",
        title: "Preparedness Quiz",
        duration: "20 min",
        completed: false,
        link: "/module/1/lesson/4"
      },
      {
        type: "video",
        title: "Family Communication Plan",
        duration: "6 min",
        completed: false,
        link: "https://www.youtube.com/embed/YoswpadAb50"
      },
      {
        type: "reading",
        title: "Essential Documents & Supplies",
        duration: "12 min",
        completed: false,
        link: "/module/1/lesson/6"
      },
    ],
  },
  {
    id: 2,
    title: "Natural Disasters: Types & Response",
    description: "Understand specific natural hazards and how to react safely",
    progress: 0,
    totalLessons: 15,
    completedLessons: 0,
    content: [
      {
        type: "video",
        title: "Earthquake Safety: 'Drop, Cover, Hold On'",
        duration: "3 min",
        completed: false,
        link: "https://www.youtube.com/embed/BLEPakj1YTY"
      },
      {
        type: "reading",
        title: "Tsunami and Cyclone Warnings",
        duration: "15 min",
        completed: false,
        link: "/module/2/lesson/2"
      },
      {
        type: "quiz",
        title: "Natural Hazard Assessment",
        duration: "25 min",
        completed: false,
        link: "/module/2/lesson/3"
      },
      {
        type: "video",
        title: "Flood Evacuation Procedures",
        duration: "4 min",
        completed: false,
        link: "https://www.youtube.com/embed/43M5mZuzHF8"
      },
      {
        type: "reading",
        title: "Wildfire and Heatwave Precautions",
        duration: "18 min",
        completed: false,
        link: "/module/2/lesson/5"
      },
    ],
  },
  {
    id: 3,
    title: "Man-Made Disasters & Emergencies",
    description: "Recognize and respond to human-caused emergencies and crises",
    progress: 0,
    totalLessons: 10,
    completedLessons: 0,
    content: [
      {
        type: "reading",
        title: "Fire Safety and Extinguisher Use",
        duration: "12 min",
        completed: false,
        link: "/module/3/lesson/1"
      },
      {
        type: "video",
        title: "Dealing with Power Outages",
        duration: "25 min",
        completed: false,
        link: "https://www.youtube.com/embed/FvUITLIhjgY"
      },
      {
        type: "quiz",
        title: "Emergency Scenario Quiz",
        duration: "15 min",
        completed: false,
        link: "/module/3/lesson/3"
      },
      {
        type: "reading",
        title: "Chemical Spills and Hazardous Materials",
        duration: "30 min",
        completed: false,
        link: "/module/3/lesson/4"
      },
      {
        type: "video",
        title: "Crowd Control and Stampede Safety",
        duration: "20 min",
        completed: false,
        link: "https://www.youtube.com/embed/tZVD9_GLVCs"
      },
    ],
  },
  {
    id: 4,
    title: "Post-Disaster Recovery",
    description: "Learn how to stay safe and recover after an event has occurred",
    progress: 0,
    totalLessons: 18,
    completedLessons: 0,
    content: [
      {
        type: "video",
        title: "First Aid Basics & Triage",
        duration: "28 min",
        completed: false,
        link: "/module/4/lesson/1"
      },
      {
        type: "reading",
        title: "Managing Stress and Trauma",
        duration: "20 min",
        completed: false,
        link: "/module/4/lesson/2"
      },
      {
        type: "quiz",
        title: "Recovery & First Aid Quiz",
        duration: "30 min",
        completed: false,
        link: "/module/4/lesson/3"
      },
      {
        type: "video",
        title: "Shelter & Hygiene Practices",
        duration: "25 min",
        completed: false,
        link: "/module/4/lesson/4"
      },
      {
        type: "reading",
        title: "Reconnecting with Family",
        duration: "22 min",
        completed: false,
        link: "/module/4/lesson/5"
      },
    ],
  },
];

export const dashboardConfig = {
  welcomeMessage: {
    title: "Welcome to Disaster Preparedness!",
    subtitle: "Encourage disaster preparedness in your community",
  },
  stats: {
    totalStudents: "0 students",
    rating: "4.8 rating",
  },
};

export const moduleTemplate = {
  id: 0,
  title: "Module Title",
  description: "Module description",
  progress: 0,
  totalLessons: 0,
  completedLessons: 0,
  content: [
    {
      type: "video",
      title: "Content Title",
      duration: "0 min",
      completed: false,
    },
  ],
};