"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

const Navbar = () => {
    const { data: session } = useSession();
    const [showdropdown, setShowdropdown] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setShowdropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <nav className="flex justify-between bg-black text-white p-4">

            <Link className="logo font-bold items-center justify-center flex" href={"/"}>
                <img className="invertImg" width={44} src="/tea.gif" alt="Chai" />
                Get me a Chai
            </Link>

            <div className="flex items-center gap-3">

                {session && (
                    <div className="relative" ref={dropdownRef}>

                        <button
                            onClick={() => setShowdropdown(!showdropdown)}
                            id="dropdownDefaultButton"
                            className="text-white mx-2 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-3 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            type="button"
                        >
                            Welcome {session.user?.email}

                            <svg
                                className="w-2.5 h-2.5 ms-3"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 10 6"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="m1 1 4 4 4-4"
                                />
                            </svg>
                        </button>

                        {/* Dropdown Menu */}
                        {showdropdown && (
                            <div
                                id="dropdown"
                                className="absolute right-1 top-full mt-3 z-50 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700"
                            >
                                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">

                                    <li>
                                        <Link
                                            href="/dashboard"
                                            onClick={() => setShowdropdown(false)}
                                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                                        >
                                            Dashboard
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            href={`/${session.user?.name || session.user?.username || ""}`}
                                            onClick={() => setShowdropdown(false)}
                                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                                        >
                                            Your Page
                                        </Link>
                                    </li>

                                    <li>
                                        <button
                                            onClick={() => signOut({ callbackUrl: "/" })}
                                            className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                                        >
                                            Sign out
                                        </button>
                                    </li>

                                </ul>
                            </div>
                        )}

                    </div>
                )}

                {!session && (
                    <Link href="/login">
                        <button className="text-white bg-gradient-to-r from-[#9575FF] via-[#6633EE] to-[#3B16A8] hover:bg-gradient-to-br font-medium rounded-full text-sm px-6 py-2 text-center leading-5 transition-all duration-500 ease-in-out hover:brightness-110 hover:shadow-[0_0_20px_rgba(102,51,238,0.45)] active:brightness-90">
                            Login
                        </button>
                    </Link>
                )}

            </div>
        </nav>
    );
};

export default Navbar;