import banner from "../assets/Screenshot 2025-08-07 103131.png";
import './Dashboard.css'
import { NavigationBar } from "./NavigationBar";


export const Dashboard = () => {
    return (
    <>
      {/* Banner */}
      <img
        src={banner}
        alt="SMVDU Banner"
        style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '30px' }}
      />
      <NavigationBar />
      {/* Dashboard */}
      <div className="dashboard-header">
        SMVDU Faculty Dashboard
      </div>
    </>

      
    )
}