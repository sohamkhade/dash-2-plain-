"use client";
import Footer from "@/components/Footer";
import { usePathname } from "next/navigation";
import React from "react";

const navigation = [
  {
    href: "/",
    name: "Home",
  },
  {
    href: "/pricing",
    name: "Pricing",
  },
  {
    href: "/contact",
    name: "Contact",
  },
  {
    href: "/services",
    name: "Services",
  },
];

export default function MainLayout({ children }) {
  const pathName = usePathname();

  return (
    <div className="">
      <nav className="border-gray-200 bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <a
            href="/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-8"
              alt="Flowbite Logo"
            />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
              Flowbite
            </span>
          </a>
          <div
            className="hidden w-full md:block md:w-auto"
            id="navbar-solid-bg"
          >
            <ul className="flex flex-col font-medium mt-4 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent dark:bg-gray-800 md:dark:bg-transparent dark:border-gray-700">
              {navigation.map((item, key) => {
                const isActive = pathName === item.href;
                return (
                  <li key={key}>
                    <a
                      href={item.href}
                      className={`p-2 rounded-md text-white ${
                        isActive
                          ? "bg-blue-600 blue-white border-b-3 border-blue-600 mb-2"
                          : ""
                      }`}
                      aria-current="page"
                    >
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>

      <div className="">{children}</div>
      <Footer />
    </div>
  );
}
