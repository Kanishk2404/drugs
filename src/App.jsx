import React, { useState } from "react";
import MentorCard from "./views/MentorCard";
import mentors from "./models/mockMentor";
import categories from "./models/categories";
import FilterBar from "./views/FilterBar";
import MentorModal from "./views/MentorModal";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("Show All");
  const [modalMentor, setModalMentor] = useState(null);

  // Filter mentors by selected category
  const filteredMentors = selectedCategory === "Show All"
    ? mentors
    : mentors.filter(m => m.tags.includes(selectedCategory));

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center w-full">
      {/* Header */}
      <div className="w-full bg-white shadow-sm py-6 px-4 flex flex-col items-center">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">Areas of iMentoring</h1>
        {/* Filter Bar */}
        <div className="w-full max-w-7xl flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 border rounded transition text-sm font-medium ${selectedCategory === category ? "bg-green-100 text-green-700 border-green-500" : "bg-white text-blue-700 border-blue-300 hover:bg-blue-50"}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Mentor Grid */}
      <div className="w-full max-w-7xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6 py-10 px-4">
        {filteredMentors.map((mentor) => (
          <MentorCard key={mentor.id} mentor={mentor} onClick={setModalMentor} />
        ))}
      </div>

      {/* Modal */}
      <MentorModal mentor={modalMentor} onClose={() => setModalMentor(null)} />
    </div>
  );
}

export default App;