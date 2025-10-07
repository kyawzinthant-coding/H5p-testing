import React, { useState } from "react";
import { courses } from "./course";

function App() {
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleComplete = () => {
    console.log("Course Completed");
    alert(
      "Course completed! You can optionally enter your email for a certificate."
    );
  };

  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    alert(`Certificate will be sent to: ${email}`);
    setSubmitted(true);
  };

  const selectedCourseData = courses.find((c) => c.id === selectedCourse);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">
        Free Courses
      </h1>

      {/* Course Grid */}
      {!selectedCourse && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-200 cursor-pointer"
              onClick={() => setSelectedCourse(course.id)}
            >
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {course.title}
                </h2>
                <p className="text-gray-600 mt-2">{course.description}</p>
                <button
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCourse(course.id);
                  }}
                >
                  Start Course
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Course Detail / H5P */}
      {selectedCourseData && (
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          <button
            className="mb-4 text-blue-600 hover:underline self-start"
            onClick={() => setSelectedCourse(null)}
          >
            ← Back to Courses
          </button>

          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            {selectedCourseData.title}
          </h2>
          <p className="text-gray-600 mb-6 text-center">
            {selectedCourseData.description}
          </p>

          <div className="w-full rounded-xl overflow-hidden shadow-2xl border border-gray-200 mb-6">
            <iframe
              src={selectedCourseData.h5pEmbed}
              width="100%"
              height="600"
              allow="autoplay *; geolocation *; microphone *; camera *; midi *; encrypted-media *"
              className="block"
              title={selectedCourseData.title}
            ></iframe>
          </div>

          <button
            onClick={handleComplete}
            className="mb-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full shadow-md transition duration-200"
          >
            Complete Course
          </button>

          {!submitted && (
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
                Get Your Certificate
              </h3>
              <p className="text-gray-600 mb-4 text-center">
                Enter your email below if you want to receive a certificate.
                This is optional.
              </p>
              <form
                onSubmit={handleSubmitEmail}
                className="flex flex-col gap-4"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
                <button
                  type="submit"
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition duration-200"
                >
                  Submit
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
