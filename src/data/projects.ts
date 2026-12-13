export type ProjectCategory = 'all' | 'ai-ml' | 'full-stack' | 'security';

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  tags: string[];
  disclaimer?: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: 'student-attendance-management-system',
    title: 'Student Attendance Management System',
    category: 'full-stack',
    shortDescription:
      'A face-recognition-based attendance management system with three user roles: Student, Teacher, and HOD.',
    fullDescription:
      'A comprehensive role-based academic attendance platform featuring facial verification login, structured 48-hour ticket resolution workflows, academic marks visibility, and assignment distribution.',
    features: [
      'Face detection-based login for students, teachers, and HOD.',
      'Students can raise attendance correction tickets.',
      'Attendance correction requests can be handled within 48 hours.',
      'Students can view their marks and attendance reports.',
      'Teachers can assign assignments to students.',
    ],
    tags: ['PHP', 'JavaScript', 'MySQL', 'Face Recognition'],
  },
  {
    id: 2,
    slug: 'civic-complaint-sorter',
    title: 'Civic Complaint Sorter',
    category: 'ai-ml',
    shortDescription:
      'An intelligent platform that categorizes Indian civic complaints by type and urgency.',
    fullDescription:
      'An automated civic triage system built to route municipal issues efficiently by classifying complaint categories, assigning priority levels, and assisting citizens with public welfare queries.',
    features: [
      'Categorizes complaints based on their type.',
      'Classifies complaints by priority as High or Low.',
      'Includes a chatbot/helpdesk for answering questions about recent government schemes.',
    ],
    tags: ['Classification', 'Priority Triage', 'Helpdesk Chatbot'],
  },
  {
    id: 3,
    slug: 'genart',
    title: 'GenArt',
    category: 'ai-ml',
    shortDescription:
      'An image transformation application that converts normal photographs into distinct artistic styles.',
    fullDescription:
      'A visual style-transfer studio enabling users to transform everyday photographs into curated artistic mediums with clean rendering controls.',
    features: [
      'Supports Anime style transformation.',
      'Supports Watercolor rendering.',
      'Supports Pencil Sketch conversion.',
      'Supports Oil Pastel stylization.',
    ],
    tags: ['Python', 'OpenCV', 'Streamlit'],
  },
  {
    id: 4,
    slug: 'felix-mood-game-recommendation',
    title: 'Felix – Mood-Based Game Recommendation',
    category: 'full-stack',
    shortDescription:
      'An interactive application that suggests games tailored to the mood selected by the user.',
    fullDescription:
      'An interactive recommendation interface designed around emotional context, matching user-selected moods with curated game suggestions.',
    features: [
      'Interactive mood selection workflow.',
      'Personalized game recommendations aligned with the chosen mood.',
    ],
    tags: ['Python', 'OpenCV', 'Pandas', 'JavaScript'],
  },
  {
    id: 5,
    slug: 'firewall-unauthorized-access-detection',
    title: 'Firewall – Unauthorized Access Detection',
    category: 'security',
    shortDescription:
      'A security monitoring application that detects and monitors unauthorized access attempts and sends email alerts.',
    fullDescription:
      'A proactive access-monitoring utility engineered to track suspicious entry attempts in real time and notify administrators promptly through automated email alerts.',
    features: [
      'Detects and monitors unauthorized access attempts.',
      'Sends automated email alerts when suspicious activity occurs.',
    ],
    tags: ['Security Monitoring', 'Email Alerts', 'Access Control'],
  },
  {
    id: 6,
    slug: 'certishield-certificate-verification',
    title: 'CertiShield – Certificate Verification',
    category: 'security',
    shortDescription:
      'An application that analyses certificates and helps identify whether a certificate is genuine or potentially fake.',
    fullDescription:
      'A verification tool focused on document authenticity checks, inspecting submitted certificates to surface indicators of genuine credentials versus potential tampering.',
    features: [
      'Analyses submitted certificates for structural and authenticity signals.',
      'Helps identify whether a certificate is genuine or potentially fake.',
    ],
    tags: ['Document Analysis', 'Verification', 'Fraud Detection'],
  },
  {
    id: 7,
    slug: 'tiny-link',
    title: 'Tiny Link',
    category: 'full-stack',
    shortDescription:
      'A URL shortening application that converts long URLs into shorter, shareable links.',
    fullDescription:
      'A streamlined link-shortening web utility that maps lengthy web addresses into compact, easy-to-share URLs for cleaner distribution.',
    features: [
      'Converts long URLs into shorter, shareable links.',
      'Fast link generation and clean sharing workflow.',
    ],
    tags: ['URL Shortener', 'Web Utility'],
  },
  {
    id: 8,
    slug: 'sleep-quality-predictor',
    title: 'Sleep Quality Predictor',
    category: 'ai-ml',
    shortDescription:
      'An application that monitors sleep-related information, predicts sleep quality, and provides personalized diet chart suggestions.',
    fullDescription:
      'A health-focused predictive tool that evaluates user sleep metrics to estimate sleep quality and pairs insights with tailored nutrition recommendations.',
    features: [
      'Monitors sleep-related information.',
      'Predicts overall sleep quality.',
      'Provides personalized diet chart suggestions.',
    ],
    tags: ['Machine Learning', 'Predictive Analytics', 'Wellness'],
  },
  {
    id: 9,
    slug: 'color-detection',
    title: 'Color Detection',
    category: 'ai-ml',
    shortDescription:
      'An application that detects a color and identifies its exact color name.',
    fullDescription:
      'A computer vision utility that samples pixel color values from visual input and maps them to human-readable color names.',
    features: [
      'Detects target colors accurately from visual input.',
      'Identifies and displays the corresponding color name.',
    ],
    tags: ['Computer Vision', 'Color Recognition'],
  },
  {
    id: 10,
    slug: 'air-doodle',
    title: 'Air Doodle',
    category: 'ai-ml',
    shortDescription:
      'An interactive air-drawing application that allows users to draw, paint, and erase using hand movements in the air.',
    fullDescription:
      'A touchless digital canvas powered by gesture and hand tracking so users can sketch, paint strokes, and erase directly through mid-air hand movements.',
    features: [
      'Draw and paint lines using tracked hand movements in the air.',
      'Switch gestures to erase strokes on the canvas.',
    ],
    tags: ['Computer Vision', 'Hand Tracking', 'Gesture UI'],
  },
  {
    id: 11,
    slug: 'personal-expense-tracker',
    title: 'Personal Expense Tracker',
    category: 'full-stack',
    shortDescription:
      'A personal finance application that helps users manage expenses and improve savings through gamified goals.',
    fullDescription:
      'A personal budgeting and savings companion combining expense tracking, actionable saving guidance, monthly targets, and a reward-driven score system.',
    features: [
      'Track personal expenses.',
      'Get saving tips.',
      'Set monthly savings targets and track progress towards savings goals.',
      'Earn digital coins or scores when savings targets are achieved.',
      'Motivate users through a gamified savings system.',
    ],
    tags: ['Personal Finance', 'Goal Tracking', 'Gamification'],
  },
  {
    id: 12,
    slug: 'birthday-greeting-application',
    title: 'Birthday Greeting Application',
    category: 'full-stack',
    shortDescription:
      'An interactive birthday application featuring virtual cake-cutting, greeting card generation, and celebratory animations.',
    fullDescription:
      'A celebratory web experience built to make remote greetings memorable with interactive virtual cake-cutting, personalized card creation, and smooth celebratory animations.',
    features: [
      'Virtual cake-cutting experience.',
      'Birthday greeting card generation.',
      'Attractive birthday animations.',
    ],
    tags: ['Interactive Media', 'Card Generator', 'Animations'],
  },
  {
    id: 13,
    slug: 'online-product-store',
    title: 'Online Product Store',
    category: 'full-stack',
    shortDescription:
      'An e-commerce application inspired by platforms like Flipkart with product browsing and shopping workflows.',
    fullDescription:
      'A structured retail storefront offering catalog exploration, organized product listings, and an intuitive end-to-end shopping interface.',
    features: [
      'Product browsing across categories.',
      'Structured product listings.',
      'Smooth shopping experience and clean e-commerce interface.',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    id: 14,
    slug: 'product-analyser',
    title: 'Product Analyser',
    category: 'full-stack',
    shortDescription:
      'A product price comparison application that surfaces prices across supported e-commerce websites and recommends the cheapest option.',
    fullDescription:
      'A transparent shopping comparison tool that searches supported marketplaces for a user-entered product, lists verified source links alongside each price, and highlights the lowest available price.',
    features: [
      'User enters a product name to search.',
      'Finds available prices across supported e-commerce websites and displays comparisons.',
      'Recommends the cheapest available option.',
      'Displays the source and direct product link for each price.',
    ],
    disclaimer:
      'Designed strictly to surface real source prices and product links; when live marketplace data is unavailable, the application communicates that clearly instead of showing fabricated prices.',
    tags: ['Price Comparison', 'Data Aggregation', 'E-Commerce'],
  },
  {
    id: 15,
    slug: 'ai-powered-intrusion-detection-system',
    title: 'AI-Powered Intrusion Detection System',
    category: 'security',
    shortDescription:
      'An AI-based cybersecurity application that detects potential network threats and suspicious network activity.',
    fullDescription:
      'An intelligent network security system applying machine learning techniques to flag anomalous traffic patterns, potential intrusions, and suspicious network behavior.',
    features: [
      'Analyses network activity for anomalous behavior.',
      'Detects potential network threats and suspicious traffic.',
    ],
    tags: ['AI', 'Cybersecurity', 'Threat Detection'],
  },
  {
    id: 16,
    slug: 'ai-image-detector',
    title: 'AI Image Detector',
    category: 'ai-ml',
    shortDescription:
      'An application that analyses an image and predicts whether it is AI-generated or a real photograph.',
    fullDescription:
      'A media authenticity classifier built to inspect image characteristics and predict whether an uploaded visual originated from generative AI or a real camera.',
    features: [
      'Analyses visual features of an uploaded image.',
      'Predicts whether the image is AI-generated or a real photograph.',
    ],
    tags: ['Image Analysis', 'AI Detection', 'Machine Learning'],
  },
  {
    id: 17,
    slug: 'age-and-gender-detector',
    title: 'Age and Gender Detector',
    category: 'ai-ml',
    shortDescription:
      'A computer vision application that detects a face and estimates age and predicts gender presentation from facial features.',
    fullDescription:
      'A facial analysis computer vision prototype that locates faces in an image or stream and outputs automated age range and gender presentation predictions.',
    features: [
      'Detects facial regions from visual input.',
      'Estimates approximate age and predicts gender presentation from facial features.',
    ],
    disclaimer:
      'Note: All age and gender outputs are automated computer vision estimates based on visual patterns and may be inaccurate.',
    tags: ['Computer Vision', 'Face Detection', 'Estimation'],
  },
  {
    id: 18,
    slug: 'flowzy',
    title: 'Flowzy',
    category: 'full-stack',
    shortDescription:
      'An application that generates visual diagrams, including Data Flow Diagrams (DFD), Control Flow Diagrams (CFD), and Flowcharts.',
    fullDescription:
      'A structured diagramming workspace that simplifies software architecture and logic visualization by generating clean DFDs, CFDs, and standard flowcharts.',
    features: [
      'Generates Data Flow Diagrams (DFD).',
      'Generates Control Flow Diagrams (CFD).',
      'Generates standard Flowcharts.',
    ],
    tags: ['Diagram Generation', 'DFD / CFD', 'Flowcharts'],
  },
];
