import { Routes, Route } from "react-router-dom";
import "./css/index.css";
import Home from "./home"; // এটি আপনার মেইন মুভি লিস্ট পেজ
import Homie from "./homie";
import Navbar from "./navber";

function App() {
  return (
    <div>
      <Navbar />
      <main className="flex h-screen gap-3 w-screen justify-center">
        <Routes>
          {/* অ্যাপ ওপেন করলেই যেন Home পেজ দেখায় তার জন্য এই লাইনটি যোগ করুন */}

          <Route path="/homie" element={<Homie />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}
export default App;

// import React from "react";

// export default function App() {
//   return (
//     <div className="text-white bg-gray-900 font-sans">
//       {/* Hero */}
//       <section
//         className="relative flex items-center justify-center text-center h-screen bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://cdn.wallpapersafari.com/84/41/AbC5f3.jpg')",
//         }}>
//         <div className="absolute inset-0 bg-black bg-opacity-60"></div>
//         <div className="relative z-10 px-6">
//           <img
//             src="https://cdn.wallpapersafari.com/50/32/AbC5f3.jpg"
//             alt="Anime avatar"
//             className="w-36 h-36 rounded-full border-4 border-blue-400 mx-auto mb-6"
//           />
//           <h1 className="text-5xl font-bold mb-2">Abdul Hakim</h1>
//           <p className="text-xl mb-6">
//             I create web solutions that solve real problems — built with passion
//             & style.
//           </p>
//           <button
//             onClick={() =>
//               document
//                 .getElementById("projects")!
//                 .scrollIntoView({ behavior: "smooth" })
//             }
//             className="bg-blue-500 text-black hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold transition">
//             See My Work
//           </button>
//         </div>
//       </section>

//       {/* About */}
//       <section className="py-20 px-8 max-w-3xl mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-6">About Me</h2>
//         <p className="leading-relaxed text-lg">
//           I am a web developer dedicated to creating meaningful online
//           experiences. I focus on projects that help students, local
//           communities, and real users. I’m currently preparing for a full‑funded
//           scholarship abroad — and this portfolio shows my journey.
//         </p>
//       </section>

//       {/* Projects */}
//       <section className="py-20 px-6 max-w-4xl mx-auto" id="projects">
//         <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

//         <div className="bg-gray-800 rounded-2xl p-8 mb-8 shadow-lg hover:shadow-xl transition">
//           <h3 className="text-2xl font-semibold mb-3">
//             📚 Student Resource Platform
//           </h3>
//           <p className="mb-3">
//             A platform offering free study materials and notes to help students
//             prepare better and faster.
//           </p>
//           <p className="text-sm text-blue-300 mb-1">
//             ⭐ Helped 200+ students access organized notes.
//           </p>
//           <p className="text-sm text-blue-300">
//             💻 Built with React, Tailwind & AI‑enhanced content.
//           </p>
//         </div>

//         <div className="bg-gray-800 rounded-2xl p-8 mb-8 shadow-lg hover:shadow-xl transition">
//           <h3 className="text-2xl font-semibold mb-3">🏥 Clinic Website</h3>
//           <p className="mb-3">
//             Professional web presence for a local clinic to streamline patient
//             communication.
//           </p>
//           <p className="text-sm text-blue-300 mb-1">
//             📈 Increased patient inquiries by 35%.
//           </p>
//           <p className="text-sm text-blue-300">
//             💻 Created with React & Tailwind.
//           </p>
//         </div>

//         <div className="bg-gray-800 rounded-2xl p-8 mb-8 shadow-lg hover:shadow-xl transition">
//           <h3 className="text-2xl font-semibold mb-3">🧠 AI Planner Tool</h3>
//           <p className="mb-3">
//             A daily productivity planner that uses AI prompts to help students
//             stay focused.
//           </p>
//           <p className="text-sm text-blue-300 mb-1">
//             📊 Used by 100+ students for daily planning.
//           </p>
//           <p className="text-sm text-blue-300">
//             💻 React + Tailwind + AI integrations.
//           </p>
//         </div>
//       </section>

//       {/* Achievements */}
//       <section className="py-20 px-6 max-w-3xl mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-6">Achievements & Goals</h2>
//         <ul className="space-y-3 text-lg">
//           <li>🎓 Target GPA: 5.00 (SSC)</li>
//           <li>🗣️ IELTS Target: 7.5</li>
//           <li>💡 Focus on Web Dev + Impact Projects</li>
//         </ul>
//       </section>

//       {/* Contact */}
//       <section className="py-20 px-6 max-w-3xl mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
//         <p className="mb-2">📧 Email: your.email@example.com</p>
//         <p className="mb-2">💼 GitHub: github.com/yourusername</p>
//         <p>🔗 LinkedIn: linkedin.com/in/yourusername</p>
//       </section>

//       {/* Footer */}
//       <footer className="py-6 text-center bg-gray-800">
//         © 2026 Abdul Hakim. All Rights Reserved.
//       </footer>
//     </div>
//   );
// }
