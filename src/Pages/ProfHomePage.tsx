import { useEffect, useState } from "react";
import { Dashboard } from "../Components/Dashboard";

// Define Faculty type
interface Faculty {
  name: string;
  title: string;
  image: string;
  email?: string;
}

// Type for facultyData object
type FacultyData = {
  [dept: string]: Faculty[];
};

export const ProfHomePage = () => {
  const [facultyData, setFacultyData] = useState<FacultyData>({});

  // Fetch JSON data
  useEffect(() => {
    fetch("/facultyData.json")
      .then((res) => res.json())
      .then((data: FacultyData) => setFacultyData(data))
      .catch((err) => console.error("Error loading faculty data:", err));
  }, []);

  return (
    <>
      <div>
        <Dashboard />
      </div>

      {/* Department Faculty Lists */}
      {Object.entries(facultyData).map(([dept, facultyList]) => (
        <div key={dept} style={{ marginBottom: "50px", padding: "20px" }}>
          <h2
            style={{
              borderBottom: "2px solid #000",
              paddingBottom: "10px",
              marginBottom: "30px",
              fontSize: "35px",
              color: "#009229",
            }}
          >
            {dept} Faculty
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "30px",
              justifyItems: "center",
            }}
          >
            {facultyList.map((prof, idx) => (
              <div
                key={idx}
                style={{
                  width: "250px",
                  height: "300px",
                  textAlign: "center",
                  padding: "20px",
                  border: "4px solid #009229",
                  borderRadius: "10px",
                  boxShadow: "0 0 5px rgba(27, 245, 16, 0.1)",
                  backgroundColor: "#EE7500",
                }}
              >
                <img
                  src={prof.image}
                  alt={prof.name}
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    border: "2px solid green",
                    objectFit: "cover",
                    marginBottom: "10px",
                  }}
                />
                <h3 style={{ fontWeight: "bold", fontSize: "18px" }}>
                  {prof.name}
                </h3>
                <p style={{ fontSize: "14px", color: "#333" }}>{prof.title}</p>
                {prof.email && (
                  <p style={{ fontSize: "13px", color: "#666" }}>{prof.email}</p>
                )}
                <a
                  href="#"
                  style={{
                    color: "green",
                    marginTop: "10px",
                    display: "inline-block",
                  }}
                >
                  Read More...
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

