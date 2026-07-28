import "./App.css";
import ProfessionalCard from "./components/ProfessionalCard";

const professional = [
  {
    name: "John Doe",
    title: "Software Engineer",
    description:
      "John is a highly skilled software engineer with over 10 years of experience in developing web applications. He specializes in React and Node.js and has a passion for creating user-friendly interfaces.",
  },
  {
    name: "Ram",
    title: "Doctor",
    description:
      "Ram is a dedicated doctor with over 15 years of experience in providing quality healthcare. He specializes in internal medicine and is known for his compassionate approach to patient care.",
  },
  {
    name: "Jane Smith",
    title: "Graphic Designer",
    description:
      "Jane is a creative graphic designer with a keen eye for detail. She has worked on numerous branding projects and is skilled in Adobe Creative Suite, including Photoshop and Illustrator.",
  },
];

function App() {
  return (
    <div className="main-page">
      <h1 className="page-title">Search Professionals</h1>
      <div className="professional-cards-container">
        {professional.map((loopedProfessional, index) => {
          return (
            <ProfessionalCard key={index} professional={loopedProfessional} />
          );
        })}
      </div>
    </div>
  );
}

export default App;
