// ─────────────────────────────────────────────────────────────
//  Dashboard.jsx
//  Main dashboard screen — shown after OTP verification
//  Wrapped in DashboardLayout (sidebar always visible on left)
// ─────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import DashboardLayout from "./DashboardLayout";
import DashboardHeader from "./DashboardHeader";
import ModuleCard from "./ModuleCard";
import { mergeCountsIntoModules } from "../../config/dashboardConfig";
import "./Dashboard.css";

function Dashboard() {
  const { panel }  = useParams();
  const navigate   = useNavigate();
  const location   = useLocation();

  const [user, setUser] = useState({
    name:          "",
    mobile:        "",
    walletBalance: 0,
    companyName:   "Biz Control",
    referralCode:  "",
    avatar:        null,
  });

  const [commission, setCommission]     = useState(0);
  const [moduleCounts, setModuleCounts] = useState({
    "my-project": 0,
    "my-booking": 0,
    "my-staff":   0,
  });

  useEffect(() => {
    const state = location.state || {};
    if (state.mobile) {
      setUser((prev) => ({ ...prev, mobile: state.mobile, name: state.mobile }));
    }
    // TODO: when backend ready:
    // const { data } = await api.get(`/${panel}/profile`);
    // setUser({ name: data.name, mobile: data.mobile, walletBalance: data.walletBalance,
    //           companyName: data.companyName, referralCode: data.referralCode, avatar: data.avatar });
    // setModuleCounts(data.counts);
    // setCommission(data.commission);
  }, [panel, location.state]);

  const modules = mergeCountsIntoModules(panel, moduleCounts);

  return (
    <DashboardLayout panel={panel} user={user}>
      <div className="dashboard">

        {/* Header */}
        <DashboardHeader
          user={user}
          onSettings={() => navigate(`/${panel}/settings`)}
          onNotification={() => navigate(`/${panel}/notification`)}
          onViewPlan={() => navigate(`/${panel}/subscription`)}
          onSelectBranch={() => console.log("select branch")}
          onCreateBranch={() => console.log("create branch")}
        />

        {/* Module Grid */}
        <div className="dashboard__content">
          <div className="dashboard__grid">
            {modules.map((module) => (
              <ModuleCard
                key={module.id}
                module={module}
                count={module.count}
                onClick={() => navigate(`/${panel}/${module.route}`)}
              />
            ))}
          </div>

          {/* Commission card — builder only */}
          {panel === "builder" && (
            <div className="dashboard__commission">
              <p className="commission__label">Company Commission</p>
              <p className="commission__amount">
                ₹{commission.toLocaleString("en-IN")}
              </p>
              <button
                className="commission__pay-btn"
                onClick={() => navigate(`/${panel}/pay-commission`)}
              >
                Pay Now
              </button>
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
}

export default Dashboard;