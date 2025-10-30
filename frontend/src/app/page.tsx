"use client"
import { useState, useEffect } from "react";
import MobileNavbar from "@/components/Navbar";

export default function Home() {
  const [msg, setMsg] = useState("Loading.....");
  
  useEffect(() => {
    fetch("https://backend.onokosy.biz.id/health")
    .then(res => res.json())
    .then(data => setMsg(`Status: ${data.status} Database: ${data.db}`))
    .catch(() => setMsg(`Gagal Terhubung nih bang ke backend`));
  }, [])
  
  return (
    <div>
    <MobileNavbar />
    <main className="p-16 text-center">
      <h1 className="text-2xl font-bold text-blue-500">Frontend backend DB</h1>
      <p className="mt-4">{msg}</p>
    </main>
    </div>
    )
}