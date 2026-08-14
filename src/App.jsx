import React from "react";
import Student from "./Student";

function App() {
  const students = [
    {
      name: "Rahul Kumar",
      rollNo: "101",
      course: "BCA",
      marks: "85%",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
      badge: "🔥 Top Performer",
      skills: ["React", "Node.js", "UI/UX"]
    },
    {
      name: "Priya Singh",
      rollNo: "102",
      course: "BCA",
      marks: "92%",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
      badge: "⭐ Distinction",
      skills: ["Python", "Machine Learning", "SQL"]
    },
    {
      name: "Amit Sharma",
      rollNo: "103",
      course: "BCA",
      marks: "78%",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      badge: "💡 Creative Thinker",
      skills: ["JavaScript", "HTML/CSS", "Tailwind"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden flex flex-col justify-between">
      
      <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 -right-4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

      
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-12 pb-8 text-center">
        <span className="px-4 py-1.5 text-xs font-semibold uppercase tracking-widest bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-full shadow-lg">
          Student Showcase 2026
        </span>
        <h1 className="text-5xl md:text-6xl font-black mt-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
          Meet Our Achievers
        </h1>
        <p className="text-slate-400 mt-2 text-base md:text-lg">
          Exploring excellence, creativity, and technical brilliance in BCA.
        </p>
      </div>

      
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {students.map((student, index) => (
          <Student
            key={index}
            name={student.name}
            rollNo={student.rollNo}
            course={student.course}
            marks={student.marks}
            image={student.image}
            badge={student.badge}
            skills={student.skills}
          />
        ))}
      </div>

      
    
    </div>
  );
}

export default App;


