function Hero() {
  return (
  <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20 w-full" data-aos = "fade-up">
  <div className="w-full max-w-[980px] px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
    <img
      src="/profile.jpg"
      alt="Profile"
      className="w-40 h-40 md:w-48 md:h-48 rounded-full mb-6 border-4 border-indigo-500 shadow-xl object-cover mx-auto"
    />
    <h1 className="text-4xl md:text-6xl font-bold text-white mb-3">
      Jaron Ralph Gardo
    </h1>
    <p className="text-lg md:text-xl text-gray-400 mb-6">
      Logical and result-driven Full Stack Developer with military and tech industry experience.
    </p>
   <a
  href="/resume.pdf"
  download
  className="px-6 py-2 rounded bg-indigo-600 hover:bg-indigo-500 text-white transition duration-200 ease-in-out transform hover:scale-105"
>
  Download Resume
</a>

  </div>
</section>

  );
}

export default Hero;
