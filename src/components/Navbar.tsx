"use client"
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { usePathname, useRouter } from "next/navigation";
import { Search, User, ShoppingBag, Menu, ChevronLeft, LogOut } from "lucide-react";

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const { user, logout } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    router.push("/login"); // Optional: redirect to login after logout
  };

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "COLLECTION", href: "/collection" },
    { name: "ABOUT", href: "/about" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <div className="flex items-center justify-between py-5 font-medium border-b border-gray-300">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-gray-800">
          <Image src="/logo.png" alt="logo" width={140} height={40} />
        </h1>
      </Link>

      {/* Desktop Navigation */}
      <ul className="hidden sm:flex gap-8 text-sm text-gray-700">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link key={link.name} href={link.href} className="flex flex-col items-center gap-1 group">
              <p className={`cursor-pointer transition-colors ${isActive ? "text-black" : "text-gray-700"}`}>
                {link.name}
              </p>
              <hr className={`w-3/4 border-none h-[1.5px] bg-gray-600 transition-all ${isActive ? "block w-8 opacity-100" : "hidden opacity-0"}`} />
            </Link>
          );
        })}
      </ul>

      {/* Icons & Mobile Menu Button */}
      <div className="flex items-center gap-6">
        <Search className="w-5 cursor-pointer text-gray-700 hover:text-black transition-colors" />

        <div className="relative group">
          {user ? (
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <User className="w-5 text-gray-700 hover:text-black transition-colors" />
              <p className="text-xs font-medium text-gray-700 hidden md:block">
                {user.username}
              </p>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 shadow-lg py-2 z-50 rounded-sm">
                  <div className="px-4 py-2 border-b border-gray-100 mb-1">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Account</p>
                    <p className="text-sm font-semibold text-gray-800 truncate">{user.firstName} {user.lastName}</p>
                  </div>
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowUserMenu(false)}
                  >
                    My Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login">
              <User className="w-5 cursor-pointer text-gray-700 hover:text-black transition-colors" />
            </Link>
          )}
        </div>

        <Link href="/cart" className="relative">
          <ShoppingBag className="w-5 text-gray-700" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {totalItems}
          </p>
        </Link>

        <Menu
          onClick={() => setVisible(true)}
          className="w-5 cursor-pointer sm:hidden text-gray-700"
        />
      </div>

      {/* Sidebar menu for mobile */}
      <div
        className={`fixed top-0 right-0 bottom-0 overflow-hidden bg-white transition-all z-50 ${visible ? "w-full" : "w-0"
          }`}
      >
        <div className="flex flex-col text-gray-600 h-full">
          {/* Back button */}
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-4 cursor-pointer border-b hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <p className="text-sm font-semibold">Back</p>
          </div>

          {/* Links */}
          <div className="flex flex-col">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  onClick={() => setVisible(false)}
                  href={link.href}
                  className={`py-4 pl-8 border-b transition-colors uppercase font-bold tracking-wider ${isActive ? "bg-black text-white" : "hover:bg-gray-50"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {user ? (
              <button
                onClick={() => {
                  handleLogout();
                  setVisible(false);
                }}
                className="py-4 pl-8 border-b text-left text-red-600 uppercase font-bold tracking-wider hover:bg-red-50 transition-colors"
              >
                Logout ({user.username})
              </button>
            ) : (
              <Link
                onClick={() => setVisible(false)}
                href="/login"
                className="py-4 pl-8 border-b transition-colors uppercase font-bold tracking-wider hover:bg-gray-50"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
