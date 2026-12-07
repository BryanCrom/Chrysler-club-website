//Author: Bryan Crombach
//Purpose: displays the navbar
import { Link } from "react-router";
import { IconMenuDeep } from "@tabler/icons-react";

import chryslerSticker from "../assets/Chrysler-Sticker.png";
import useNav from "../hooks/useNav";
import { websiteRoutes } from "../constants";

const Navbar = () => {
  const { detailsRef } = useNav();

  return (
    <header className="fixed top-0 w-full bg-base-100 shadow-md">
      <div className="max-w-full p-2 md:mx-4">
        <div className="flex items-center justify-between">
          <div className="flex w-full items-center gap-4">
            <Link to="/">
              <img
                className="h-24 w-24 shrink-0 object-contain sm:h-32 sm:w-32 md:h-[136px] md:w-[136px]"
                src={chryslerSticker}
              />
            </Link>
            <h1 className="text-center font-serif text-xl font-medium sm:text-2xl md:text-3xl">
              Chrysler Restorers Club of New Zealand
            </h1>

            <div className="hidden grow items-center justify-end gap-2 md:gap-4 xl:flex">
              {websiteRoutes.map((value, index) => (
                <Link
                  key={index}
                  to={value.path}
                  className="btn btn-ghost btn-lg rounded-xl font-serif"
                >
                  {value.title}
                </Link>
              ))}
            </div>

            <details
              ref={detailsRef}
              className="dropdown dropdown-end dropdown-bottom flex grow items-center justify-end xl:hidden"
            >
              <summary className="btn btn-ghost rounded-xl">
                <IconMenuDeep />
              </summary>
              <ul className="z-1 menu dropdown-content gap-2 rounded-2xl bg-base-100 shadow-md">
                {websiteRoutes.map((value, index) => (
                  <li key={index}>
                    <Link
                      to={value.path}
                      className="btn btn-ghost btn-lg rounded-xl font-serif"
                      onClick={() => (detailsRef.current.open = false)}
                    >
                      {value.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
