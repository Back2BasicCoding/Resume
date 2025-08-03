function Contact() {
  return (
    <section className=" min-h-[60vh] max-w-3xl mx-auto py-16 px-4 text-center mt-8" id="contact">
      <h2 className="text-3xl font-bold mb-6 text-white">Contact Me</h2>
      <p className="text-gray-300 mb-4">
        Feel free to reach out for collaboration, job opportunities, or just to say hi.
      </p>
      <div className="text-gray-400 space-y-2">
        <p><strong>Email:</strong> <a href="mailto:jralph.gardo.l@gmail.com" className="text-indigo-400 hover:underline">jralph.gardo.l@gmail.com</a></p>
        <p><strong>Phone:</strong> 0915 954 8173</p>
        <p><strong>Location:</strong> Baguio City, Philippines</p>
        <p>
          <strong>GitHub:</strong>{' '}
          <a
            href="https://github.com/Back2BasicCoding"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:underline"
          >
            github.com/Back2BasicCoding
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;
