"use client";

import React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/Card";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { Mail, Phone, Facebook, MessageCircle, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const teamName = "CodeCrafters";

const teamMembers = [
  {
    name: "Saifur Rahman Chowdhury",
    role: "Team Leader",
    email: "chysaifurrahmanbd@gmail.com",
    discord: "chysaifurrahman",
    phone: "8801816120934",
    facebook: "https://www.facebook.com/chowdhurysaifu/",
    image: "https://res.cloudinary.com/djmfhatti/image/upload/v1774391067/Saifur_Rahman_Chowdhury_hnck1t.jpg",
    isLeader: true,
  },
  {
    name: "S. M. Azim-Ul-Karim",
    role: "Team Member",
    email: "azimulkarim.ete@gmail.com",
    discord: "azimulkarim",
    phone: "8801315539901",
    facebook: "https://www.facebook.com/azimulkarim.sourave",
    image: "https://res.cloudinary.com/djmfhatti/image/upload/v1774391069/S._M._Azim-Ul-Karim_gjwf5m.png",
  },
  {
    name: "Sakib Morshed",
    role: "Team Member",
    email: "sakibmorshed69@gmail.com",
    discord: "sakibmorshed.",
    phone: "8801979761691",
    facebook: "https://web.facebook.com/sakib.morshed.5/",
    image: "https://res.cloudinary.com/djmfhatti/image/upload/v1774391067/Sakib_Morshed_hrozkh.jpg",
  },
  {
    name: "Sajib Hossain",
    role: "Team Member",
    email: "sajib.hoossain11@gmail.com",
    discord: "sajibhossain9296",
    phone: "8801673618184",
    facebook: "https://www.facebook.com/sajib.hossain.925",
    image: "https://res.cloudinary.com/djmfhatti/image/upload/v1774391067/Sajib_Hossain_k5dk9d.jpg",
  },
  {
    name: "Md Hadi Al Hamza",
    role: "Team Member",
    email: "hamzaglory@gmail.com",
    discord: "hadialhamza",
    phone: "8801765060631",
    facebook: "https://www.facebook.com/hadialhamza",
    image: "https://res.cloudinary.com/djmfhatti/image/upload/v1774391069/Md_Hadi_Al_Hamza_t23ycg.png",
  },
];

export default function TeamMembers() {
  return (
    <div className="space-y-16">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <ScrollAnimation direction="up">
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-primary to-primary/60 inline-block">
            Team {teamName}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            Meet the passionate developers and creators behind FitFlow Pro. We are dedicated to building a platform that transforms fitness journeys.
          </p>
        </ScrollAnimation>
      </div>

      {/* Grid Layout - 3 cols on lg, centering the last row */}
      <div className="flex flex-wrap justify-center gap-8">
        {teamMembers.map((member, index) => (
          <ScrollAnimation
            key={index}
            direction="up"
            delay={index * 0.1}
            className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm"
          >
            <Card className="relative overflow-hidden group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 border-border/50 bg-background/50 backdrop-blur-md h-full flex flex-col rounded-3xl">
              {/* Image Section */}
              <div className="relative w-full aspect-4/5 overflow-hidden bg-muted/30">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Leader Badge */}
                {member.isLeader && (
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-1.5 text-xs font-bold rounded-full shadow-xl flex items-center gap-1.5 backdrop-blur-sm">
                    <Star className="w-3.5 h-3.5 fill-current" /> Leader
                  </div>
                )}
              </div>

              {/* Content Section */}
              <CardContent className="relative grow flex flex-col p-6 -mt-16 bg-linear-to-b from-transparent to-background z-10">
                <div className="mb-6 z-20">
                  <h3 className="text-2xl font-bold text-foreground drop-shadow-md transition-colors group-hover:text-primary">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-primary/90 uppercase tracking-widest mt-1">
                    {member.role}
                  </p>
                </div>

                <div className="space-y-4 mt-auto pt-5 border-t border-border/70 z-20">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-3 text-sm text-foreground/80 hover:text-primary transition-colors hover:-translate-y-0.5 duration-200"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="truncate">{member.email}</span>
                  </a>
                  <a
                    href={`tel:+${member.phone}`}
                    className="flex items-center gap-3 text-sm text-foreground/80 hover:text-primary transition-colors hover:-translate-y-0.5 duration-200"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span>+{member.phone.replace(/^88/, "88 ")}</span>
                  </a>
                  <div className="flex items-center gap-3 text-sm text-foreground/80">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <span>{member.discord}</span>
                  </div>
                  <a
                    href={member.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-foreground/80 hover:text-blue-500 transition-colors hover:-translate-y-0.5 duration-200"
                  >
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                      <Facebook className="w-4 h-4" />
                    </div>
                    <span className="truncate flex-1">Facebook Profile</span>
                    <span className="text-xs text-muted-foreground/50 border border-muted-foreground/30 px-2 py-0.5 rounded-full">Visit</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
}
