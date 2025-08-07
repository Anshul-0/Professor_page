import React from 'react';


//CSE
import banner from "../assets/Screenshot 2025-08-07 103131.png";
import sunanda from "../assets/CSE/sunanda.png";
import manoj from "../assets/CSE/manoj.png";
import ajay from "../assets/CSE/ajay.png";
import baijnath from "../assets/CSE/baijnath.png";
import sonika from "../assets/CSE/sonika.png";
import sanjay from "../assets/CSE/c6.png";
import sudesh from "../assets/CSE/c7.png";
import rohit from "../assets/CSE/c8.png";

//ECE
import anil from "../assets/ECE/1.png";
import kumud from "../assets/ECE/2.png";
import amit from "../assets/ECE/3.png";
import sumeet from "../assets/ECE/4.png";
import vikram from "../assets/ECE/5.png";
import manish from "../assets/ECE/6.png";
import shashi from "../assets/ECE/7.png";
import swastik from "../assets/ECE/8.png";

//EE
import bhola from "../assets/EE/2.png";
import vipan from '../assets/EE/3.png';
import tiru from "../assets/EE/4.png";
import kamal from "../assets/EE/5.png";
import akash from "../assets/EE/6.png";
import jatin from "../assets/EE/7.png";
import narendra from "../assets/EE/8.png";

//ME
import yatheshth from "../assets/ME/1.png";
import muthu from "../assets/ME/2.png";
import raghvendra from "../assets/ME/3.png";
import balbir from "../assets/ME/4.png";
import ankush from "../assets/ME/5.png";
import mohan from "../assets/ME/6.png";
import sanjaysharma from "../assets/ME/7.png";
import varun from "../assets/ME/8.png";

//CE
import vk from "../assets/CE/1.png";
import bharat from "../assets/CE/2.png";
import vaibhav from "../assets/CE/3.png";
import rahul from "../assets/CE/4.png";
import shankar from "../assets/CE/5.png";
import islam from "../assets/CE/6.png";
import yati from "../assets/CE/7.png";


const ProfHomePage = () => {
  const facultyData = {
    SoCSE: [
      {
        name: "Dr. Sunanda",
        title: "Associate Professor & Head of School",
        image: sunanda,
      },
      {
        name: "Prof. (Dr.) Manoj Kumar Gupta",
        title: "Professor",
        image: manoj,
      },
      {
        name: "Prof. Ajay Kaul",
        title: "Professor",
        image: ajay,
      },
      {
        name: "Dr. Baij Nath Kaushik",
        title: "Associate Professor",
        image: baijnath,
      },
      {
        name: "Dr. Sonika Gupta",
        title: "Assistant Professor",
        image: sonika,
      },
      {
        name: "Mr. Sanjay Kumar Sharma",
        title: "Assistant Professor-III",
        image: sanjay,
      },
      {
        name: "Mr. Sudesh Kumar",
        title: "Assistant Professor",
        image: sudesh,
      },
      {
        name: "Dr. Rohit Tanwar",
        title: "Associate Professor",
        image: rohit,
      },
      // Add more real entries...
    ],
    SoECE: [
      {
        name: "Dr. Anil Kumar Bharadwaj",
        title: "Associate Professor Head of School of Electronics and Communication Engineering",
        image: anil,
      },
      {
        name: "Dr. Kumud Ranjan Jha",
        title: "Professor",
        image: kumud,
      },
      {
        name: "Dr. Amit kumar Pandit",
        title: "Professor",
        image: amit,
      },
      {
        name: "Dr. Summet Gupta",
        title: "Professor",
        image: sumeet,
      },
      {
        name: "Dr. Vikram Singh",
        title: "Associate Professor",
        image: vikram,
      },
      {
        name: "Dr. Manish Sabraj",
        title: "Associate Professor",
        image: manish,
      },
      {
        name: "Dr. Shashi Bhushan Kotwal",
        title: "Associate Professor",
        image: shashi,
      },
      {
        name: "Dr. Swastik Gupta",
        title: "Assistant Professor",
        image: swastik,
      },
      // Add more...
    ],
    SoEE: [
      {
        name: "Dr. Kumud Ranjan Jha",
        title: "Professor Dean of faculty of Engineering  Head of School of Electrical Engineering",
        image: kumud,
      },
      {
        name: "Dr. Bhola Jha",
        title: "Professor",
        image: bhola,
      },
      {
        name: "Dr. Vipan Kakkar",
        title: "Associate Professor",
        image: vipan,
      },
      {
        name: "Dr. Tirumalasetty Chiranjeevi",
        title: "Associate Professor",
        image: tiru,
      },
      {
        name: "Dr. Kamaldeep",
        title: "Assistant Professor",
        image: kamal,
      },
      {
        name: "Mr. Akash Deep",
        title: "Assistant Professor",
        image: akash,
      },
      {
        name: "Mr. JatinKumar Soni",
        title: "Assistant Professor",
        image: jatin,
      },
      {
        name: "Dr. Ankireddy Narendra",
        title: "Assistant Professor",
        image: narendra,
      },
      // Add more...
    ],
    SoME: [
      {
        name: "Dr. Yatheshth Anand",
        title: "Associate Professor  Head of School of Mechanical Engineering",
        image: yatheshth,
      },
      {
        name: "Dr. Eswarmoorthy Muthusamy ",
        title: "Professor",
        image: muthu,
      },
      {
        name: "Prof. Raghvendra Kumar Mishra",
        title: "Professor",
        image: raghvendra,
      },
      {
        name: "Prof. Balbir Singh",
        title: "Professor",
        image: balbir,
      },
      {
        name: "Dr. Ankush Anand",
        title: "Professor",
        email: "amit.verma@smvdu.ac.in",
        image: ankush,
      },
      {
        name: "Dr. Sanjay Mohan",
        title: "Associate Professor",
        image: mohan,
      },
      {
        name: "Dr. Sanjay Sharma",
        title: "Associate Professor",
        image: sanjaysharma,
      },
      {
        name: "Dr. Varun Dutta",
        title: "Associate Professor",
        image: varun,
      },
      // Add more...
    ],
    SoCE: [
      {
        name: "Dr. V.K. Dogra",
        title: "Associate Professor and Head of School of Civil Engineering",
        image: vk,
      },
      {
        name: "Dr. Bharat Bhushan Jindal",
        title: "Associate Professor",
        image: bharat,
      },
      {
        name: "Dr. Vaibhav Rajiv Sapkal",
        title: "Assistant Professor",
        image: vaibhav,
      },
      {
        name: "Dr. Rahul Sharma",
        title: "Assistant Professor",
        image: rahul,
      },
      {
        name: "Dr. Sankar Singh Kushwaha",
        title: "Assistant Professor",
        image: shankar,
      },
      {
        name: "Dr. Naqeeb Ul Islam",
        title: "Assistant Professor",
        image: islam,
      },
      {
        name: "Dr. Yati Agarwal",
        title: "Assistant Professor",
        image: yati,
      },
      // Add more...
    ],
  };

  return (
    <div>
      {/* Banner */}
      <img
        src={banner}
        alt="SMVDU Banner"
        style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '30px' }}
      />

      {/* Dashboard */}
      <div style={{
        backgroundColor: '#009229',
        padding: '20px',
        textAlign: 'center',
        fontSize: '22px',
        fontWeight: 'bold',
        borderBottom: '4px solid green'
      }}>
        SMVDU Faculty Dashboard
      </div>

      {/* Department Faculty Lists */}
      {Object.entries(facultyData).map(([dept, facultyList]) => (
        <div key={dept} style={{ marginBottom: '50px', padding: '20px' }}>
          <h2 style={{ borderBottom: '2px solid #000', paddingBottom: '10px', marginBottom: '30px' }}>{dept} Faculty</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '30px',
            justifyItems: 'center'
          }}>
            {facultyList.map((prof, idx) => (
              <div
                key={idx}
                style={{
                  width: '200px',
                  textAlign: 'center',
                  padding: '20px',
                  border: '4px solid #009229',
                  borderRadius: '10px',
                  boxShadow: '0 0 5px rgba(27, 245, 16, 0.1)',
                  backgroundColor: '#EE7500'
                }}
              >
                <img
                  src={prof.image}
                  alt={prof.name}
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    border: '2px solid green',
                    objectFit: 'cover',
                    marginBottom: '10px'
                  }}
                />
                <h3 style={{ fontWeight: 'bold', fontSize: '18px' }}>{prof.name}</h3>
                <p style={{ fontSize: '14px', color: '#333' }}>{prof.title}</p>
                {/* <p style={{ fontSize: '13px', color: '#666' }}>{prof.email}</p> */}
                <a href="#" style={{ color: 'green', marginTop: '10px', display: 'inline-block' }}>
                  Read More...
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfHomePage;