// Indian States List
export const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", 
  "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Madhya Pradesh", 
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", 
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Lakshadweep", "Puducherry"
];

// Mock Disaster News Data by State
export const disasterNewsData = {
  "Maharashtra": [
    {
      id: 1,
      type: "flood",
      title: "Heavy Rainfall Alert in Mumbai and Pune Regions",
      description: "IMD issues red alert for heavy to very heavy rainfall in Mumbai, Pune, and surrounding areas. All educational institutions advised to remain closed as a precautionary measure.",
      severity: "high",
      date: "2025-01-20",
      location: "Mumbai, Pune",
      affectedPeople: "2,500,000",
      actionRequired: "Close all schools and colleges until further notice. Ensure student safety protocols are activated."
    },
    {
      id: 2,
      type: "landslide",
      title: "Landslide Warning in Western Ghats",
      description: "Geological Survey issues landslide warning for hilly areas of Maharashtra following continuous rainfall. Educational institutions in affected areas should prepare evacuation plans.",
      severity: "medium",
      date: "2025-01-19",
      location: "Western Ghats, Satara, Pune",
      affectedPeople: "150,000",
      actionRequired: "Review emergency evacuation procedures and maintain communication with local authorities."
    }
  ],
  "Kerala": [
    {
      id: 3,
      type: "cyclone",
      title: "Cyclone Watch: Coastal Areas on Alert",
      description: "Cyclonic circulation over Arabian Sea may intensify. Educational institutions in coastal districts advised to postpone examinations and shift to online classes.",
      severity: "high",
      date: "2025-01-20",
      location: "Coastal Kerala, Thiruvananthapuram, Kochi",
      affectedPeople: "800,000",
      actionRequired: "Switch to online learning mode. Cancel all outdoor activities and sports events."
    },
    {
      id: 4,
      type: "flood",
      title: "Monsoon Preparedness Advisory",
      description: "State government issues advisory for educational institutions to prepare for upcoming monsoon season with possible flooding in low-lying areas.",
      severity: "low",
      date: "2025-01-18",
      location: "Alappuzha, Kottayam",
      affectedPeople: "200,000",
      actionRequired: "Conduct safety drills and review emergency contact lists for all students and staff."
    }
  ],
  "Gujarat": [
    {
      id: 5,
      type: "earthquake",
      title: "Earthquake Preparedness Drive Launched",
      description: "State government launches comprehensive earthquake preparedness awareness campaign in educational institutions following minor tremors in the region.",
      severity: "low",
      date: "2025-01-18",
      location: "Kutch Region, Bhuj",
      affectedPeople: "50,000",
      actionRequired: "Conduct earthquake safety drills and structural assessments of school buildings."
    },
    {
      id: 6,
      type: "drought",
      title: "Water Scarcity Alert for Educational Institutions",
      description: "Acute water shortage in several districts. Schools and colleges advised to implement water conservation measures and reschedule activities.",
      severity: "medium",
      date: "2025-01-17",
      location: "Saurashtra Region",
      affectedPeople: "300,000",
      actionRequired: "Implement water conservation measures. Consider shorter school hours during peak summer."
    }
  ],
  "Tamil Nadu": [
    {
      id: 7,
      type: "cyclone",
      title: "Cyclone Formation Alert: Bay of Bengal",
      description: "Met department warns of possible cyclone formation. Educational institutions in coastal districts should prepare for potential disruptions to academic activities.",
      severity: "medium",
      date: "2025-01-19",
      location: "Chennai, Cuddalore, Nagapattinam",
      affectedPeople: "1,200,000",
      actionRequired: "Prepare for possible school closures. Ensure all students have access to online learning resources."
    }
  ],
  "West Bengal": [
    {
      id: 8,
      type: "flood",
      title: "River Water Level Rising: Flood Warning",
      description: "River Ganga and its tributaries showing rising trends. Educational institutions in flood-prone areas should review emergency protocols.",
      severity: "medium",
      date: "2025-01-20",
      location: "Murshidabad, Nadia, North 24 Parganas",
      affectedPeople: "500,000",
      actionRequired: "Review evacuation routes from school premises. Keep emergency supplies ready."
    }
  ],
  "Rajasthan": [
    {
      id: 9,
      type: "drought",
      title: "Severe Water Crisis in Desert Districts",
      description: "Acute water shortage reported in several districts. Educational institutions advised to adjust schedules and implement water conservation measures.",
      severity: "high",
      date: "2025-01-19",
      location: "Jaisalmer, Bikaner, Jodhpur",
      affectedPeople: "400,000",
      actionRequired: "Implement water rationing in hostels. Consider adjusting school timings to avoid peak heat hours."
    }
  ]
};

// Utility Functions
export const getDisastersByState = (stateName) => {
  return disasterNewsData[stateName] || [];
};

export const getDisastersBySeverity = (stateName, severity) => {
  const stateData = disasterNewsData[stateName] || [];
  return stateData.filter(disaster => disaster.severity === severity);
};

export const getAllActiveDisasters = () => {
  const allDisasters = [];
  Object.values(disasterNewsData).forEach(stateDisasters => {
    allDisasters.push(...stateDisasters);
  });
  return allDisasters.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const getDisasterStats = (stateName) => {
  const stateData = disasterNewsData[stateName] || [];
  return {
    total: stateData.length,
    high: stateData.filter(d => d.severity === "high").length,
    medium: stateData.filter(d => d.severity === "medium").length,
    low: stateData.filter(d => d.severity === "low").length,
    totalAffected: stateData.reduce((sum, d) => {
      return sum + parseInt(d.affectedPeople.replace(/,/g, '') || 0);
    }, 0)
  };
};
