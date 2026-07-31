export type Project = {
  slug: string
  title: string
  tagline: string
  description: string
  highlights: string[]
  tech: string[]
  category: 'AI / ML' | 'Data Science' | 'Computer Vision' | 'Full Stack'
  image: string
  github?: string
  demo?: string
  featured: boolean
  year: string
  accent: [string, string] 
}

export const projects: Project[] = [
  {
    slug: 'ayurcare',
    title: 'Ayurcare',
    tagline: 'AI-assisted Ayurvedic wellness platform',
    description:
      'A full-stack wellness platform that pairs a curated Ayurvedic remedy knowledge base with an AI assistant. Users describe symptoms in plain language and receive structured, source-linked guidance alongside practitioner booking and a personal health journal.',
    highlights: [
      'Natural-language symptom intake mapped to a structured remedy taxonomy',
      'Authentication, profiles and persisted health history',
      'Responsive, accessible interface built mobile-first',
    ],
    tech: ['React', 'Tailwind CSS', 'Firebase', 'Python', 'NLP'],
    category: 'Full Stack',
    image: '/projects/ayurcare.svg',
    github: 'https://github.com/Aryan772005',
    demo: undefined,
    featured: true,
    year: '2025',
    accent: ['#d0f1d8', '#1f977a'],
  },
  {
    slug: 'customer-churn-prediction',
    title: 'Customer Churn Prediction',
    tagline: 'Predicting who leaves — and why',
    description:
      'An end-to-end classification pipeline that flags customers likely to churn. Covers exploratory analysis, class-imbalance handling, feature engineering and model comparison, finishing with explainability so the business reason behind each prediction is visible.',
    highlights: [
      'Compared Logistic Regression, Random Forest and Gradient Boosting',
      'Handled class imbalance with SMOTE and stratified splits',
      'Feature importance analysis to surface the real churn drivers',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    category: 'AI / ML',
    image: '/projects/churn.svg',
    github: 'https://github.com/Aryan772005',
    featured: true,
    year: '2025',
    accent: ['#1f977a', '#4a7770'],
  },
  {
    slug: 'sales-prediction',
    title: 'Sales Prediction Engine',
    tagline: 'Regression forecasting for revenue planning',
    description:
      'A regression system that forecasts sales from advertising spend and seasonal signals. Includes residual diagnostics, cross-validated model selection and an interactive notebook where budget scenarios can be tested against projected revenue.',
    highlights: [
      'Cross-validated model selection with residual diagnostics',
      'Feature engineering across seasonality and channel spend',
      'Scenario testing for budget allocation decisions',
    ],
    tech: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Plotly'],
    category: 'Data Science',
    image: '/projects/sales.svg',
    github: 'https://github.com/Aryan772005',
    featured: true,
    year: '2025',
    accent: ['#4a7770', '#d0f1d8'],
  },
  {
    slug: 'student-performance-analysis',
    title: 'Student Performance Analysis',
    tagline: 'What actually moves academic outcomes',
    description:
      'A statistical study of the factors correlating with academic performance across demographic, behavioural and socio-economic variables. Combines hypothesis testing with a predictive model and a dashboard that makes the findings legible to non-technical readers.',
    highlights: [
      'Correlation and hypothesis testing across 15+ variables',
      'Predictive scoring model with interpretable coefficients',
      'Visual dashboard summarising the actionable findings',
    ],
    tech: ['Python', 'Pandas', 'Seaborn', 'SciPy', 'Scikit-learn'],
    category: 'Data Science',
    image: '/projects/students.svg',
    github: 'https://github.com/Aryan772005',
    featured: true,
    year: '2024',
    accent: ['#d0f1d8', '#4a7770'],
  },
  {
    slug: 'computer-vision-suite',
    title: 'Computer Vision Suite',
    tagline: 'Real-time tracking, gestures and detection',
    description:
      'A collection of real-time vision modules built on OpenCV and MediaPipe: hand-gesture control, face and landmark detection, motion tracking and a virtual mouse driven entirely by hand position. All modules run live on a standard webcam.',
    highlights: [
      'Hand-gesture recognition driving system volume and cursor control',
      'Face mesh and pose landmark detection at interactive frame rates',
      'Modular design — each detector is independently reusable',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    category: 'Computer Vision',
    image: '/projects/vision.svg',
    github: 'https://github.com/Aryan772005',
    featured: true,
    year: '2025',
    accent: ['#1f977a', '#d0f1d8'],
  },
  {
    slug: 'customer-segmentation',
    title: 'Customer Segmentation',
    tagline: 'Unsupervised clustering for marketing strategy',
    description:
      'Clustering analysis that groups customers into actionable segments using K-Means and hierarchical methods. Optimal cluster count is chosen with elbow and silhouette analysis, and each resulting segment is profiled into a marketing-ready persona.',
    highlights: [
      'Elbow and silhouette analysis for principled cluster selection',
      'PCA-based visualisation of high-dimensional segments',
      'Persona profiles translating clusters into strategy',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    category: 'AI / ML',
    image: '/projects/segmentation.svg',
    github: 'https://github.com/Aryan772005',
    featured: false,
    year: '2024',
    accent: ['#8b6b9c', '#1f977a'],
  },
  {
    slug: 'data-cleaning-pipeline',
    title: 'Data Cleaning Pipeline',
    tagline: 'Reusable preprocessing, automated',
    description:
      'A configurable pipeline that takes raw messy data and returns model-ready output: missing-value strategies, outlier detection, type coercion, encoding and scaling — all driven by a config file, with a quality report emitted at each stage.',
    highlights: [
      'Config-driven — no code changes needed per dataset',
      'Automated data-quality report at every transformation stage',
      'Composable transformers following the Scikit-learn API',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    category: 'Data Science',
    image: '/projects/pipeline.svg',
    github: 'https://github.com/Aryan772005',
    featured: false,
    year: '2024',
    accent: ['#4a7770', '#1f977a'],
  },
]

export const projectCategories = ['All', 'AI / ML', 'Data Science', 'Computer Vision', 'Full Stack'] as const
export type ProjectCategory = (typeof projectCategories)[number]
