"use client";

import React, { useState } from "react";
import InputGroup from "@/components/ui/InputGroup";
import TextareaGroup from "@/components/ui/TextareaGroup";
import { Button } from "@/components/ui/Button";
import { Send, User, Mail, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <Card className="w-full h-full border-t-4 border-t-primary">
      <CardHeader>
        <CardTitle className="text-2xl md:text-3xl">Send Us a Message</CardTitle>
        <CardDescription>
          Fill out the form below and our team will get back to you within 24 hours.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {success && (
          <div className="p-4 mb-6 text-green-700 bg-green-100 dark:bg-green-900/30 dark:text-green-400 rounded-xl text-sm font-medium">
            Thank you for reaching out! We have received your message.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-5">
          <InputGroup
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            icon={<User />}
            required
          />
          <InputGroup
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            icon={<Mail />}
            required
          />
          <InputGroup
            label="Subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="How can we help?"
            icon={<MessageSquare />}
            required
          />
          <TextareaGroup
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            required
            rows={5}
          />
          <Button type="submit" className="w-full mt-2" size="lg" icon={<Send />} isLoading={isLoading}>
            Send Message
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
