'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`z-50 transition-all duration-300 border-b border-gray-200 ${ isScrolled ? 'fixed top-0 left-0 right-0 bg-white' : 'relative' }`}>
      <div className="relative w-full">
        
        <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center z-10">
              <div className="relative">
                <Image src="/kasai-logo.png" alt="Logo" width={100} height={50} />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link href="/ai-agents" className="text-gray-800 hover:text-red-700 transition-colors font-semibold text-md">Ai Agents</Link>
              
              {/* Products Dropdown */}
              <div className="relative" onMouseEnter={() => setIsProductsOpen(true)} onMouseLeave={() => setIsProductsOpen(false)}>
                <button className="flex items-center text-gray-900 hover:text-red-700 transition-colors font-semibold text-md">
                  Products
                  <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                {isProductsOpen && (
                  <div className="absolute top-full left-0 pt-2 w-48">
                    <div className="bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                      <Link href="/ai-bookkeeping" className="block px-4 py-2 text-md text-gray-700 hover:bg-gray-50 hover:text-red-700 transition-colors">AI Bookkeeping</Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Services Dropdown */}
              <div className="relative" onMouseEnter={() => setIsServicesOpen(true)} onMouseLeave={() => setIsServicesOpen(false)}>
                <button className="flex items-center text-gray-900 hover:text-red-700 transition-colors font-semibold text-md">Services
                  <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                {isServicesOpen && (
                  <div className="absolute top-full left-0 pt-2 w-48">
                    <div className="bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                      <Link href="/fractional-cfo-services" className="block px-4 py-2 text-md text-gray-700 hover:bg-gray-50 hover:text-red-700 transition-colors">Fractional CFO services</Link>
                      <Link href="/payroll-services" className="block px-4 py-2 text-md text-gray-700 hover:bg-gray-50 hover:text-red-700 transition-colors">Payroll Services</Link>
                      <Link href="/bookkeeping-services" className="block px-4 py-2 text-md text-gray-700 hover:bg-gray-50 hover:text-red-700 transition-colors">Bookkeeping Services</Link>
                      <Link href="/tax-preparation-services" className="block px-4 py-2 text-md text-gray-700 hover:bg-gray-50 hover:text-red-700 transition-colors">Tax Preparation Services</Link>
                    </div>
                  </div>
                )}
              </div>
              
              <Link href="/about-us" className="text-gray-900 hover:text-red-700 transition-colors font-semibold text-md">About Us</Link>
              <Link href="/pricing" className="text-gray-900 hover:text-red-700 transition-colors font-semibold text-md">Pricing</Link>
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link href="/login" className="px-5 py-2 bg-red-700 text-white rounded-lg font-semibold text-md hover:bg-red-700 transition-colors">Login</Link>
              <Link href="/signup" className="px-5 py-2 bg-black text-white rounded-lg font-semibold text-md hover:bg-gray-800 transition-colors">Sign Up</Link>
            </div>

            {/* Mobile Menu Button */}
            <button className="lg:hidden z-10 p-2 text-gray-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu - Left slide drawer */}
          <div
            className={`lg:hidden fixed inset-0 z-[100] ${
              isMobileMenuOpen ? '' : 'pointer-events-none'
            }`}
          >
            {/* Backdrop */}
            <div
              className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
                isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
            {/* Slide-in panel from left */}
            <div
              className={`fixed left-0 top-0 h-full w-72 max-w-[85vw] bg-white shadow-xl z-[110] transition-transform duration-300 ease-out overflow-y-auto ${
                isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
              }`}
            >
              <div className="pt-16 pb-6 px-6 flex flex-col space-y-4">
                <Link href="/ai-agents" className="text-gray-900 hover:text-red-700 transition-colors font-semibold text-md" onClick={() => setIsMobileMenuOpen(false)}>Ai Agents</Link>

                <div>
                  <button className="flex items-center justify-between w-full text-gray-900 hover:text-red-700 transition-colors font-semibold text-md" onClick={() => setIsProductsOpen(!isProductsOpen)}>
                    Products
                    <svg className={`h-4 w-4 transition-transform ${ isProductsOpen ? 'rotate-180' : '' }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  {isProductsOpen && (
                    <div className="mt-2 ml-4 space-y-2">
                      <Link href="/ai-bookkeeping" className="block text-md text-gray-700 hover:text-red-700 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>AI Bookkeeping</Link>
                    </div>
                  )}
                </div>

                <div>
                  <button className="flex items-center justify-between w-full text-gray-900 hover:text-red-700 transition-colors font-semibold text-md" onClick={() => setIsServicesOpen(!isServicesOpen)}>
                    Services
                    <svg className={`h-4 w-4 transition-transform ${ isServicesOpen ? 'rotate-180' : '' }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  {isServicesOpen && (
                    <div className="mt-2 ml-4 space-y-2">
                        <Link href="/fractional-cfo-services" className="block text-md text-gray-700 hover:text-red-700 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Fractional CFO services</Link>
                      <Link href="/payroll-services" className="block text-md text-gray-700 hover:text-red-700 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Payroll Services</Link>
                      <Link href="/bookkeeping-services" className="block text-md text-gray-700 hover:text-red-700 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Bookkeeping Services</Link>
                      <Link href="/tax-preparation-services" className="block text-md text-gray-700 hover:text-red-700 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Tax Preparation Services</Link>
                    </div>
                  )}
                </div>

                <Link href="/about-us" className="text-gray-900 hover:text-red-700 transition-colors font-semibold text-md" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>

                <Link href="/pricing" className="text-gray-900 hover:text-red-700 transition-colors font-semibold text-md" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>

                <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                  <Link href="/login" className="px-5 py-2 bg-red-700 text-white rounded-lg font-semibold text-md text-center hover:bg-red-700 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                  <Link href="/signup" className="px-5 py-2 bg-black text-white rounded-lg font-semibold text-md text-center hover:bg-gray-800 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Sign Up</Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
