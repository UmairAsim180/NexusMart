'use client'
import Link from 'next/link'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Button } from '../ui/button'
import React, { useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { PersonStanding, Search, ShoppingCartIcon, Star } from 'lucide-react';
import { Avatar } from '@radix-ui/react-avatar';
import { AvatarFallback } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import SideCart from './SideCart';

interface NavLink {
  name: string;
  path: string;
}
// const links: NavLink[] = [
//   { name: "Home", path: "/" },
//   { name: "Deals", path: "/deals" },
//   { name: "New Arrivals", path: "/new-arrivals" },
//   { name: "Packages", path: "/packages" }
// ]
// const navLinks: NavLink[] = [
//   { name: "Home", path: "/" },
//   { name: "Shop", path: "/shop" },
//   { name: "Products", path: "/products" },
//   { name: "Pages", path: "/pages" }
// ]
const navLinks: NavLink[] = [
  { name: "Home", path: "/" },
  { name: "Deals", path: "/deals" },
  { name: "New Arrivals", path: "/new-arrivals" },
  { name: "Shop", path: "/shop" }
]

const Navbar: React.FC = () => {
  const { data: session } = useSession()

  // useEffect(() => {
  //   console.log(session)

  // }, [session])


  return (
    <nav className='w-full py-4'>

      <div className="mx-auto w-2/3 flex items-center justify-between border-b pb-2">

        {/* Logo Section */}
        <Link href={'/'} className='font-semibold text-3xl font-serif text-custom2 whitespace-nowrap'>
          NexusMart
        </Link>

        {/* Navigation Section */}
        <NavigationMenu className="flex-1 justify-center">
          <NavigationMenuList className="gap-2">
            {navLinks.map((link, i) => (
              <NavigationMenuItem key={i}>
                <Link href={link.path} passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    {link.name}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Auth & Icons Section */}
        <div className="flex items-center gap-4 ml-4">

          {/* Show these if NOT logged in */}
          {!session ? (
            <div className="flex gap-2">
              <Link href="/signin">
                <Button variant='outline' size="sm">Sign In</Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          ) : (
            /* Show these icons if logged in */
            <div className="flex items-center gap-4">
              <Search size={20} className="cursor-pointer" />
              <PersonStanding size={20} className="cursor-pointer" />
              <Star size={20} className="cursor-pointer" />
              <SideCart />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className='w-full h-full'>
                      <AvatarFallback>{session?.user?.name ? session.user.name[0].toUpperCase() : "U"}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-32">
                  <DropdownMenuGroup>
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem onClick={() => { signOut({ callbackUrl: '/' }) }} variant="destructive">Sign out</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar