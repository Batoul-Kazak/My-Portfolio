import machine_learning_uni from "./../../public/images/machine-learning-my-uni.png";
import nlp_course from "./../../public/images/nlp-certificate.png";
import ml_coursera from "./../../public/images/flowers-shop.png";
import version_control from "./../../public/images/gamesHub.png";
import linear_algebra from "./../../public/images/linear-algebra.pdf";
import advanced_react from "./../../public/images/my advanced react certificate.pdf";
import graduation_project_exhibition_cer from "./../../public/images/FMEE Exhibition.pdf";

export const MY_CERTIFICATES = [
  {
    id: "1",
    date: "2024",
    field: "web development",
    name: "Advanced React",
    grantedFrom: "Coursera",
    aquiredBy: "Meta",
    degree: 98,
    description:
      "Focused on building scalable React applications using advanced hooks, Context API, and React Router. Applied performance optimization techniques like memoization and implemented robust component testing with Jest and React Testing Library",
    image: advanced_react,
  },
  {
    id: "2",
    date: "2024",
    field: "machine learning",
    name: "Supervised Learning",
    grantedFrom: "Coursera",
    aquiredBy: "Deeplearning.AI",
    degree: 95,
    description:
      "Completed the foundational course on supervised machine learning, focusing on predictive modeling for both continuous and categorical data. Acquired practical skills in implementing linear regression, logistic regression, and decision tree algorithms using Python and Scikit-learn. Gained a solid understanding of core optimization techniques, including cost functions and gradient descent, to effectively train, tune, and evaluate model performance.",
    image: ml_coursera,
  },
  {
    id: "3",
    date: "2025",
    field: "machine learning",
    name: "Machine Learning",
    grantedFrom: "Damascus University",
    aquiredBy: "Smart",
    degree: 90,
    description:
      "This course provided a rigorous foundation in machine learning, covering supervised and unsupervised learning paradigms alongside an introduction to neural networks. I developed a strong understanding of core algorithms, including Support Vector Machines (SVM) and Structural Risk Minimization (SRM). Furthermore, practical sessions and case studies offered valuable insights into industry-standard AI workflows, effectively bridging theoretical concepts with real-world application.",
    image: machine_learning_uni,
  },
  {
    id: "4",
    date: "2026",
    field: "NLP",
    name: "Natural Language Processing",
    grantedFrom: "Coursera",
    aquiredBy: "Deeplearning.AI",
    degree: 90,
    description:
      "Focused on foundational NLP techniques, including text classification via Naive Bayes and logistic regression, and semantic representation using Word2Vec embeddings. Applied vector space models, cosine similarity, and PCA to practical tasks such as document search and machine translation.",
    image: nlp_course,
  },
  {
    id: "5",
    date: "2026",
    field: "Mathematics",
    name: "Linear Algebra for Machine Learning and Data Science",
    grantedFrom: "Coursera_Deeplearining.AI",
    aquiredBy: "Smart",
    degree: 90,
    description:
      "Built a strong mathematical foundation in vectors, matrices, and linear transformations for machine learning. Applied theoretical concepts computationally using Python and NumPy, with a focus on eigenvalues, eigenvectors, and data science applications.",
    image: linear_algebra,
  },
  {
    id: "6",
    date: "2024",
    field: "CI/CD",
    name: "Version Control",
    grantedFrom: "Coursera",
    aquiredBy: "Meta",
    degree: 90,
    description:
      "Focused on Git/GitHub fundamentals for collaborative development,⁯ including branching, merging, conflict resolution, and repository management best practices.",
    image: version_control,
  },
  {
    id: "6",
    date: "2024",
    field: "CI/CD",
    name: "Version Control",
    grantedFrom: "Coursera",
    aquiredBy: "Meta",
    degree: 90,
    description:
      "Awarded by Damascus University in recognition of our project’s distinction as one of the top-ranked submissions.",
    image: graduation_project_exhibition_cer,
  },
];
