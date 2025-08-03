const skills = [
  'JavaScript',
  'PHP',
  'HTML',
  'CSS',
  'Basic Python',
  'Git',
  'SQL',
  'Apex',
  'Salesforce',
  'Arduino',
];

function Skills() {
  return (
    <section className="max-w-4xl mx-auto py-16 px-4 sm:px-6 md:px-8" id="skills" data-aos = "fade-up">
      <h2 className="text-3xl font-bold mb-8 text-white text-left">Skills & Tools</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-gray-200">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-800 hover:bg-gray-700 py-4 px-2 rounded text-center shadow transition duration-200"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
