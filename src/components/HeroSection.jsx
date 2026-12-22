import authorImage from "../assets/author-image.jpeg";

export function HeroSection() {
  return (
    <section className="w-full bg-[#F9F8F6] px-6 lg:px-[120px] py-10 lg:py-[60px] flex justify-center">
      <div className="w-full max-w-[1200px] lg:h-[529px] flex flex-col lg:flex-row items-center justify-between gap-[60px]">
        <div className="w-full lg:flex-1 text-center lg:text-right">
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold text-[#26231E] leading-[1.15] tracking-tight mb-4">
            Stay
            <br />
            Informed,
            <br />
            Stay Inspired
          </h1>
          <p className="text-sm sm:text-base text-[#75716B] leading-relaxed max-w-[340px] mx-auto lg:ml-auto lg:mr-0">
            Discover a World of Knowledge at Your Fingertips. Your Daily Dose of
            Inspiration and Information.
          </p>
        </div>

        <div className="w-full lg:w-[360px] xl:w-[386px] h-[420px] sm:h-[480px] lg:h-[529px] shrink-0">
          <img
            src={authorImage}
            alt="Thompson P. with a cat outdoors"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

        <div className="w-full lg:flex-1 text-left">
          <p className="text-xs font-medium text-[#75716B] mb-1">-Author</p>
          <h2 className="text-2xl font-semibold text-[#26231E] mb-3">
            Thompson P.
          </h2>
          <p className="text-sm sm:text-base text-[#75716B] leading-relaxed mb-4">
            I am a pet enthusiast and freelance writer who specializes in animal
            behavior and care. With a deep love for cats, I enjoy sharing
            insights on feline companionship and wellness.
          </p>
          <p className="text-sm sm:text-base text-[#75716B] leading-relaxed">
            When I'm not writing, I spend time volunteering at my local animal
            shelter, helping cats find loving homes.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
