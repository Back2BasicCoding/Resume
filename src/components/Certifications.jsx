const certifications = [
  'TESDA Web Design Training',
  'SQL for Data Science – Free Online Upskilling Certificate',
  'SQL Project for Beginners – Free Online Upskilling Certificate',
  'Business Analytics with Excel – Free Online Upskilling Certificate',
  'Civil Service (Professional Eligibility)',
  'Salesforce Trailhead – Ranger Rank'
];

function Certifications() {
  return (
    <section className="max-w-4xl mx-auto py-16 px-4" id="certifications" data-aos = "fade-down">
      <h2 className="text-3xl font-bold mb-8 text-white">Certifications</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-300">
        {certifications.map((cert, index) => (
          <li key={index}>{cert}</li>
        ))}
      </ul>
    </section>
  );
}

export default Certifications;
