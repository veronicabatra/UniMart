import React, { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiMenuAlt3, HiX, HiOutlineUser, HiOutlineClock, HiOutlineLocationMarker, HiOutlineHeart, HiOutlineLogout, HiOutlineShoppingBag } from "react-icons/hi";
import { BsSunFill, BsMoonStarsFill } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice.js";
import { logout } from "../redux/authSlice.js";
import { clearOrders } from "../redux/orderSlice.js";
import api from "../utils/api.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  const user = useSelector((state) => state.auth.currentUser);

  const location = useLocation();
  const navigate = useNavigate();
  const userMenuRef = useRef(null);


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await api.get("/users/logout");
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      dispatch(logout());
      dispatch(clearOrders());
      setShowUserMenu(false);
      setOpen(false);
      setLoggingOut(false);
      navigate("/", { replace: true });
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";
    const words = name.trim().split(" ");
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Items", path: "/items" },
    { name: "About", path: "/about" },
    { name: "Tracking", path: "/tracking" },
  ];

  return (
    <div className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "pt-2 pb-2" : "pt-6"}`}>
      <div className="flex justify-center">
        <nav
          className={`
            w-[92%] md:w-[85%] max-w-7xl
            transition-all duration-300 ease-in-out
            rounded-full px-6
            flex items-center justify-between
            ${scrolled
              ? "py-3 bg-card dark:bg-slate-900 backdrop-blur-md shadow-lg border border-theme dark:border-slate-700"
              : "py-4 bg-white dark:bg-slate-900 border-0"
            }
          `}
        >

          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform">
              U
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-800 dark:text-white">
              Uni<span className="text-green-600">Mart</span>
            </h1>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`
                      px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                      ${isActive
                        ? "bg-green-100 text-green-700"
                        : "text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-green-600"
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <BsSunFill className="w-5 h-5 text-yellow-400" />
              ) : (
                <BsMoonStarsFill className="w-5 h-5 text-indigo-600" />
              )}
            </button>

            <div className="h-6 w-[1px] bg-gray-300"></div>

            {user ? (
              <div className="flex items-center gap-3 pl-2" ref={userMenuRef}>
                <div className="text-right hidden lg:block">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Welcome back,</p>
                  <p className="text-sm font-bold text-gray-800 dark:text-white leading-none">{(user.name || "User").split(" ")[0]}</p>
                </div>

                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    aria-label="Open account menu"
                    aria-expanded={showUserMenu}
                    className="relative group cursor-pointer focus:outline-none"
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt="User"
                        className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center font-bold text-lg shadow-lg border-2 border-white">
                        {getInitials(user.name)}
                      </div>
                    )}
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-3 w-80 max-h-[calc(100vh-5.5rem)] flex flex-col rounded-3xl z-50 animate-spring-enter overflow-hidden
                      bg-white dark:bg-slate-900 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] ring-1 ring-black/5 dark:ring-white/10
                    ">

                      <div className="relative shrink-0 p-4 sm:p-5 bg-gradient-to-br from-green-600 to-emerald-500 text-white overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-16 translate-x-16 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full blur-xl translate-y-12 -translate-x-8 pointer-events-none"></div>

                        <div className="flex items-center gap-3 relative z-10">
                          <div className="w-11 h-11 rounded-2xl bg-white text-[#16A34A] flex items-center justify-center font-extrabold text-lg shadow-xl shrink-0">
                            {getInitials(user.name)}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-white/90 text-xs">Signed in as</p>
                            <p className="font-bold text-white text-xs bg-white/20 px-2 py-0.5 rounded-full inline-block truncate max-w-[190px]">
                              {user.email || user.name}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 overflow-y-auto px-3 py-2 bg-white dark:bg-slate-900">
                        <div className="space-y-0.5">

                          <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">My Account</div>

                          {[
                            { to: "/profile", icon: HiOutlineUser, label: "Profile", sub: "Personal details" },
                            { to: "/orders", icon: HiOutlineClock, label: "Orders", sub: "Track & history" },
                            { to: "/addresses", icon: HiOutlineLocationMarker, label: "Addresses", sub: "Delivery spots" }
                          ].map((item, idx) => (
                            <Link
                              key={idx}
                              to={item.to}
                              onClick={() => setShowUserMenu(false)}
                              className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-green-50/80 dark:hover:bg-slate-800 transition-all duration-200 group relative overflow-hidden"
                            >
                              <div className="w-9 h-9 rounded-lg bg-gray-50 dark:bg-slate-800 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:text-[#16A34A] group-hover:shadow-md transition-all duration-300">
                                <item.icon className="text-lg" />
                              </div>
                              <div>
                                <span className="font-semibold text-gray-700 dark:text-gray-200 block text-sm group-hover:text-gray-900 dark:group-hover:text-white">{item.label}</span>
                                <span className="text-[11px] text-gray-400 group-hover:text-green-600/70">{item.sub}</span>
                              </div>
                              <div className="absolute right-3 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[#16A34A]">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                              </div>
                            </Link>
                          ))}

                          <div className="my-1.5 border-t border-gray-100 dark:border-slate-800"></div>
                          <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Shop</div>

                          {[
                            { to: "/favourites", icon: HiOutlineHeart, label: "Favorites", sub: "Saved items" },
                            { to: "/items", icon: HiOutlineShoppingBag, label: "Shop Now", sub: "Browse store" }
                          ].map((item, idx) => (
                            <Link
                              key={idx}
                              to={item.to}
                              onClick={() => setShowUserMenu(false)}
                              className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-green-50/80 dark:hover:bg-slate-800 transition-all duration-200 group relative overflow-hidden"
                            >
                              <div className="w-9 h-9 rounded-lg bg-gray-50 dark:bg-slate-800 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:text-[#16A34A] group-hover:shadow-md transition-all duration-300">
                                <item.icon className="text-lg" />
                              </div>
                              <div>
                                <span className="font-semibold text-gray-700 dark:text-gray-200 block text-sm group-hover:text-gray-900 dark:group-hover:text-white">{item.label}</span>
                                <span className="text-[11px] text-gray-400 group-hover:text-green-600/70">{item.sub}</span>
                              </div>
                              <div className="absolute right-3 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[#16A34A]">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                              </div>
                            </Link>
                          ))}

                        </div>
                      </div>

                      <div className="shrink-0 p-3 border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                        <button
                          type="button"
                          onClick={handleLogout}
                          disabled={loggingOut}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-red-50/60 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all duration-200 group text-left cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          <div className="w-9 h-9 rounded-lg bg-red-100 dark:bg-red-900/40 flex items-center justify-center text-red-600 dark:text-red-400 group-hover:bg-red-500 group-hover:text-white group-hover:shadow-md transition-all duration-300">
                            <HiOutlineLogout className="text-lg" />
                          </div>
                          <div>
                            <span className="font-semibold text-red-600 dark:text-red-400 block text-sm group-hover:text-red-700 dark:group-hover:text-red-300">
                              {loggingOut ? "Logging out..." : "Logout"}
                            </span>
                            <span className="text-[11px] text-red-500/80 dark:text-red-400/80">Sign out of your account</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            ) : (
              <Link to="/login">
                <button className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                  Get Started
                </button>
              </Link>
            )}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-slate-800 rounded-full"
          >
            {open ? <HiX className="w-6 h-6" /> : <HiMenuAlt3 className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      <div
        className={`
          md:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300
          ${open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}
        `}
        onClick={() => setOpen(false)}
      ></div>

      <div
        className={`
          md:hidden absolute top-24 left-4 right-4 z-50
          bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700
          p-5 flex flex-col gap-4 transform transition-all duration-300 origin-top
          ${open ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 -translate-y-4 pointer-events-none"}
        `}
      >
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`
                px-4 py-3 rounded-xl font-medium flex items-center justify-between
                ${location.pathname === link.path
                  ? "bg-green-50 text-green-700"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800"
                }
              `}
            >
              {link.name}
              {location.pathname === link.path && <div className="w-2 h-2 rounded-full bg-green-500"></div>}
            </Link>
          ))}
        </div>

        <div className="h-[1px] bg-gray-100 w-full"></div>

        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300"
            >
              {theme === "light" ? <BsMoonStarsFill /> : <BsSunFill />}
            </button>
            <span className="text-sm font-medium text-gray-500">
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </span>
          </div>
        </div>

        {user ? (
          <div className="bg-gray-50 dark:bg-slate-800 p-3 rounded-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="User"
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold shrink-0">
                  {getInitials(user.name)}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 text-xs font-semibold transition-colors disabled:opacity-60"
            >
              <HiOutlineLogout className="text-base" />
              {loggingOut ? "..." : "Logout"}
            </button>
          </div>
        ) : (
          <Link to="/login" onClick={() => setOpen(false)}>
            <button className="w-full bg-green-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-green-200">
              Get Started
            </button>
          </Link>
        )}
      </div>

      <style>{`
        @keyframes spring-enter {
          0% {
            opacity: 0;
            transform: scale(0.9) translateY(-20px);
          }
          60% {
            transform: scale(1.02) translateY(5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-spring-enter {
          animation: spring-enter 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
          .theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  color: var(--text);
}

      `}</style>
    </div>
  );
}


