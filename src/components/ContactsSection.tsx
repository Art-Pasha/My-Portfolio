"use client";

import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { formatPhoneHref, pickText } from "@/lib/portfolio";
import type { ContactsData } from "@/types/portfolio";

interface ContactsSectionProps {
  contacts: ContactsData;
}

export function ContactsSection({ contacts }: ContactsSectionProps) {
  const { locale, ui } = useLanguage();

  const linkCards = [
    {
      id: "email",
      label: ui.contacts.email,
      value: contacts.email,
      href: `mailto:${contacts.email}`,
      external: false,
      icon: Mail,
    },
    {
      id: "telegram",
      label: ui.contacts.telegram,
      value: contacts.telegramHandle,
      href: contacts.telegram,
      external: true,
      icon: Send,
    },
    {
      id: "linkedin",
      label: ui.contacts.linkedin,
      value: "Pavlo Artemenko",
      href: contacts.linkedin,
      external: true,
      icon: Linkedin,
    },
    {
      id: "github",
      label: ui.contacts.github,
      value: contacts.githubHandle,
      href: contacts.github,
      external: true,
      icon: Github,
    },
    {
      id: "phone",
      label: ui.contacts.phone,
      value: contacts.phone,
      href: formatPhoneHref(contacts.phone),
      external: false,
      icon: Phone,
    },
  ];

  return (
    <section id="contacts" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{ui.contacts.eyebrow}</span>
          <h2 className="section-title">
            <span className="gradient-text">{ui.contacts.title}</span>
          </h2>
          <p className="section-subtitle">{ui.contacts.subtitle}</p>
        </div>

        <div className="contacts-grid">
          {linkCards.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="glass-card contact-card"
              >
                <span className="contact-icon-box" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="contact-info">
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.value}</span>
                </span>
              </a>
            );
          })}

          <div className="glass-card contact-card">
            <span className="contact-icon-box" aria-hidden="true">
              <MapPin size={20} />
            </span>
            <span className="contact-info">
              <span className="contact-label">{ui.contacts.location}</span>
              <span className="contact-value">
                {pickText(contacts.location, locale)}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
