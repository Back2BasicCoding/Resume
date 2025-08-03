const highlights = [
  'Earned Ranger Rank on Salesforce Trailhead',
  'Led group project for HandyMan Service Provider App',
  'Demonstrated leadership and discipline as a P2LT in the military',
  'Built an accessibility-focused project (Money Detector) for the visually impaired',
  'Passed the Civil Service Exam (Professional Level)'
];

function Highlights() {
  return (
    <section className="max-w-4xl mx-auto py-16 px-4 mb-8" id="highlights" data-aos = "fade-up">
      <h2 className="text-3xl font-bold mb-8 text-white">Highlights</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-150">
        {highlights.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default Highlights;
