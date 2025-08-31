import { LoaderPinwheel } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="relative inline-flex flex-col w-full justify-center bg-[url(/gradientbg.png)] bg-cover bg-no-repeat min-h-screen">
      <div className="flex items-center text-violet-700 gap-2 max-w-xs mx-auto py-1 px-4 border border-violet-300 backdrop-blur-2xl text-black rounded-full mb-8 text-sm">
        <LoaderPinwheel className="w-4 h-4" />
        <p>Make your life simpler with AI.</p>
      </div>
      <div className="text-center mb-6">
        <h1 className="text-5xl font-semibold mx-auto  ">
          Generate smart content
          <br />
          <span className="text-violet-700">with AI tools</span>
        </h1>
        <p className="mt-4 max-w-xs lg:max-w-xl m-auto">
          Transform your content creation with our suite of premium AI tools.
          Write articles, generate images, and enhance your workflow.
        </p>
      </div>
      <div className="flex items-center gap-3 text-sm max-w-xs mx-auto  justify-center">
        <button
          onClick={() => navigate("/ai")}
          className="cursor-pointer py-2 px-5 bg-violet-700 text-white rounded-md"
        >
          Start creating now
        </button>
        <button className="cursor-pointer py-2 px-5 border border-gray-300 bg-white text-black rounded-md">
          Watch demo
        </button>
      </div>
    </div>
  );
};

export default Hero;
