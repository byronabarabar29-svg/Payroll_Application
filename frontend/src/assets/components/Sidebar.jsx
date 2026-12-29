import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="min-h-full w-72 bg-base-200 p-4">
      <div className="flex items-center gap-3 px-3 pb-4">
        <div className="w-10 h-10 rounded-full bg-base-300" />
        <NavLink to="/index" className="text-xl font-bold text-primary">Logo</NavLink>
      </div>

      <ul className="menu w-full p-0">
        <li>
          <details>
            <summary>Dashboard</summary>
            <ul>
              <li><NavLink to='/index' end>Overview</NavLink></li>
              <li><NavLink to='/approvals'>Pending Approvals</NavLink></li>
              <li><NavLink to='/alerts'>Compliance Alerts</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>Employee Directory / Profiles</summary>
            <ul>
              <li><NavLink to='/employees'>All Employees</NavLink></li>
              <li><NavLink to='/departments'>Departments</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>Time &amp; Attendance</summary>
            <ul>
              <li><NavLink to='/timesheets'>Timesheets</NavLink></li>
              <li><NavLink to='/time-off'>Time Off</NavLink></li>
              <li><NavLink to='/overtime'>Overtime</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>Run Payroll</summary>
            <ul>
              <li><NavLink to='/run-payroll'>Pay Run Wizard</NavLink></li>
              <li><NavLink to='/pay-drafts'>Draft Pay Runs</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>Payroll History / Register</summary>
            <ul>
              <li><NavLink to='/payroll-history'>Pay Runs</NavLink></li>
              <li><NavLink to='/payslips'>Payslips</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>Benefits &amp; Deductions</summary>
            <ul>
              <li><NavLink to='/benefits'>Benefits</NavLink></li>
              <li><NavLink to='/deductions'>Deductions</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>Taxes &amp; Compliance</summary>
            <ul>
              <li><NavLink to='/taxes'>Tax Settings</NavLink></li>
              <li><NavLink to='/tax-filings'>Tax Filings</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>Reports &amp; Analytics</summary>
            <ul>
              <li><NavLink to='/reports'>Payroll Reports</NavLink></li>
              <li><NavLink to='/analytics'>Analytics</NavLink></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>System Settings</summary>
            <ul>
              <li><NavLink to='/settings'>Company Profile</NavLink></li>
              <li><NavLink to='/users'>Users &amp; Roles</NavLink></li>
            </ul>
          </details>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;