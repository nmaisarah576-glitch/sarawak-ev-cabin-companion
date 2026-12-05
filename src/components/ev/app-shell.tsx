import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Battery,
  Bell,
  Car,
  CircleParking,
  LayoutGrid,
  Menu,
  Navigation,
  Snowflake,
  Thermometer,
  Wifi,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kuching",
        }).format(new Date()),
      );
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="ev-app">
      <aside className={`ev-sidebar ${collapsed ? "collapsed" : ""}`}>
        <Link to="/" className="ev-brand">
          <Zap className="ev-brand-icon" fill="currentColor" />
          <div className="brand-text">
            SARAWAK EV<div className="brand-caption">SMART ELECTRIC MOBILITY</div>
          </div>
        </Link>
        <nav className="ev-nav" aria-label="Main navigation">
          <div className="nav-caption">MENU</div>
          {[
            { to: "/" as const, label: "Main Dashboard", icon: LayoutGrid },
            { to: "/climate" as const, label: "Climate Control", icon: Snowflake },
            { to: "/navigation" as const, label: "Navigation & Range", icon: Navigation },
          ].map((n) => (
            <Button key={n.to} variant="evNav" asChild>
              <Link
                to={n.to}
                activeOptions={{ exact: true }}
                className="ev-nav-link"
                title={n.label}
              >
                <n.icon />
                <span className="nav-text">{n.label}</span>
              </Link>
            </Button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-vehicle">
            <Car size={23} />
            <div>
              <strong>SARAWAK EV</strong>
              <small>Your electric companion</small>
            </div>
          </div>
          <span className="demo-label">
            <span className="status-dot" />
            DEMONSTRATION MODE
          </span>
        </div>
      </aside>
      <main className={`ev-main ${collapsed ? "sidebar-collapsed" : ""}`}>
        <header className="ev-topbar">
          <div className="top-status">
            <Button
              variant="ghost"
              size="icon"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title="Toggle sidebar"
              onClick={() => setCollapsed(!collapsed)}
            >
              <Menu />
            </Button>
            <span className="parked">
              <CircleParking size={14} />
              PARKED
            </span>
            <span className="connected">
              <Wifi size={15} />
              CONNECTED <small>(DEMO)</small>
            </span>
          </div>
          <div className="top-tools">
            <span className="outside-label">
              <Thermometer size={16} />
              28°C
            </span>
            <i className="topbar-divider" />
            <span>
              <Battery size={20} />
              78%
            </span>
            <span>{time}</span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              aria-expanded={notifications}
              title="Notifications"
              className="notification-button"
              onClick={() => setNotifications(!notifications)}
            >
              <Bell />
            </Button>
          </div>
        </header>
        {notifications && (
          <div className="notification-popover">
            <strong>All systems normal</strong>
            <p>
              Your sample vehicle is ready.
              <br />
              Battery: 78% · Estimated range: 320 km
              <br />
              No new alerts.
            </p>
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
