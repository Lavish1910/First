import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Search,
  ShieldAlert,
  MapPin,
  Camera,
  ChevronRight,
  Filter,
} from "lucide-react";
import { useState } from "react";

const incidents = [
  {
    id: "INC-1024",
    title: "Unauthorized Entry Detected",
    description: "Person detected entering a restricted area.",
    location: "Block A - Main Entrance",
    camera: "CAM-01",
    time: "2 min ago",
    severity: "High",
    status: "Active",
  },
  {
    id: "INC-1023",
    title: "Suspicious Activity",
    description: "Unusual movement detected near the parking area.",
    location: "North Parking",
    camera: "CAM-08",
    time: "18 min ago",
    severity: "Medium",
    status: "Investigating",
  },
  {
    id: "INC-1022",
    title: "Crowd Detected",
    description: "Large crowd detected near the student center.",
    location: "Student Center",
    camera: "CAM-12",
    time: "42 min ago",
    severity: "Medium",
    status: "Investigating",
  },
  {
    id: "INC-1021",
    title: "Door Left Open",
    description: "Restricted laboratory door remained open.",
    location: "Science Block - Lab 204",
    camera: "CAM-15",
    time: "1 hr ago",
    severity: "Low",
    status: "Resolved",
  },
  {
    id: "INC-1020",
    title: "Emergency Alarm",
    description: "Emergency alarm triggered in the administration block.",
    location: "Administration Block",
    camera: "CAM-03",
    time: "2 hrs ago",
    severity: "High",
    status: "Resolved",
  },
];

function Incidents() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      incident.title.toLowerCase().includes(search.toLowerCase()) ||
      incident.location.toLowerCase().includes(search.toLowerCase()) ||
      incident.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || incident.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="incidents-page">
      {/* Page Header */}
      <div className="incidents-header">
        <div>
          <p className="eyebrow">INCIDENT MANAGEMENT</p>
          <h2>Incidents</h2>
          <p className="incidents-subtitle">
            Monitor, investigate and manage campus safety incidents.
          </p>
        </div>

        <div className="incident-security">
          <span className="status-dot"></span>
          System Monitoring Active
        </div>
      </div>

      {/* Statistics */}
      <div className="incident-stats">
        <div className="incident-stat-card">
          <div className="incident-stat-icon danger">
            <ShieldAlert size={20} />
          </div>

          <div>
            <p>Active Incidents</p>
            <h3>3</h3>
          </div>
        </div>

        <div className="incident-stat-card">
          <div className="incident-stat-icon warning">
            <Clock3 size={20} />
          </div>

          <div>
            <p>Investigating</p>
            <h3>2</h3>
          </div>
        </div>

        <div className="incident-stat-card">
          <div className="incident-stat-icon success">
            <CheckCircle2 size={20} />
          </div>

          <div>
            <p>Resolved Today</p>
            <h3>12</h3>
          </div>
        </div>

        <div className="incident-stat-card">
          <div className="incident-stat-icon neutral">
            <AlertTriangle size={20} />
          </div>

          <div>
            <p>Total Incidents</p>
            <h3>17</h3>
          </div>
        </div>
      </div>

      {/* Incident Panel */}
      <div className="incidents-panel">
        <div className="incidents-panel-header">
          <div>
            <p className="panel-label">RECENT EVENTS</p>
            <h3>Incident Log</h3>
          </div>

          <div className="incident-count">
            {filteredIncidents.length} incidents
          </div>
        </div>

        {/* Filters */}
        <div className="incident-filters">
          <div className="incident-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search incidents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-wrapper">
            <Filter size={15} />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Investigating">Investigating</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Incident List */}
        <div className="incident-list">
          {filteredIncidents.map((incident) => (
            <div className="incident-row" key={incident.id}>
              <div
                className={`incident-severity-icon ${incident.severity.toLowerCase()}`}
              >
                <AlertTriangle size={19} />
              </div>

              <div className="incident-main">
                <div className="incident-title-row">
                  <h4>{incident.title}</h4>

                  <span
                    className={`severity-badge ${incident.severity.toLowerCase()}`}
                  >
                    {incident.severity}
                  </span>
                </div>

                <p className="incident-description">
                  {incident.description}
                </p>

                <div className="incident-meta">
                  <span>
                    <MapPin size={12} />
                    {incident.location}
                  </span>

                  <span>
                    <Camera size={12} />
                    {incident.camera}
                  </span>

                  <span>
                    <Clock3 size={12} />
                    {incident.time}
                  </span>
                </div>
              </div>

              <div className="incident-right">
                <span
                  className={`incident-status ${incident.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {incident.status}
                </span>

                <span className="incident-id">
                  {incident.id}
                </span>
              </div>

              <button className="incident-view-btn">
                <ChevronRight size={18} />
              </button>
            </div>
          ))}

          {filteredIncidents.length === 0 && (
            <div className="no-incidents">
              <AlertTriangle size={28} />
              <h3>No incidents found</h3>
              <p>Try changing your search or filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Incidents;