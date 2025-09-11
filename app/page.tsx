import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const projectsData = [
  {
    id: 1,
    title: "Anti-Hypertension Pakisaji Website",
    description: "Fullstack Developer role implementing patient CRUD and scheduled WhatsApp messaging.",
    longDescription:
      "Served as a Fullstack Developer on the Anti-Hypertension Pakisaji project. Implemented patient CRUD (Create, Read, Update, Delete) features and a scheduled WhatsApp messaging system to send appointment reminders and health notifications. The project uses Laravel with Inertia.js and React for the frontend, Shadcn UI components for consistent styling, and Twilio API for WhatsApp messaging integration.",
    technologies: ["Laravel", "Inertia.js", "React", "Shadcn UI", "MySQL", "Twilio API"],
    github: "https://github.com/Seosootang/MedicineReminder",
    image: "/assets/images/antihypertension.png",
    features: [
      "Patient management CRUD (create, view, update, delete)",
      "Scheduled WhatsApp messaging for reminders and notifications (Twilio integration)",
      "Inertia + React frontend with server-driven rendering",
      "Responsive UI using Shadcn component library",
      "Secure authentication and role-based access control",
    ],
  },
  {
    id: 2,
    title: "Six Season Musical",
    description: "Fullstack Developer role building a website with authentication, product & category CRUD, and payment gateway integration.",
    longDescription:
      "Worked as a Fullstack Developer on Six Season Musical Project. Implemented user authentication, full CRUD for products and categories, and integrated Xendit payment gateway to enable secure online payments. The application uses Laravel with Inertia.js and React for a server-driven frontend, Shadcn UI for consistent component styling, and Xendit API for payment processing.",
    technologies: ["Laravel", "Inertia.js", "React", "Shadcn UI", "MySQL", "Xendit API"],
    github: "https://github.com/Seosootang/MusicStore",
    image: "/assets/images/sixseasonsmusical.png",
    features: [
      "User authentication and role-based access",
      "Product CRUD (create, view, update, delete)",
      "Category CRUD and management",
      "Payment gateway integration with Xendit",
      "Admin dashboard for product and order management",
      "Responsive UI built with Shadcn component library",
    ],
  },
  {
    id: 3,
    title: "Re-engineering Mayar",
    description: "Fullstack Developer role in a 4-person team implementing webinar CRUD, authentication, and payment gateway.",
    longDescription:
      "Worked as a Fullstack Developer in a 4-person team on the Re-engineering Mayar project. Implemented CRUD functionality for webinars, user authentication, and integrated Xendit payment gateway for paid webinars and services. Built using Laravel with Inertia.js and React, styled with Shadcn UI components for consistent interface, and backed by MySQL for data persistence.",
    technologies: ["Laravel", "Inertia.js", "React", "Shadcn UI", "MySQL", "Xendit API"],
    github: "http://github.com/Seosootang/re-engineering-mayar",
    image: "/assets/images/mayar.png",
    features: [
      "Webinar CRUD (create, schedule, edit, delete)",
      "User authentication and role-based access",
      "Payment gateway integration with Xendit for paid webinars",
      "Admin panel for webinar and user management",
      "Responsive UI using Shadcn component library",
      "Team collaboration features and deployment workflows",
    ],
  },
  {
    id: 4,
    title: "Ventela Barabai",
    description: "Front-end and Back-end Developer role using Flutter and Firebase in a 5-person team.",
    longDescription:
      "Served as both Front-end and Back-end Developer for Ventela Barabai in a 5-person team. Built cross-platform mobile experiences using Flutter and managed data and real-time features using Firebase (Firestore and Authentication). Implemented app features including user authentication, data synchronization, and backend integrations to support the mobile app.",
    technologies: ["Flutter", "Firebase", "Cloud Functions", "Firestore", "Firebase Auth"],
    github: "https://github.com/Dotzler/VentelaBarabai",
    image: "/assets/images/ventela.jpg",
    features: [
      "Cross-platform mobile app built with Flutter",
      "User authentication via Firebase Auth",
      "Realtime data syncing with Firestore",
      "Backend logic with Firebase Cloud Functions",
      "Offline support and data persistence",
      "Collaborative team development (5 members)",
    ],
  },
  {
    id: 5,
    title: "Sneaker Space",
    description: "Mobile e-commerce app for buying and selling a wide variety of sneakers.",
    longDescription:
      "Sneaker Space is a cross-platform mobile marketplace for sneaker enthusiasts. I worked on both front-end and back-end aspects, building product catalogs, shopping cart and checkout flows, and order management. The app supports browsing, searching, wishlists, and secure payments. Implemented real-time features and push notifications via Firebase to keep users informed about order status and promotions.",
    technologies: ["Flutter", "Firebase", "Cloud Functions", "Firestore", "Firebase Auth"],
    github: "https://github.com/Seosootang/SportifyGear",
    image: "/assets/images/sneakerspace.jpg",
    features: ["Product catalog with search and filtering", "Shopping cart, checkout, and secure payments", "Order tracking and push notifications", "User wishlists and favorites", "Seller/product management dashboard"],
  },
  {
    id: 6,
    title: "SimuCourt",
    description: "Practicum website for the Faculty of Law (SimuCourt). Role: QA Tester",
    longDescription:
      "SimuCourt is a practicum web platform developed for the Faculty of Law at Universitas Muhammadiyah Malang. I contributed as a QA Tester and Technical Writer. Creating and executing test plans, reporting and verifying defects, writing test cases, and producing user and developer documentation to ensure a reliable practicum experience. The application uses React for the frontend and Laravel for backend APIs.",
    technologies: ["React", "Laravel", "PHP", "MySQL"],
    image: "/assets/images/simucourt.png",
    features: [
      "Practicum management and case simulation features",
      "QA testing: test plans, test cases, and bug reporting",
      "Technical writing: user guides and developer documentation",
      "Integration between React frontend and Laravel APIs",
      "Accessibility and reliability focus for student use",
      "Collaboration with faculty and students for requirements",
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-900">
      <Header title="Berryl Abyantara" />
      <Hero name="Berryl Abyantara" title="Back-end Developer" description="Welcome to my personal website👋" />
      <About />
      <Projects projects={projectsData} />
      <Contact />
      <Footer />
    </div>
  );
}
