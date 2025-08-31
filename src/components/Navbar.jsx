import { ArrowRight, Fan } from "lucide-react";
import { Link } from "react-router-dom";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";

const Navbar = () => {
  const { user } = useUser();
  const { openSignIn } = useClerk();

  return (
    <nav className="border-b border-b-gray-300 py-3 fixed z-5 w-full backdrop-blur-2xl ">
      <div className="flex justify-between items-center w-11/12 mx-auto">
        <Link to="/">
          <div className="flex gap-1 items-center">
            <Fan className="text-violet-700" />
            <h1 className="text-xl font-semibold">
              Create.<span className="text-violet-700">ai</span>
            </h1>
          </div>
        </Link>

        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={openSignIn}
            className="flex gap-1 items-center cursor-pointer bg-violet-700 py-1.5 text-sm text-white px-4 rounded-full"
          >
            Start Now <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
