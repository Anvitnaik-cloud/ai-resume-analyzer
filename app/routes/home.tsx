import Navbar from "components/Navbar";
import type { Route } from "./+types/home";
import type { ReactNode } from "react";
import {resumes} from "../../constants";
import Resumecard from "components/Resumecard";

interface Resume {
  id: string;
  // Add other properties as needed
}


export function meta({}: Route.MetaArgs) {
  return [
    { title: "Hiring Call" },
    { name: "description", content: "Land your dream Job!" },
  ];
}

export default function Home() {
  function callbackfn(value: Resume, index: number, array: Resume[]): ReactNode {
    throw new Error("Function not implemented.");
  }

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar />
      <section className="main-section">
        <div className="page-heading">
          <h1>Track your Applications & Resume Ratings</h1>
          <h2>Get instant feedback on your job applications and resume quality.</h2>

        </div>
        

      {resumes.length > 0 && (
        <div className="resume-section">
          {resumes.map((resume) => (
            <Resumecard key={resume.id} resume={resume} />
          ))}
        </div>
      )}
      </section>

    </main>
  );
}
