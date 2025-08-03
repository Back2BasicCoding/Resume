function Experience() {
  return (
    <section className="max-w-4xl mx-auto py-16 px-4" id="experience" data-aos = "flip-left">
      <h2 className="text-3xl font-bold mb-8 text-white">Work Experience</h2>

      <div className="space-y-8">
        <div className="bg-gray-800 p-6 rounded shadow">
          <h3 className="text-xl font-semibold text-indigo-400">Software Developer – Inchcape Digital</h3>
          <p className="text-sm text-gray-400 mb-1">Apr 2022 – Oct 2022 · Pasig City</p>
          <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
            <li>Limited experience with Salesforce development life cycle and integration patterns.</li>
            <li>Developed workflows, triggers, and Apex classes.</li>
            <li>Maintained Visualforce pages and ensured high test coverage.</li>
            <li>Created and migrated test scenarios from sandbox to production.</li>
            <li>Achieved Trailhead Ranger rank in Salesforce.</li>
          </ul>
        </div>

        <div className="bg-gray-800 p-6 rounded shadow">
          <h3 className="text-xl font-semibold text-indigo-400">Junior Web Developer (Internship) – ITECH PFS</h3>
          <p className="text-sm text-gray-400 mb-1">Sep 2019 – Nov 2019</p>
          <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
            <li>Developed websites using WordPress and HTML/CSS templates.</li>
            <li>Performed data entry and digital mapping tasks using GIS tools.</li>
            <li>Created softcopy maps, logos, and helped design website templates.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Experience;
