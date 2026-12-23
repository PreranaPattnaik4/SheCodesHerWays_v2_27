"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Menu, Users } from 'lucide-react';
import React, { useState } from 'react';
import JoinCommunityDialog from './community/join-community-dialog';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/sangini-udaan', label: 'Our Program' },
  { href: '/entrepreneur-path', label: 'Entrepreneur Path' },
  { href: '/knowledge-hub', label: 'Knowledge Hub' },
  { href: '/courses', label: 'Academy' },
  { href: '/herstory', label: 'HerStory' },
  { href: '/blog', label: 'Our Blogs' },
];

const aboutLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/impact-ecosystem', label: 'Impact' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [aboutMobileOpen, setAboutMobileOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);

  const isNavActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/courses') {
      return (
        pathname === '/courses' ||
        pathname.startsWith('/courses/') ||
        pathname.startsWith('/learn/') ||
        pathname.startsWith('/certificate/')
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-6 xl:px-5 2xl:px-8">
          <div className="flex items-center gap-8 xl:gap-10 2xl:gap-14 min-w-0">
            <Logo />
            <nav className="hidden items-center gap-3 2xl:gap-5 font-medium xl:flex">
              {navLinks.map((link) => {
                const active = isNavActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-2 text-[15px] 2xl:text-lg transition-colors whitespace-nowrap shrink-0 py-1 border-b-2',
                      active
                        ? 'text-primary font-semibold border-primary'
                        : 'text-foreground/85 border-transparent hover:text-primary'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 2xl:gap-3 shrink-0">
            <div className="hidden xl:flex items-center gap-2 2xl:gap-3">
              <DropdownMenu>
                <DropdownMenuTrigger
                  className={cn(
                    'flex items-center gap-1 text-base 2xl:text-lg font-medium transition-colors whitespace-nowrap shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-2 py-1 border-b-2',
                    aboutLinks.some((item) => isNavActive(item.href))
                      ? 'text-primary font-semibold border-primary'
                      : 'text-foreground/85 border-transparent hover:text-primary'
                  )}
                >
                  <span>About</span>
                  <ChevronDown className="h-4 w-4 opacity-75" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-44 rounded-xl border border-border/70 bg-white/95 backdrop-blur-md p-1.5 shadow-lg"
                >
                  {aboutLinks.map((item) => (
                    <DropdownMenuItem key={item.href} asChild className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium">
                      <Link href={item.href} className="w-full">
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                asChild
                variant="outline"
                className="rounded-full text-[15px] 2xl:text-base font-semibold border-primary/30 hover:bg-primary/10 whitespace-nowrap px-3.5 2xl:px-4"
              >
                <Link href="/member">
                  Become a Member
                </Link>
              </Button>
              <Button
                onClick={() => setCommunityOpen(true)}
                className="rounded-full text-[15px] 2xl:text-base shadow-md bg-primary text-primary-foreground hover:bg-primary/90 font-bold whitespace-nowrap px-3.5 2xl:px-4"
              >
                <Users className="mr-2 h-4 w-4" />
                Join Community
              </Button>
            </div>
            
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="xl:hidden">
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full h-full bg-background/60 backdrop-blur overflow-y-auto">
                <div className="flex flex-col items-center justify-center min-h-full gap-8 py-10">
                  <Logo />
                  <nav className="flex flex-col gap-4 text-center items-center">
                    {navLinks.map((link) => {
                      const active = isNavActive(link.href);
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'flex items-center gap-2 text-2xl font-medium transition-colors',
                            active
                              ? 'text-primary font-semibold'
                              : 'text-foreground/80 hover:text-primary'
                          )}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                    <div className="flex flex-col items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAboutMobileOpen((prev) => !prev)}
                        className="flex items-center gap-1.5 text-2xl font-medium text-foreground/80 transition-colors hover:text-primary"
                      >
                        <span>About</span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            aboutMobileOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {aboutMobileOpen && (
                        <div className="flex flex-col items-center gap-2.5 pt-1 pb-2">
                          {aboutLinks.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className="text-lg font-medium text-foreground/75 transition-colors hover:text-primary"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </nav>
                  <div className="flex flex-col gap-3 w-full max-w-xs mt-4">
                    <Button asChild variant="outline" size="lg" className="rounded-full font-semibold border-primary/30 hover:bg-primary/10 w-full" onClick={() => setOpen(false)}>
                      <Link href="/member">
                        Become a Member
                      </Link>
                    </Button>
                    <Button onClick={() => { setOpen(false); setCommunityOpen(true); }} size="lg" className="rounded-full w-full shadow-md bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                      <Users className="mr-2 h-5 w-5" />
                      Join Community
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <JoinCommunityDialog open={communityOpen} onOpenChange={setCommunityOpen} />
    </>
  );
}
