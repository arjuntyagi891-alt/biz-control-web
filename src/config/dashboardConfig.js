// ─────────────────────────────────────────────────────────────
//  dashboardConfig.js
//  Single source of truth for:
//    - Which modules appear on which panel's dashboard
//    - Which modules have a live count (fetched from API)
//    - Which modules have a badge (e.g. "Beta Testing")
//    - Route each module navigates to
//    - Sidebar menu items per panel
// ─────────────────────────────────────────────────────────────

export const DASHBOARD_MODULES = {

  builder: [
    { id: "my-project",   label: "My Project",           icon: "add-project",   hasCount: true,  badge: null,           route: "my-project"   },
    { id: "my-booking",   label: "My Booking",            icon: "book-property", hasCount: true,  badge: null,           route: "my-booking"   },
    { id: "my-staff",     label: "My Staff",              icon: "staff",         hasCount: true,  badge: null,           route: "my-staff"     },
    { id: "social-media", label: "Connect Social Media",  icon: "social-media",  hasCount: false, badge: null,           route: "social-media" },
    { id: "hr-management",label: "HR Management",         icon: "hr-management", hasCount: false, badge: null,           route: "hr-management"},
    { id: "crm",          label: "CRM",                   icon: "crm",           hasCount: false, badge: "Beta Testing",  route: "crm"          },
    { id: "tutorial",     label: "Tutorial",              icon: "tutorial",      hasCount: false, badge: null,           route: "tutorial"     },
    { id: "subscription", label: "Subscription Plan",     icon: "subscription",  hasCount: false, badge: null,           route: "subscription" },
  ],

  property: [
    { id: "hr-management",   label: "HR Management",          icon: "hr-management", hasCount: false, badge: null,          route: "hr-management"   },
    { id: "crm",             label: "CRM",                    icon: "crm",           hasCount: false, badge: "Beta Testing", route: "crm"             },
    { id: "project-booking", label: "Project Booking System", icon: "book-property", hasCount: false, badge: null,          route: "project-booking" },
    { id: "social-media",    label: "Connect Social Media",   icon: "social-media",  hasCount: false, badge: null,          route: "social-media"    },
    { id: "subscription",    label: "Subscription Plan",      icon: "subscription",  hasCount: false, badge: null,          route: "subscription"    },
    { id: "tutorial",        label: "Tutorial",               icon: "tutorial",      hasCount: false, badge: null,          route: "tutorial"        },
  ],

  business: [
    { id: "hr-management", label: "HR Management",        icon: "hr-management", hasCount: false, badge: null,          route: "hr-management" },
    { id: "crm",           label: "CRM",                  icon: "crm",           hasCount: false, badge: "Beta Testing", route: "crm"           },
    { id: "social-media",  label: "Connect Social Media", icon: "social-media",  hasCount: false, badge: null,          route: "social-media"  },
    { id: "subscription",  label: "Subscription Plan",    icon: "subscription",  hasCount: false, badge: null,          route: "subscription"  },
    { id: "tutorial",      label: "Tutorial",             icon: "tutorial",      hasCount: false, badge: null,          route: "tutorial"      },
  ],
};

// ── Sidebar Items ─────────────────────────────────────────────
// "Dashboard" is first — active by default on login
// "My Booking" injected after "add-staff" for property panel only

export const SIDEBAR_ITEMS = {

  common: [
    { id: "dashboard",        label: "Dashboard",               icon: "dashboard",    route: "dashboard"        },
    { id: "my-profile",       label: "My Profile",              icon: "profile",      route: "profile"          },
    { id: "add-staff",        label: "Add Staff",               icon: "add-staff",    route: "add-staff"        },
    { id: "transaction",      label: "Transaction",             icon: "transaction",  route: "transaction"      },
    { id: "notification",     label: "Notification",            icon: "notification", route: "notification"     },
    { id: "support",          label: "Support & Help",          icon: "support",      route: "support"          },
    { id: "franchise",        label: "Frenchise",               icon: "franchise",    route: "franchise"        },
    { id: "franchise-privacy",label: "Frenchise Privacy Policy",icon: "shield",       route: "franchise-privacy"},
    { id: "feedback",         label: "Feedback",                icon: "feedback",     route: "feedback"         },
    { id: "about",            label: "About App",               icon: "info",         route: "about"            },
    { id: "privacy-policy",   label: "Privacy Policy",          icon: "privacy",      route: "privacy-policy"   },
    { id: "terms",            label: "Terms and Condition",     icon: "terms",        route: "terms"            },
    { id: "logout",           label: "Logout",                  icon: "logout",       route: null               },
  ],

  // "My Booking" inserted after "add-staff" for property/dealer only
  property: [
    {
      id:          "my-booking",
      label:       "My Booking",
      icon:        "my-booking",
      route:       "my-booking",
      insertAfter: "add-staff",
    },
  ],

  builder:  [],
  business: [],
};

// ── Helper: get merged sidebar items for a panel ──────────────
export const getSidebarItems = (panel) => {
  const base   = [...SIDEBAR_ITEMS.common];
  const extras = SIDEBAR_ITEMS[panel] || [];

  extras.forEach((extraItem) => {
    const insertIndex = base.findIndex((item) => item.id === extraItem.insertAfter);
    if (insertIndex !== -1) {
      base.splice(insertIndex + 1, 0, extraItem);
    } else {
      base.push(extraItem);
    }
  });

  return base;
};

// ── Helper: get modules for a panel ──────────────────────────
export const getModules = (panel) => DASHBOARD_MODULES[panel] || [];

// ── Helper: merge API counts into module list ─────────────────
export const mergeCountsIntoModules = (panel, apiCounts = {}) => {
  return getModules(panel).map((module) => ({
    ...module,
    count: module.hasCount ? (apiCounts[module.id] ?? 0) : null,
  }));
};