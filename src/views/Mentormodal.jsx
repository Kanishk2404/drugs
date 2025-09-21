import React from "react";

function MentorModal({ mentor, onClose }) {
  if (!mentor) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-blue-900 rounded-xl shadow-2xl max-w-3xl w-full relative flex flex-col p-0">
        <button
          className="absolute top-2 right-2 text-white hover:text-gray-200 text-2xl"
          onClick={onClose}
        >
          &times;
        </button>
        {/* Top Section: Image on left, details on right */}
        <div className="w-full flex flex-row justify-start items-start bg-blue-900 rounded-t-xl pt-8 pb-4 px-8">
          <img
            src={mentor.image}
            alt={mentor.name}
            className="w-40 h-40 object-cover rounded shadow-lg border-4 border-white mr-8"
          />
          <div className="flex-1 flex flex-col justify-start">
            <h2 className="text-2xl font-bold text-green-400 mb-1">{mentor.name}</h2>
            <div className="mb-2 text-lg font-medium">{mentor.title}</div>
            <div className="mb-2 text-sm">{mentor.email}</div>
            <div className="mb-2 text-sm">Location: {mentor.location}</div>
            <div className="mb-2 text-sm">
              <a href={mentor.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-200 underline">LinkedIn</a>
            </div>
            <div className="mb-4 text-sm">{mentor.headline}</div>
          </div>
        </div>
        {/* Details Section */}
        <div className="flex-1 flex flex-col justify-between bg-blue-900 rounded-b-xl px-8 py-6 text-white">
          <div className="mb-3">
            <span className="text-green-400 font-semibold">Areas of expertise</span>
            <div className="text-white text-sm mt-1">{mentor.expertise.join(", ")}</div>
          </div>
          <div className="mb-3">
            <span className="text-green-400 font-semibold">Mentoring On</span>
            <div className="text-white text-sm mt-1">{mentor.mentoringOn.join(", ")}</div>
          </div>
          <div className="mb-3">
            <span className="text-green-400 font-semibold">Mentoring Experience</span>
            <div className="text-white text-sm mt-1">{mentor.experience}</div>
          </div>
          <div className="flex flex-wrap gap-4 mt-2 mb-4">
            <div className="text-white text-xs">Timezone: <span className="font-semibold">{mentor.timezone}</span></div>
            <div className="text-white text-xs">Workshift: <span className="font-semibold">{mentor.workshift}</span></div>
          </div>
          <button className="mt-4 bg-green-500 text-white px-6 py-2 rounded font-semibold hover:bg-green-600 transition self-start">Request for iMentoring</button>
        </div>
      </div>
    </div>
  );
}

export default MentorModal;
