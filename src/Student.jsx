import React from "react";

function Student(props) {
  return (
    <div className="group relative bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-800 shadow-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] flex flex-col">
      
      
      <div className="relative h-60 w-full overflow-hidden bg-slate-800">
        <img
          src={props.image}
          alt={props.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
        
              <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-cyan-400 text-xs font-bold px-3 py-1.5 rounded-full border border-cyan-500/30 shadow-lg">
          {props.badge}
        </span>
      </div>

      
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
              {props.name}
            </h2>
            <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-lg">
              #{props.rollNo}
            </span>
          </div>

        
          <div className="flex flex-wrap gap-1.5 my-3">
            {props.skills.map((skill, i) => (
              <span key={i} className="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700">
                {skill}
              </span>
            ))}
          </div>
        </div>

        
        <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2 text-sm">
          <div className="flex justify-between items-center text-slate-400">
            <span>Course:</span>
            <span className="font-semibold text-slate-200">{props.course}</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Performance:</span>
            <span className="font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-3 py-1 rounded-full text-xs">
              {props.marks} Score
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Student;