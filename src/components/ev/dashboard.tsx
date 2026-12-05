import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Battery,
  BatteryCharging,
  CalendarDays,
  Car,
  Check,
  CircleParking,
  Clock3,
  Fan,
  Gauge,
  Leaf,
  MapPin,
  Maximize2,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useVehicle } from "./ev-state";
import { RouteMap } from "./route-map";
import { adjustTemperature, INITIAL_DESTINATION, SAMPLE_BATTERY, sampleRoute } from "@/lib/ev";
import vehicleAsset from "@/assets/ev-top-view.asset.json";

function Panel({
  title,
  icon,
  label,
  children,
}: {
  title: string;
  icon: ReactNode;
  label?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="ev-panel">
      <header className="panel-header">
        <h2 className="panel-title">
          {icon}
          {title}
        </h2>
        {label}
      </header>
      {children}
    </section>
  );
}
function NavigationPanel({ full = false }: { full?: boolean }) {
  const v = useVehicle();
  const [draft, setDraft] = useState(v.destination);
  const [alternate, setAlternate] = useState(false);
  const route = sampleRoute(v.destination, v.saving);
  return (
    <Panel
      title={full ? "Navigation & range" : "Navigation preview"}
      icon={<Navigation />}
      label={
        <span className="live-pill">
          <span className="status-dot" /> SAMPLE ROUTE
        </span>
      }
    >
      {full && (
        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (draft.trim()) v.setDestination(draft.trim());
          }}
        >
          <input
            aria-label="Destination"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Search destination"
            required
          />
          <Button
            variant="default"
            size="icon"
            type="submit"
            aria-label="Find route"
            title="Find route"
          >
            <Search />
          </Button>
        </form>
      )}
      <RouteMap expanded={full} alternate={alternate} destination={v.destination} />
      <div className="route-summary">
        <div className="destination-line">
          <MapPin />
          <div>
            <small>DESTINATION</small>
            {v.destination}
          </div>
        </div>
        <div className="route-metrics">
          <div>
            <strong>
              {route.distance}
              <small>km</small>
            </strong>
            <div className="metric-label">Distance</div>
          </div>
          <div>
            <strong>
              {route.minutes}
              <small>min</small>
            </strong>
            <div className="metric-label">Travel time</div>
          </div>
          {full && (
            <div>
              <strong>
                {route.remaining}
                <small>%</small>
              </strong>
              <div className="metric-label">On arrival</div>
            </div>
          )}
        </div>
      </div>
      {full && (
        <div className="route-note">
          From Kuching · Via Jalan Sultan Tengah
          <br />
          {v.saving
            ? "Energy-efficient route · Battery saving enabled"
            : "Recommended route · Light traffic"}
          <br />
          Illustrative map and estimated sample route.
        </div>
      )}
      <div className="panel-actions">
        <Button
          variant="ev"
          size="sm"
          onClick={() => {
            v.setDestination(INITIAL_DESTINATION);
            setDraft(INITIAL_DESTINATION);
            setAlternate(false);
          }}
        >
          <RotateCcw />
          Reset
        </Button>
        <Button
          variant="ev"
          size="sm"
          aria-pressed={alternate}
          onClick={() => setAlternate(!alternate)}
        >
          <Maximize2 />
          {alternate ? "Top view" : "Map view"}
        </Button>
        {!full && (
          <Button variant="ev" size="sm" asChild>
            <Link to="/navigation">
              <Navigation />
              Route
            </Link>
          </Button>
        )}
      </div>
    </Panel>
  );
}
function VehiclePanel() {
  const v = useVehicle();
  const [tab, setTab] = useState("Whole Car");
  return (
    <Panel
      title="Vehicle overview"
      icon={<Car />}
      label={<span className="panel-kicker">SARAWAK EV</span>}
    >
      <div className="vehicle-tabs" role="tablist" aria-label="Vehicle view">
        {["Drive", "Whole Car", "Wheels"].map((t) => (
          <Button
            key={t}
            variant={tab === t ? "evActive" : "evGhost"}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      <div
        className={`vehicle-stage ${tab === "Drive" ? "drive" : tab === "Wheels" ? "wheels" : ""}`}
      >
        <img
          src={vehicleAsset.url}
          alt="Top view of a silver electric vehicle"
          className="vehicle-image"
        />
        <div className="vehicle-callout callout-left">
          {tab === "Wheels" ? "Front tyres" : tab === "Drive" ? "Drive mode" : "Cabin"}
          <strong>
            {tab === "Wheels"
              ? "2.4 bar"
              : tab === "Drive"
                ? v.saving
                  ? "ECO"
                  : "Comfort"
                : `${v.driver}°C`}
          </strong>
        </div>
        <div className="vehicle-callout callout-right">
          {tab === "Wheels" ? "Rear tyres" : tab === "Drive" ? "Gear" : "Outside"}
          <strong>{tab === "Wheels" ? "2.4 bar" : tab === "Drive" ? "P · Parked" : "28°C"}</strong>
        </div>
      </div>
      <div className="vehicle-status">
        <ShieldCheck size={12} />
        {tab === "Wheels" ? "ALL TYRE PRESSURES NORMAL" : "ALL SYSTEMS NORMAL"}
      </div>
      <div className="battery-section">
        <div className="battery-heading">
          <span>
            <Battery size={15} />
            Battery level
          </span>
          <strong>{SAMPLE_BATTERY}%</strong>
        </div>
        <div className="battery-track">
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} className={i < 19 ? "charged" : ""} />
          ))}
        </div>
        <div className="battery-bottom">
          <span>Estimated range</span>
          <span>{v.saving ? "342" : "320"} km</span>
        </div>
      </div>
      <div className="saving-row">
        <span>
          <Leaf />
          Battery-saving mode
        </span>
        <Switch aria-label="Battery-saving mode" checked={v.saving} onCheckedChange={v.setSaving} />
      </div>
    </Panel>
  );
}
function ClimatePanel() {
  const v = useVehicle();
  return (
    <Panel
      title="Climate control"
      icon={<Snowflake />}
      label={<span className="live-pill">{v.ac ? "A/C ON" : "A/C OFF"}</span>}
    >
      <div className="climate-intro">
        <Thermometer size={12} />
        Dual-zone climate
      </div>
      <div className="temperature-grid">
        {[
          { name: "Driver", value: v.driver, set: v.setDriver },
          { name: "Passenger", value: v.passenger, set: v.setPassenger },
        ].map((z) => (
          <div className="temperature-zone" key={z.name}>
            <div className="zone-label">{z.name.toUpperCase()}</div>
            <div className="temp-value" aria-label={`${z.name} temperature`}>
              {z.value}
              <sup>°C</sup>
            </div>
            <div className="temp-controls">
              <Button
                variant="ev"
                size="icon"
                aria-label={`Decrease ${z.name.toLowerCase()} temperature`}
                title="Decrease temperature"
                onClick={() => z.set(adjustTemperature(z.value, -1))}
              >
                <Minus />
              </Button>
              <Button
                variant="ev"
                size="icon"
                aria-label={`Increase ${z.name.toLowerCase()} temperature`}
                title="Increase temperature"
                onClick={() => z.set(adjustTemperature(z.value, 1))}
              >
                <Plus />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="fan-section">
        <div className="fan-heading">
          <span>
            <Fan size={15} />
            Fan speed
          </span>
          <small>Level {v.fan}</small>
        </div>
        <div className="fan-slider">
          <Fan size={12} />
          <Slider
            min={0}
            max={7}
            step={1}
            value={[v.fan]}
            onValueChange={(values) => {
              const value = values[0];
              if (value !== undefined) {
                v.setFan(value);
                v.setAuto(false);
              }
            }}
            aria-label="Fan speed"
          />
          <Fan size={19} />
        </div>
        <div className="fan-scale">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
      </div>
      <div className="climate-options">
        {[
          { name: "Air conditioning", icon: Snowflake, value: v.ac, set: v.setAc },
          { name: "Automatic climate", icon: Activity, value: v.auto, set: v.setAuto },
          { name: "Front windscreen defrost", icon: Wind, value: v.defrost, set: v.setDefrost },
          {
            name: "Air recirculation",
            icon: RotateCcw,
            value: v.recirculation,
            set: v.setRecirculation,
          },
        ].map((o) => (
          <div key={o.name} className={`climate-option ${o.value ? "enabled" : ""}`}>
            <span>
              <o.icon />
              {o.name}
            </span>
            <Switch aria-label={o.name} checked={o.value} onCheckedChange={o.set} />
          </div>
        ))}
      </div>
      <div className="climate-footer">
        <Leaf size={11} />
        {v.saving ? "Energy-saving climate enabled" : "Cabin comfort, intelligently balanced"}
      </div>
    </Panel>
  );
}
function DrivePanel() {
  const v = useVehicle();
  const [view, setView] = useState(0);
  return (
    <Panel
      title={view ? "Energy efficiency" : "Drive status"}
      icon={<Gauge />}
      label={<span className="panel-kicker">PARKED</span>}
    >
      <div className="gauge-controls">
        <Button
          variant="ev"
          size="icon"
          aria-label="Previous drive statistic"
          onClick={() => setView(view ? 0 : 1)}
        >
          <ArrowDown />
        </Button>
        <span>
          {view ? "ENERGY USAGE" : "MAX"} <strong>{view ? "14.2" : "90"}</strong>{" "}
          {view ? "kWh/100 km" : "km/h"}
        </span>
        <Button
          variant="ev"
          size="icon"
          aria-label="Next drive statistic"
          onClick={() => setView(view ? 0 : 1)}
        >
          <ArrowUp />
        </Button>
      </div>
      <div className="drive-gauge">
        <svg viewBox="0 0 300 280" aria-hidden="true">
          <path d="M55 222 A120 120 0 1 1 245 222" className="gauge-track" />
          <path d="M55 222 A120 120 0 1 1 215 52" className="gauge-progress" />
          <path d="M104 190 A58 58 0 1 1 196 190" className="gauge-inner" />
        </svg>
        <div className="gauge-energy">
          <strong>{view ? "14.2" : "22"}</strong>
          <small>{view ? "kWh/100 km" : "kWh"}</small>
        </div>
        <div className="gauge-speed">
          <strong>0</strong>
          <small>km/h</small>
          <span>VEHICLE PARKED</span>
        </div>
      </div>
      <div className="energy-graph">
        <svg viewBox="0 0 300 55" role="img" aria-label="Sample energy consumption graph">
          <path d="M0 20L8 38 16 23 23 30 31 20 39 35 48 18 56 28 63 21 72 37 80 26 88 33 96 18 104 30 112 21 120 34 130 20 137 29 145 24 152 35 161 20 170 31 178 23 187 28 197 15 204 30 214 25 222 36 233 20 242 29 251 18 260 34 269 27 280 32 290 20 298 30" />
        </svg>
        <span>Avg. 14.2 kWh / 100 km</span>
      </div>
      <div className="drive-summary">
        <span>
          <Check size={13} />
          Ready for your next journey
        </span>
        <Button variant="evGhost" size="sm" asChild>
          <Link to="/climate">
            <Snowflake />
            Climate
          </Link>
        </Button>
      </div>
      <div className="climate-footer">
        <Leaf size={12} />
        {v.saving ? "Battery-saving mode active" : "Comfort drive mode"}
      </div>
    </Panel>
  );
}
export function Dashboard({
  module = "dashboard",
}: {
  module?: "dashboard" | "climate" | "navigation";
}) {
  const title =
    module === "climate"
      ? "Climate Control"
      : module === "navigation"
        ? "Navigation & Range"
        : "Main Dashboard";
  return (
    <div className="ev-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">YOUR SMART ELECTRIC JOURNEY</div>
          <h1>{title}</h1>
          <p>
            {module === "climate"
              ? "A comfortable cabin. A better journey."
              : module === "navigation"
                ? "Your next destination, within reach."
                : "Drive safely. Stay connected."}
          </p>
        </div>
        <span className="date-label">
          <ShieldCheck size={14} />
          VEHICLE READY
        </span>
      </div>
      <div className="dashboard-grid">
        <NavigationPanel full={module === "navigation"} />
        <VehiclePanel />
        {module === "dashboard" ? <DrivePanel /> : <ClimatePanel />}
      </div>
      <section className="journey-section">
        <div className="section-heading">
          <h2>Today’s journey</h2>
          <span>YOUR DAILY DRIVING SNAPSHOT</span>
        </div>
        <div className="journey-metrics">
          {[
            { icon: Navigation, label: "Distance travelled", value: "42.8", unit: "km" },
            { icon: Zap, label: "Average consumption", value: "14.2", unit: "kWh/100 km" },
            { icon: Clock3, label: "Driving time", value: "1h 12", unit: "min" },
            { icon: Leaf, label: "CO₂ saved", value: "6.4", unit: "kg" },
          ].map((s) => (
            <div className="journey-stat" key={s.label}>
              <s.icon />
              <div>
                <small>{s.label}</small>
                <strong>
                  {s.value}
                  <span>{s.unit}</span>
                </strong>
              </div>
            </div>
          ))}
        </div>
      </section>
      <footer className="ev-footer">
        <span>
          <ShieldCheck size={12} />
          Smarter journeys. Greener tomorrow.
        </span>
        <span>Demonstration mode · Sample vehicle and route data</span>
      </footer>
    </div>
  );
}
