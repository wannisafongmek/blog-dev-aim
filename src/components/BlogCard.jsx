import { Link } from "react-router-dom";
import authorImage from "../assets/author-image.jpeg";

const CATEGORY_STYLES = {
  Cat: "bg-green-200 text-green-700",
  Inspiration: "bg-[#F9EEDC] text-[#C26D1A]",
  General: "bg-[#D7F2F5] text-[#3B8B92]",
};

export function BlogCard({
  id,
  image,
  category,
  title,
  description,
  author,
  date,
}) {
  const postUrl = `/post/${id}`;

  return (
    <article className="flex flex-col gap-4">
      <Link
        to={postUrl}
        className="block w-full h-[212px] md:h-[360px] overflow-hidden rounded-[16px]"
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-[16px] transition-transform duration-300 hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-col flex-1">
        <div className="flex">
          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold mb-2 ${
              CATEGORY_STYLES[category] || "bg-[#E8E6E1] text-[#75716B]"
            }`}
          >
            {category}
          </span>
        </div>

        <Link to={postUrl}>
          <h2 className="text-start font-bold text-xl text-[#26231E] mb-2 line-clamp-2 hover:underline">
            {title}
          </h2>
        </Link>

        <p className="text-[#75716B] text-sm mb-4 flex-grow line-clamp-3">
          {description}
        </p>

        <div className="flex items-center text-sm text-[#26231E]">
          <img
            src={authorImage}
            alt={author}
            className="w-8 h-8 rounded-full object-cover mr-2"
          />
          <span>{author}</span>
          <span className="mx-2 text-gray-300">|</span>
          <span className="text-[#75716B]">{date}</span>
        </div>
      </div>
    </article>
  );
}
