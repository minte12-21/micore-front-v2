"use client";
import { useState } from "react";
import Icon from "../Icons";
import Logo from "../Logo";
import ThemeToggle from "../ThemeToggle";
import AdminTestimonials from "./AdminTestimonials";
import AdminFaqs from "./AdminFaqs";
import AdminProjects from "./AdminProjects";
import AdminKnowledge from "./AdminKnowledge";
import AdminMessages from "./AdminMessages";
import AdminSettings from "./AdminSettings";
import { clearToken } from "@/lib/adminApi";
import "./Admin.css";

const tabs = [
  ["projects", "Portfolio", AdminProjects],
  ["testimonials", "Testimonials", AdminTestimonials],
  ["faqs", "FAQs", AdminFaqs],
  ["knowledge", "AI knowledge", AdminKnowledge],
  ["messages", "Messages", AdminMessages],
  ["settings", "Settings", AdminSettings],
];

export default function AdminDashboard() {
  const [tab, setTab] = useState("projects");
  const Active = tabs.find((t) => t[0] === tab)[2];
  function logout() {
    clearToken();
    location.reload();
  }
  return (
    <div className="adm">
      <div className="container">
        <div className="adm__top">
          <span className="adm__brand">
            <Logo />
          </span>
          <h1>Admin dashboard</h1>
          <div className="adm__row">
            <ThemeToggle />
            <button className="btn btn-outline" onClick={logout}>
              <Icon name="logout" size={16} /> Logout
            </button>
          </div>
        </div>
        <div className="adm__tabs">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              className={tab === id ? "is-on" : ""}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <Active key={tab} />
      </div>
    </div>
  );
}
