"use client";

import React, { useState, useEffect, useRef } from "react";
import { useChatContacts, useMessages, useSendMessage } from "@/hooks/useChat";
import { useUser } from "@/hooks/useAuth";
import {
  Send,
  Search,
  MoreVertical,
  MessageSquare,
  User,
  Info,
  Circle,
  Loader2,
  ChevronLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export default function ChatSystem() {
  const { data: user } = useUser();
  const { data: contacts, isLoading: isLoadingContacts } = useChatContacts();
  const [selectedContact, setSelectedContact] = useState(null);
  const [mobileView, setMobileView] = useState("list"); // "list" or "chat"

  // Handle contact selection
  const handleSelectContact = (contact) => {
    setSelectedContact(contact);
    setMobileView("chat");
  };

  return (
    <div className="flex h-[calc(100vh-12rem)] bg-card rounded-3xl border border-border/50 overflow-hidden shadow-2xl relative">
      {/* Sidebar - Contacts List */}
      <div
        className={cn(
          "w-full md:w-80 border-r border-border/50 flex flex-col bg-secondary/5 transition-all duration-300",
          mobileView === "chat" ? "hidden md:flex" : "flex",
        )}
      >
        <div className="p-6 border-bottom border-border/50 bg-background/50 backdrop-blur-md">
          <h2 className="text-xl font-black tracking-tight mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full bg-secondary/50 border-none rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto thin-scrollbar p-2 space-y-1">
          {isLoadingContacts ? (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            </div>
          ) : contacts?.length > 0 ? (
            contacts.map((contact) => (
              <button
                key={contact._id}
                onClick={() => handleSelectContact(contact)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 text-left group",
                  selectedContact?._id === contact._id
                    ? "bg-primary/10 border border-primary/20"
                    : "hover:bg-secondary/50 border border-transparent",
                )}
              >
                <div className="relative shrink-0">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-secondary border border-border/50">
                    <Image
                      src={
                        contact.profilePicture ||
                        "/assets/placeholder-avatar.webp"
                      }
                      alt={contact.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-card rounded-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <p
                      className={cn(
                        "font-bold text-sm truncate",
                        selectedContact?._id === contact._id
                          ? "text-primary"
                          : "text-foreground",
                      )}
                    >
                      {contact.name}
                    </p>
                    <span className="text-[10px] text-muted-foreground font-bold">
                      12:45 PM
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate font-medium">
                    {contact.role === "trainer"
                      ? contact.specialization
                      : "Client"}
                  </p>
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-10 px-4">
              <MessageSquare className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground font-medium">
                No contacts found.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Window */}
      <div
        className={cn(
          "flex-1 flex flex-col bg-background relative",
          mobileView === "list" ? "hidden md:flex" : "flex",
        )}
      >
        {selectedContact ? (
          <ActiveChat
            contact={selectedContact}
            onBack={() => setMobileView("list")}
            currentUserId={user?._id}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-secondary/5">
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6 text-primary rotate-3">
              <MessageSquare size={40} />
            </div>
            <h3 className="text-2xl font-black tracking-tight mb-2">
              Your Conversations
            </h3>
            <p className="text-muted-foreground max-w-sm font-medium">
              Select a {user?.role === "trainer" ? "client" : "trainer"} from
              the list to start chatting and coordinating your workouts.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ActiveChat({ contact, onBack, currentUserId }) {
  const [inputText, setInputText] = useState("");
  const { data: messages, isLoading } = useMessages(contact._id);
  const sendMessageMutation = useSendMessage();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || sendMessageMutation.isPending) return;

    sendMessageMutation.mutate(
      {
        recipientId: contact._id,
        content: inputText.trim(),
      },
      {
        onSuccess: () => setInputText(""),
      },
    );
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="p-4 md:p-6 border-b border-border/50 flex items-center justify-between bg-background/50 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onBack}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="relative">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden border border-border/50 bg-secondary">
              <Image
                src={
                  contact.profilePicture || "/assets/placeholder-avatar.webp"
                }
                alt={contact.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
          </div>
          <div>
            <h3 className="font-black text-sm md:text-base leading-none mb-1">
              {contact.name}
            </h3>
            <p className="text-[10px] md:text-xs text-green-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Circle className="w-1.5 h-1.5 fill-current" /> Online
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl text-muted-foreground hover:text-primary"
          >
            <Info className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl text-muted-foreground"
          >
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 bg-secondary/5 thin-scrollbar"
      >
        {isLoading ? (
          <div className="flex items-center justify-center p-10">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
          </div>
        ) : messages?.length > 0 ? (
          messages.map((msg, index) => {
            const isMe = msg.senderId === currentUserId;
            const showDate =
              index === 0 ||
              format(new Date(msg.timestamp), "yyyy-MM-dd") !==
                format(new Date(messages[index - 1].timestamp), "yyyy-MM-dd");

            return (
              <React.Fragment key={msg._id}>
                {showDate && (
                  <div className="flex justify-center my-6">
                    <span className="px-3 py-1 rounded-full bg-secondary/50 text-[10px] font-black uppercase tracking-widest text-muted-foreground border border-border/50">
                      {format(new Date(msg.timestamp), "MMMM d, yyyy")}
                    </span>
                  </div>
                )}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={cn(
                    "flex flex-col max-w-[80%]",
                    isMe ? "ml-auto items-end" : "mr-auto items-start",
                  )}
                >
                  <div
                    className={cn(
                      "px-4 py-3 rounded-2xl shadow-sm text-sm font-medium leading-relaxed mb-1",
                      isMe
                        ? "bg-primary text-primary-foreground rounded-tr-none"
                        : "bg-background border border-border/50 rounded-tl-none",
                    )}
                  >
                    {msg.content}
                  </div>
                  <span className="text-[9px] font-bold text-muted-foreground uppercase opacity-70">
                    {format(new Date(msg.timestamp), "h:mm a")}
                    {isMe && msg.isRead && " • Read"}
                  </span>
                </motion.div>
              </React.Fragment>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-10 opacity-50">
            <div className="p-4 rounded-full bg-secondary mb-4">
              <MessageSquare className="w-8 h-8" />
            </div>
            <p className="text-sm font-bold">No messages here yet.</p>
            <p className="text-[10px] uppercase tracking-widest mt-1">
              Start the conversation below
            </p>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-6 bg-background border-t border-border/50">
        <form
          onSubmit={handleSend}
          className="relative flex items-center gap-3"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-secondary/50 border border-border/50 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-background transition-all font-medium pr-14"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || sendMessageMutation.isPending}
            className="absolute right-2 p-3 bg-primary text-primary-foreground rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:scale-100"
          >
            {sendMessageMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </form>
        <p className="text-[9px] text-muted-foreground mt-3 text-center font-bold uppercase tracking-widest opacity-60">
          Messaging is end-to-end encrypted • FitFlow Secure
        </p>
      </div>
    </div>
  );
}
