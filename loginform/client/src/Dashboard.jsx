import React, { useEffect } from "react";
import axiosInstance from "./axiosInstance";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ user }) => {
  const navigate = useNavigate();

  async function handleSignOut() {
    try {
      await axiosInstance.post("/logout");
    } catch (error) {
      console.log("Logout error:", error);
    } finally {
      navigate("/login");
      alert("Signed out!");
    }
  }

  useEffect(() => {
    axiosInstance.get("/dashboard").catch((err) => console.log(err));
  }, []);
  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: "20px",
        }}
      >
        <div
          style={{
            maxWidth: 400,
            width: "100%",
            background: "white",
            padding: "32px",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
            textAlign: "center",
          }}
        >
          <h2 style={{ marginBottom: "16px", color: "#333", fontSize: "28px" }}>
            Dashboard
          </h2>
          <p style={{ color: "#666", fontSize: "16px" }}>
            Please log in to access the dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px 32px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          marginBottom: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1
            style={{
              color: "#333",
              fontSize: "32px",
              margin: 0,
              fontWeight: "700",
            }}
          >
            Dashboard
          </h1>
          <p style={{ color: "#666", margin: "8px 0 0 0", fontSize: "16px" }}>
            Welcome back, {user.name || "User"}!
          </p>
        </div>
        <button
          onClick={handleSignOut}
          style={{
            padding: "12px 24px",
            background: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#c82333")}
          onMouseLeave={(e) => (e.target.style.background = "#dc3545")}
        >
          Sign Out
        </button>
      </div>

      {/* Main Dashboard Content */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}
      >
        {/* User Profile Card */}
        <div
          style={{
            background: "white",
            padding: "32px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3
            style={{
              color: "#333",
              fontSize: "24px",
              marginBottom: "20px",
              fontWeight: "600",
            }}
          >
            Profile Information
          </h3>
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 0",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <strong style={{ color: "#555", fontWeight: "600" }}>
                Name:
              </strong>
              <span style={{ color: "#333", fontSize: "16px" }}>
                {user.name || "N/A"}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 0",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <strong style={{ color: "#555", fontWeight: "600" }}>
                Email:
              </strong>
              <span style={{ color: "#333", fontSize: "16px" }}>
                {user.email}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 0",
              }}
            >
              <strong style={{ color: "#555", fontWeight: "600" }}>
                Status:
              </strong>
              <span
                style={{
                  color: "#28a745",
                  backgroundColor: "#d4edda",
                  padding: "4px 12px",
                  borderRadius: "20px",
                  fontSize: "14px",
                  fontWeight: "500",
                }}
              >
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div
          style={{
            background: "white",
            padding: "32px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3
            style={{
              color: "#333",
              fontSize: "24px",
              marginBottom: "20px",
              fontWeight: "600",
            }}
          >
            Quick Actions
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <button
              style={{
                padding: "16px 20px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "transform 0.2s ease",
                textAlign: "left",
              }}
              onMouseEnter={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
            >
              📊 View Analytics
            </button>
            <button
              style={{
                padding: "16px 20px",
                background: "linear-gradient(135deg, #28a745 0%, #20c997 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "transform 0.2s ease",
                textAlign: "left",
              }}
              onMouseEnter={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
            >
              ⚙️ Settings
            </button>
            <button
              style={{
                padding: "16px 20px",
                background: "linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "transform 0.2s ease",
                textAlign: "left",
              }}
              onMouseEnter={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
            >
              📝 Create New
            </button>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div
        style={{
          background: "white",
          padding: "32px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          marginTop: "24px",
        }}
      >
        <h3
          style={{
            color: "#333",
            fontSize: "24px",
            marginBottom: "24px",
            fontWeight: "600",
          }}
        >
          Overview
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
        >
          <div
            style={{
              textAlign: "center",
              padding: "20px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "12px",
              color: "white",
            }}
          >
            <div style={{ fontSize: "32px", marginBottom: "8px" }}>📈</div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                marginBottom: "4px",
              }}
            >
              150
            </div>
            <div style={{ fontSize: "14px", opacity: "0.9" }}>Total Views</div>
          </div>
          <div
            style={{
              textAlign: "center",
              padding: "20px",
              background: "linear-gradient(135deg, #28a745 0%, #20c997 100%)",
              borderRadius: "12px",
              color: "white",
            }}
          >
            <div style={{ fontSize: "32px", marginBottom: "8px" }}>👥</div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                marginBottom: "4px",
              }}
            >
              89
            </div>
            <div style={{ fontSize: "14px", opacity: "0.9" }}>Active Users</div>
          </div>
          <div
            style={{
              textAlign: "center",
              padding: "20px",
              background: "linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)",
              borderRadius: "12px",
              color: "white",
            }}
          >
            <div style={{ fontSize: "32px", marginBottom: "8px" }}>📊</div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                marginBottom: "4px",
              }}
            >
              23
            </div>
            <div style={{ fontSize: "14px", opacity: "0.9" }}>Reports</div>
          </div>
          <div
            style={{
              textAlign: "center",
              padding: "20px",
              background: "linear-gradient(135deg, #dc3545 0%, #e83e8c 100%)",
              borderRadius: "12px",
              color: "white",
            }}
          >
            <div style={{ fontSize: "32px", marginBottom: "8px" }}>🔔</div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                marginBottom: "4px",
              }}
            >
              5
            </div>
            <div style={{ fontSize: "14px", opacity: "0.9" }}>
              Notifications
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  // ... existing code ...
};

export default Dashboard;
