"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/api";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (getToken()) {
      router.push("/dashboard");
    }
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center animate-fade-in max-w-2xl">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/30">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
          <span className="text-gradient">TaskFlow</span>
        </h1>
        <p className="text-xl text-text-muted mb-2">Sistema de Gestión de Tareas</p>
        <p className="text-text-muted/60 mb-10 max-w-md mx-auto">
          Organiza, prioriza y completa tus tareas diarias con una plataforma moderna basada en microservicios.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/register" className="btn-primary text-center text-lg px-8">
            Crear Cuenta
          </Link>
          <Link href="/login" className="btn-secondary text-center text-lg px-8">
            Iniciar Sesión
          </Link>
        </div>

        {/* Architecture badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["User Service", "Task Service", "Notification Service", "Supabase"].map((service) => (
            <span key={service} className="text-xs font-medium text-text-muted/50 bg-surface/40 border border-white/5 rounded-full px-4 py-1.5">
              {service}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
