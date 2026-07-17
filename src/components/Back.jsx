import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="
        fixed
        top-6
        left-6
        z-50
        flex
        items-center
        justify-center
        w-12
        h-12
        rounded-full
        bg-black/50
        backdrop-blur-md
        text-white
        transition-all
        duration-300
        hover:bg-red-600
        hover:scale-110
        hover:shadow-lg
        hover:shadow-red-600/40
      "
    >
      <FaArrowLeft />
    </button>
  );
}

export default BackButton;
