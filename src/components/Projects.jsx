const projects = [
  {
    title: 'Money Detector',
    description: 'A money identification and verification system for visually impaired individuals, built using Arduino and basic electronics.',
    tech: ['Arduino', 'C/C++', 'Hardware'],
  },
  {
    title: 'PC Parts – E-Commerce System',
    description: 'An e-commerce platform for selling PC components, built using HTML, CSS, jQuery, Bootstrap, PHP, and MySQL.',
    tech: ['PHP', 'MySQL', 'jQuery', 'Bootstrap'],
  },
  {
    title: 'HandyMan – Service Provider App',
    description: 'A mobile app developed using Android Studio to connect customers with service professionals.',
    tech: ['Java', 'Android Studio'],
  },
];

function Projects() {
  return (
    <section className="max-w-4xl mx-auto py-16 px-4" id="projects" data-aos ="flip-left">
      <h2 className="text-3xl font-bold mb-8 text-white">Projects</h2>
      <div className="space-y-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-gray-800 p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-indigo-400 mb-2">{project.title}</h3>
            <p className="text-gray-300 mb-2">{project.description}</p>
            <div className="text-sm text-gray-400">
              <strong>Technologies:</strong> {project.tech.join(', ')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;