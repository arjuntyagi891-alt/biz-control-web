// ─────────────────────────────────────────────────────────────
//  Sidebar.jsx
//  Fixed left sidebar — website layout (like Lavender screenshots)
//  Expanded: 260px with labels | Collapsed: 64px icons only
//
//  Props:
//    panel    : "builder" | "property" | "business"
//    user     : { name, mobile, avatar, companyName, referralCode }
//    isOpen   : boolean
//    onToggle : () => void
// ─────────────────────────────────────────────────────────────

import { useNavigate, useLocation } from "react-router-dom";
import { getSidebarItems } from "../../config/dashboardConfig";
import "./Sidebar.css";

// ── All inline SVG icons ──────────────────────────────────────
const ICONS = {
  dashboard: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  profile: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
  ),
  "add-staff": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.5"/>
      <path d="M2 20c0-3.5 3.1-6 7-6s7 2.5 7 6"/>
      <line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/>
    </svg>
  ),
  "my-booking": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="17" rx="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
      <rect x="7" y="14" width="4" height="3" rx="0.5"/>
    </svg>
  ),
  transaction: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="14" rx="2"/>
      <line x1="3" y1="9" x2="21" y2="9"/>
      <line x1="7" y1="14" x2="10" y2="14"/>
    </svg>
  ),
  notification: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  ),
  support: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="M9 9a3 3 0 1 1 4.5 2.6C12.5 12.6 12 13.3 12 14"/>
      <circle cx="12" cy="17.5" r="0.6" fill="currentColor"/>
    </svg>
  ),
  franchise: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="13" width="6" height="8"/><rect x="9" y="9" width="6" height="12"/>
      <rect x="16" y="5" width="6" height="16"/>
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l7 4v5c0 4.5-3 8.7-7 10C8 19.7 5 15.5 5 11V6z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  ),
  privacy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l7 4v5c0 4.5-3 8.7-7 10C8 19.7 5 15.5 5 11V6z"/>
    </svg>
  ),
  feedback: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      <line x1="9" y1="10" x2="15" y2="10"/><line x1="9" y1="13" x2="13" y2="13"/>
    </svg>
  ),
  info: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <line x1="12" y1="11" x2="12" y2="16"/>
      <circle cx="12" cy="8" r="0.6" fill="currentColor"/>
    </svg>
  ),
  terms: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="8" y1="13" x2="16" y2="13"/>
      <line x1="8" y1="17" x2="12" y2="17"/>
    </svg>
  ),
  logout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  ),
  chevronLeft: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  ),
  chevronRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 6 15 12 9 18"/>
    </svg>
  ),
};

// ── Map sidebar item icon key → ICONS key ─────────────────────
const ICON_MAP = {
  dashboard:        "dashboard",
  profile:          "profile",
  "add-staff":      "add-staff",
  "my-booking":     "my-booking",
  transaction:      "transaction",
  notification:     "notification",
  support:          "support",
  franchise:        "franchise",
  shield:           "shield",
  feedback:         "feedback",
  info:             "info",
  privacy:          "privacy",
  terms:            "terms",
  logout:           "logout",
};

// ─────────────────────────────────────────────────────────────
function Sidebar({ panel, user = {}, isOpen, onToggle }) {
  const navigate  = useNavigate();
  const location  = useLocation();
  const items     = getSidebarItems(panel);

  const isActive = (item) =>
    item.route && location.pathname === `/${panel}/${item.route}`;

  const handleItemClick = (item) => {
    if (item.id === "logout") {
      // TODO: clear token → localStorage.removeItem("token");
      navigate(`/${panel}/login`);
      return;
    }
    if (item.route) {
      navigate(`/${panel}/${item.route}`);
    }
  };

  const handleCopyReferral = () => {
    if (user.referralCode) {
      navigator.clipboard?.writeText(user.referralCode);
    }
  };

  // First letter fallback for avatar
  const initial = (user.companyName || user.name || "B")[0].toUpperCase();
  const userInitial = (user.name || "U")[0].toUpperCase();

  return (
    <aside className={`sidebar ${isOpen ? "sidebar--open" : "sidebar--collapsed"}`}>

      {/* ── Header: navy bg, avatar + "Biz Control" ──────── */}
      <div className="sidebar__header">
        <div className="sidebar__avatar">
          {user.avatar
            ? <img src={user.avatar} alt={user.companyName || "Company"} />
            : <span>{initial}</span>
          }
        </div>

        {isOpen && (
          <div className="sidebar__header-info">
            <p className="sidebar__brand">Biz Control</p>
            {user.referralCode && (
              <div className="sidebar__referral-row">
                <span className="sidebar__referral-text">
                  Referral: {user.referralCode}
                </span>
                <button
                  className="sidebar__copy-btn"
                  onClick={handleCopyReferral}
                  aria-label="Copy referral code"
                  title="Copy referral code"
                >
                  {ICONS.copy}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Scrollable menu ───────────────────────────────── */}
      <nav className="sidebar__nav">
        <ul className="sidebar__menu">
          {items.map((item) => {
            const active   = isActive(item);
            const iconKey  = ICON_MAP[item.icon] || "info";
            const isLogout = item.id === "logout";

            return (
              <li key={item.id}>
                <button
                  className={[
                    "sidebar__item",
                    active   ? "sidebar__item--active"  : "",
                    isLogout ? "sidebar__item--logout"  : "",
                  ].join(" ")}
                  onClick={() => handleItemClick(item)}
                  title={!isOpen ? item.label : ""}
                  aria-current={active ? "page" : undefined}
                >
                  {/* Icon box */}
                  <span className="sidebar__icon-box">
                    {ICONS[iconKey]}
                  </span>

                  {/* Label — hidden when collapsed */}
                  {isOpen && (
                    <span className="sidebar__item-label">{item.label}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── Footer: user name + mobile (expanded only) ────── */}
      {isOpen && (
        <div className="sidebar__footer">
          <div className="sidebar__footer-avatar">
            {user.avatar
              ? <img src={user.avatar} alt={user.name} />
              : <span>{userInitial}</span>
            }
          </div>
          <div className="sidebar__footer-info">
            <p className="sidebar__footer-name">{user.name || "User"}</p>
            {user.mobile && (
              <p className="sidebar__footer-mobile">{user.mobile}</p>
            )}
          </div>
        </div>
      )}

    </aside>
  );
}

export default Sidebar;