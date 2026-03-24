"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { getToken, notificationsApi } from "@/lib/api";
import Link from "next/link";

interface Notification {
  id: string;
  type: string;
  message: string;
  read: boolean;
  created_at: string;
}

const typeIcons: Record<string, { icon: string; color: string; bg: string }> = {
  task_created: { icon: "✨", color: "text-primary-light", bg: "bg-primary/20" },
  task_completed: { icon: "✅", color: "text-success", bg: "bg-success/20" },
  task_deleted: { icon: "🗑️", color: "text-danger", bg: "bg-danger/20" },
};

export default function NotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = useCallback(async () => {
    try {
      const data = await notificationsApi.list();
      setNotifications(data.notifications);
    } catch {
      console.error("Error fetching notifications");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!getToken()) {
      router.push("/login");
      return;
    }
    fetchNotifications();
  }, [router, fetchNotifications]);

  const markAsRead = async (id: string) => {
    try {
      await notificationsApi.markRead(id);
      await fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <svg className="animate-spin h-10 w-10 text-primary" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Simple nav */}
      <nav className="border-b border-white/10 bg-surface/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn-icon">
              <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-lg font-bold">Notificaciones</h1>
            {unreadCount > 0 && (
              <span className="bg-accent/20 text-accent text-xs font-bold px-2.5 py-0.5 rounded-full">
                {unreadCount} sin leer
              </span>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {notifications.length === 0 ? (
          <div className="glass-card p-12 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-surface-light/50 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-text-muted/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <p className="text-text-muted text-lg font-medium">Sin notificaciones</p>
            <p className="text-text-muted/50 text-sm mt-1">Las notificaciones aparecerán aquí cuando realices acciones</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif, index) => {
              const typeInfo = typeIcons[notif.type] || { icon: "📋", color: "text-text-muted", bg: "bg-surface-light" };
              return (
                <div
                  key={notif.id}
                  className={`glass-card p-5 flex items-center gap-4 animate-slide-up transition-all duration-300 ${
                    !notif.read ? "border-l-2 border-l-accent" : "opacity-60"
                  }`}
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <div className={`w-10 h-10 rounded-xl ${typeInfo.bg} flex items-center justify-center text-lg flex-shrink-0`}>
                    {typeInfo.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${!notif.read ? "font-semibold" : "text-text-muted"}`}>
                      {notif.message}
                    </p>
                    <p className="text-text-muted/40 text-xs mt-1">
                      {new Date(notif.created_at).toLocaleDateString("es", {
                        day: "numeric", month: "short", year: "numeric",
                        hour: "2-digit", minute: "2-digit"
                      })}
                    </p>
                  </div>

                  {!notif.read && (
                    <button
                      onClick={() => markAsRead(notif.id)}
                      className="btn-icon flex-shrink-0"
                      title="Marcar como leída"
                    >
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
