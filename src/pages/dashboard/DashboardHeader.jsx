// ─────────────────────────────────────────────────────────────
//  DashboardHeader.jsx
//  Covers the full top section visible in all dashboard screenshots:
//    Row 1 → Navbar   : hamburger + flag | settings | bell
//    Row 2 → UserInfo : name + view plan | date + wallet
//    Row 3 → Branch   : Select Branch | + Create Branch
//
//  Props:
//    user         : { name, walletBalance }   ← from API/auth context
//    onMenuOpen   : () => void                ← opens Sidebar drawer
//    onSettings   : () => void
//    onNotification: () => void
//    onViewPlan   : () => void
//    onSelectBranch  : () => void
//    onCreateBranch  : () => void
// ─────────────────────────────────────────────────────────────

import "./DashboardHeader.css";
import indiaFlag from "../../assets/india.png";
import { useSidebarToggle } from "./DashboardLayout";

// ── Inline SVG icons (no external dependency needed) ─────────
const HamburgerIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round">
    <line x1="3" y1="6"  x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const SettingsIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06
             a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09
             A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83
             l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09
             A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83
             l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09
             a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83
             l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09
             a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const BellIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const WalletIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M16 12h.01" />
    <path d="M2 10h20" />
  </svg>
);

const ChevronDown = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

// ── Format date exactly as shown in screenshots: "12 Apr 2026" ─
const formatDate = (date = new Date()) => {
  return date.toLocaleDateString("en-IN", {
    day:   "numeric",
    month: "short",
    year:  "numeric",
  });
};

// ── Format currency exactly as shown: ₹0 / ₹1,200 ────────────
const formatWallet = (amount = 0) => {
  if (amount === 0) return "₹0";
  return `₹${amount.toLocaleString("en-IN")}`;
};

// ─────────────────────────────────────────────────────────────
//  Component
// ─────────────────────────────────────────────────────────────
function DashboardHeader({
  user = { name: "", walletBalance: 0 },
  onSettings      = () => {},
  onNotification  = () => {},
  onViewPlan      = () => {},
  onSelectBranch  = () => {},
  onCreateBranch  = () => {},
}) {
  // Hamburger toggles sidebar — wired via context from DashboardLayout
  const toggleSidebar = useSidebarToggle();
  return (
    <header className="dash-header">

      {/* ── Row 1 : Navbar ───────────────────────────────── */}
      <div className="dash-navbar">

        {/* Left: hamburger + flag */}
        <div className="dash-navbar__left">
          <button
            className="dash-icon-btn"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            <HamburgerIcon />
          </button>

          <img
            src={indiaFlag}
            alt="India"
            className="dash-flag"
          />
        </div>

        {/* Center: settings */}
        <button
          className="dash-icon-btn dash-settings-btn"
          onClick={onSettings}
          aria-label="Settings"
        >
          <SettingsIcon />
        </button>

        {/* Right: bell */}
        <button
          className="dash-icon-btn"
          onClick={onNotification}
          aria-label="Notifications"
        >
          <BellIcon />
        </button>

      </div>

      {/* ── Row 2 : User Info ─────────────────────────────── */}
      <div className="dash-userinfo">

        {/* Left: name + view plan */}
        <div className="dash-userinfo__left">
          <p className="dash-username">{user.name || "Loading..."}</p>
          <button className="dash-viewplan-btn" onClick={onViewPlan}>
            View Plan <ChevronDown />
          </button>
        </div>

        {/* Right: date + wallet */}
        <div className="dash-userinfo__right">
          <p className="dash-date">{formatDate()}</p>
          <div className="dash-wallet">
            <WalletIcon />
            <span>{formatWallet(user.walletBalance)}</span>
          </div>
        </div>

      </div>

      {/* ── Row 3 : Branch Bar ────────────────────────────── */}
      <div className="dash-branch-bar">

        <button
          className="dash-branch-btn dash-branch-btn--select"
          onClick={onSelectBranch}
        >
          Select Branch
        </button>

        <button
          className="dash-branch-btn dash-branch-btn--create"
          onClick={onCreateBranch}
        >
          <PlusIcon />
          Create Branch
        </button>

      </div>

    </header>
  );
}

export default DashboardHeader;