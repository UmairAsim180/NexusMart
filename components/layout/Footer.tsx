'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image';
import { Input } from '../ui/input';
import { Field } from '../ui/field';
import { Button } from '../ui/button';

const Footer: React.FC = () => {
  const currentYear: number = new Date().getFullYear();

  const footerLinks: { name: string; href: string }[] = [
    { name: 'Support Center', href: '#' },
    { name: 'Invoicing', href: '#' },
    { name: 'Contract', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'FAQ,s', href: '#' },
  ];

  return (
    <footer className="w-full bg-white pt-20 pb-10 border-t border-gray-100">
      <section className="grid grid-cols-4 w-2/3 mx-auto">
        <div className="w-full"><Image src={"/img/newsletterL.png"} alt="model" width={500} height={500} /></div>
        <div className="col-span-2 p-6 flex flex-col justify-center space-y-8">
          <h2 className="text-center font-serif text-custom2 text-3xl capitalize">Subscribe to our newsletter</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur, possimus eum? Deleniti omnis maiores, natus itaque voluptatibus asperiores placeat nulla ullam quam sint voluptas molestiae nemo tenetur autem inventore voluptate!
          </p>
          <Field orientation={"vertical"}>
            <Input placeholder="Michael@ymail.com" />
            <Button size={"lg"} className="w-min">Subscribe now</Button>
          </Field>
        </div>
        <div className="w-full"><Image src={"/img/newsletterR.png"} alt="model" width={500} height={500} /></div>
      </section>
      <div className="w-2/3 mx-auto flex flex-col items-center gap-12">

        {/* Top Section: Logo and Links */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8">
          <Link href="/" className="text-4xl font-serif font-bold tracking-tight text-gray-800">
            NEXUS<span className="text-primary">MART</span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-500 hover:text-black transition-colors text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="w-full text-center">
          <p className="text-gray-400 text-[10px] tracking-widest uppercase">
            Copyright © {currentYear} Xpro . All Rights Reseved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer