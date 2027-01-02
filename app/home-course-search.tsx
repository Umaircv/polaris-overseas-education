"use client";

import { useState, type FormEvent } from "react";
import { countrySlug, destinations } from "./site-data";

const tabCopy = {
  Courses: ["Subject", "Qualification", "Destination"],
  Scholarships: ["Subject", "Qualification", "Destination"],
};

export default function HomeCourseSearch() {
  const [tab, setTab] = useState<keyof typeof tabCopy>("Courses");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const country = String(data.get("country") || "");
    const level = String(data.get("level") || "");
    const discipline = String(data.get("discipline") || "");
    const params = new URLSearchParams();
    if (country) params.set("country", country);
    if (level) params.set("level", level);
    if (tab === "Scholarships") {
      const query = params.toString();
      window.location.href = `/scholarships${query ? `?${query}` : ""}#scholarship-results`;
      return;
    }
    if (discipline) params.set("discipline", discipline);
    const query = params.toString();
    window.location.href = `/course-finder${query ? `?${query}` : ""}${country ? `#${countrySlug(country)}` : ""}`;
  }

  return (
    <div className="finder-panel" id="find-course">
      <div className="finder-tabs" role="tablist" aria-label="Education search type">
        {(Object.keys(tabCopy) as Array<keyof typeof tabCopy>).map((item) => (
          <button key={item} type="button" role="tab" aria-selected={tab === item} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      <form className={`finder-fields${tab === "Scholarships" ? " is-two" : ""}`} onSubmit={submit}>
        {tab === "Courses" ? <label>
          <span>{tabCopy[tab][0]}</span>
          <select name="discipline" defaultValue="">
            <option value="">All disciplines</option>
            <option>Computer & IT</option>
            <option>Business & Management</option>
            <option>Engineering & Technology</option>
            <option>Health & Medicine</option>
            <option>Arts & Humanities</option>
          </select>
        </label> : null}
        <label>
          <span>{tabCopy[tab][1]}</span>
          <select name="level" defaultValue="">
            <option value="">All qualifications</option>
            <option>Foundation</option>
            <option>Bachelor&apos;s</option>
            <option>Master&apos;s</option>
            <option>PhD</option>
            <option>Language course</option>
          </select>
        </label>
        <label>
          <span>{tabCopy[tab][2]}</span>
          <select name="country" defaultValue="">
            <option value="">All destinations</option>
            {destinations.map((destination) => <option key={destination.country}>{destination.country}</option>)}
          </select>
        </label>
        <button type="submit">Search</button>
      </form>
    </div>
  );
}
