"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import GridContainer from "@/components/ui/GridContainer";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const infoData = [
  {
    icon: <MapPin className="w-6 h-6 text-primary" />,
    title: "Our Location",
    desc: "123 Fitness Avenue, Health District\nNew York, NY 10001",
  },
  {
    icon: <Phone className="w-6 h-6 text-primary" />,
    title: "Phone Number",
    desc: "+1 (555) 123-4567\nMon-Fri from 8am to 5pm",
  },
  {
    icon: <Mail className="w-6 h-6 text-primary" />,
    title: "Email Address",
    desc: "support@fitflowpro.com\nhello@fitflowpro.com",
  },
  {
    icon: <Clock className="w-6 h-6 text-primary" />,
    title: "Working Hours",
    desc: "Monday - Friday: 08:00 - 20:00\nWeekend: 10:00 - 16:00",
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-8 h-full flex flex-col">
      <div>
        <h2 className="text-3xl font-bold mb-4 text-foreground">Get in Touch</h2>
        <p className="text-muted-foreground text-lg">
          Whether you have a question about features, pricing, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <GridContainer cols={2} gap="sm" className="grow">
        {infoData.map((item, index) => (
          <ScrollAnimation key={index} direction="up" delay={index * 0.1}>
            <Card variant="outline" className="h-full hover:border-primary/50 transition-colors">
              <CardContent className="p-6 flex flex-col items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground whitespace-pre-line text-sm">{item.desc}</p>
                </div>
              </CardContent>
            </Card>
          </ScrollAnimation>
        ))}
      </GridContainer>

      <ScrollAnimation direction="up" delay={0.4}>
        <Card className="overflow-hidden p-0 h-48 relative bg-muted/50 flex flex-col items-center justify-center border-dashed border-2 border-border">
          <MapPin className="w-8 h-8 text-muted-foreground mb-2 opacity-50" />
          <span className="text-muted-foreground font-medium text-sm">Interactive Map Integration</span>
        </Card>
      </ScrollAnimation>
    </div>
  );
}
