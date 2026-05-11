import { Link } from 'react-router-dom'

export default function Dashboard(){
    return (
        <>
        <div className="dashboard-container">

      <div className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span className="dashboard-logo-icon">✚</span>
          <h2>SulaMed Hospital</h2>
        </div>

        <div className="dashboard-profile">
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="dashboard-profile-img"
          />
          <h3>Sarah Smith</h3>
          <p>ADMIN</p>
        </div>

        <div className="dashboard-menu">
          <p className="dashboard-menu-title">MAIN</p>

          <div className="dashboard-menu-item active">
            <span>▣</span>
            Dashboard
          </div>

          <div className="dashboard-submenu">
            <p>Dashboard 1</p>
            <p>Dashboard 2</p>
            <p>Doctor Dashboard</p>
            <p>Patient Dashboard</p>
            <p>Nurse Dashboard</p>
          </div>

          <div className="dashboard-menu-item">
            <span>🗂</span>
            Appointments
          </div>
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-topbar">
          <div className="dashboard-top-left">
            <span className="dashboard-menu-btn">☰</span>
          </div>

          <div className="dashboard-top-right">
            <span>🔔</span>
            <img
              src="https://flagcdn.com/w40/us.png"
              alt="flag"
              className="dashboard-flag"
            />

            <div className="dashboard-user">
              <span>Ella Jones</span>

              <img
                src="https://i.pravatar.cc/50"
                alt="user"
                className="dashboard-user-img"
              />
            </div>
          </div>
        </div>

        <div className="dashboard-header">
          <div>
            <h2>Dashboard</h2>
            <p>Home &gt; Dashboard</p>
          </div>

          <div className="dashboard-header-actions">
            <button>Add Patient</button>
            <button>Appointment</button>
          </div>
        </div>
        <div className="dashboard-cards">
          <div className="dashboard-card purple">
            <div className="dashboard-card-icon">⚕</div>

            <div>
              <h4>Appointments</h4>
              <h2>650</h2>
            </div>
          </div>

          <div className="dashboard-card orange">
            <div className="dashboard-card-icon">✂</div>

            <div>
              <h4>Operations</h4>
              <h2>54</h2>
            </div>
          </div>

          <div className="dashboard-card green">
            <div className="dashboard-card-icon">➕</div>

            <div>
              <h4>New Patients</h4>
              <h2>129</h2>
            </div>
          </div>

          <div className="dashboard-card blue">
            <div className="dashboard-card-icon">🎟</div>

            <div>
              <h4>Earning</h4>
              <h2>20125</h2>
            </div>
          </div>
        </div>

        <div className="dashboard-bottom">
          <div className="dashboard-chart">
            <h2>Patient Chart</h2>

            <div className="dashboard-chart-tabs">
              <span>Daily</span>
              <span>Weekly</span>
              <span>Monthly</span>
            </div>

            <div className="dashboard-circle">
              <div className="dashboard-circle-inner">
                <h1>75</h1>
                <p>Total People</p>
              </div>
            </div>
          </div>

          <div className="dashboard-appointments">
            <div className="dashboard-appointment-header">
              <h2>Appointments</h2>
              <span>April 2026</span>
            </div>

            <p className="dashboard-orange-text">
              3 appointments today
            </p>

            <div className="dashboard-appointment-card">
              <div>
                <h3>Bob Johnson</h3>
                <p>Task</p>
                <small>👨‍⚕ Dr. Verma</small>
              </div>

              <h3>09:00 AM</h3>
            </div>

            <div className="dashboard-appointment-card">
              <div>
                <h3>John Doe</h3>
                <p>Task</p>
                <small>👨‍⚕ Dr. Smith</small>
              </div>

              <h3>10:30 AM</h3>
            </div>
          </div>

          {/* CALENDAR */}
          <div className="dashboard-calendar">
            <div className="dashboard-calendar-top">
              <h3>APR 2026</h3>

              <div>
                <span>❮</span>
                <span>❯</span>
              </div>
            </div>

            <div className="dashboard-days">
              <span>M</span>
              <span>T</span>
              <span>W</span>
              <span>T</span>
              <span>F</span>
              <span>S</span>
              <span>S</span>
            </div>

            <div className="dashboard-dates">
              <span></span>
              <span></span>
              <span>1</span>
              <span className="active-date">2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>

              <span>6</span>
              <span>7</span>
              <span>8</span>
              <span>9</span>
              <span>10</span>
              <span>11</span>
              <span>12</span>

              <span>13</span>
              <span>14</span>
              <span>15</span>
              <span>16</span>
              <span>17</span>
              <span>18</span>
              <span>19</span>
            </div>
          </div>
        </div>
      </div>
    </div>


        </>
    );
}