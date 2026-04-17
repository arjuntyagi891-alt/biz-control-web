// ─────────────────────────────────────────────────────────────
//  ModuleCard.jsx
//  Single card in the dashboard module grid
//
//  Props:
//    module  : { id, label, icon, hasCount, badge, route }
//    count   : number | null   ← from API (null = no count shown)
//    onClick : () => void      ← navigate to module
// ─────────────────────────────────────────────────────────────

import "./ModuleCard.css";

// ── Static icon imports (exact filenames from assets/icons/) ──
import addProjectIcon   from "../../assets/icons/add-project.jpeg";
import bookPropertyIcon from "../../assets/icons/book-property.jpeg";
import staffIcon        from "../../assets/icons/staff.jpeg";
import hrIcon           from "../../assets/icons/hr-management.jpeg";
import crmIcon          from "../../assets/icons/crm.jpeg";
import socialIcon       from "../../assets/icons/social-media.jpeg";
import tutorialIcon     from "../../assets/icons/tutorial.jpeg";
import subscriptionIcon from "../../assets/icons/subscription.jpeg";

// ── Icon map: dashboardConfig icon key → imported image ───────
const ICON_MAP = {
  "add-project":    addProjectIcon,
  "book-property":  bookPropertyIcon,
  "staff":          staffIcon,
  "hr-management":  hrIcon,
  "crm":            crmIcon,
  "social-media":   socialIcon,
  "tutorial":       tutorialIcon,
  "subscription":   subscriptionIcon,
};

function ModuleCard({ module, count = null, onClick }) {
  const iconSrc = ICON_MAP[module.icon];

  return (
    <div className="module-card" onClick={onClick} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}>

      {/* ── Badge: "Beta Testing" top-right ── */}
      {module.badge && (
        <span className="module-card__badge">{module.badge}</span>
      )}

      {/* ── Count: number top-right (only if hasCount) ── */}
      {module.hasCount && count !== null && (
        <span className="module-card__count">{count}</span>
      )}

      {/* ── Icon ── */}
      <div className="module-card__icon-wrap">
        <img
          src={iconSrc}
          alt={module.label}
          className="module-card__icon"
        />
      </div>

      {/* ── Label ── */}
      <p className="module-card__label">{module.label}</p>

    </div>
  );
}

export default ModuleCard;
