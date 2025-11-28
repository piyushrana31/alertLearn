// List of all Indian states
export const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
]

// Mock disaster news data for different states
// In production, this would be fetched from NewsAPI or ReliefWeb API
export const disasterNewsData = {
  "Kerala": [
    {
      id: 1,
      title: "Heavy Rainfall Alert in Wayanad District",
      description: "IMD issues orange alert for heavy rainfall in northern Kerala districts. Authorities advise caution in hilly areas.",
      type: "flood",
      severity: "medium",
      date: "2025-01-20",
      location: "Wayanad, Kozhikode",
      affectedPeople: "50,000+",
      actionRequired: "Evacuation of low-lying areas recommended"
    },
    {
      id: 2,
      title: "Landslide Risk in Idukki Following Rains",
      description: "Continuous rainfall increases landslide risk in plantation areas. District administration on high alert.",
      type: "flood",
      severity: "high",
      date: "2025-01-19",
      location: "Idukki, Munnar",
      affectedPeople: "15,000+",
      actionRequired: "Immediate evacuation from vulnerable slopes"
    }
  ],
  "Maharashtra": [
    {
      id: 1,
      title: "Cyclone Warning for Coastal Maharashtra",
      description: "Depression in Arabian Sea likely to intensify into cyclonic storm. Fishermen advised not to venture into sea.",
      type: "cyclone",
      severity: "high",
      date: "2025-01-20",
      location: "Mumbai, Raigad, Ratnagiri",
      affectedPeople: "200,000+",
      actionRequired: "Coastal evacuation preparations underway"
    },
    {
      id: 2,
      title: "Drought Conditions in Marathwada Region",
      description: "Below average rainfall leads to water scarcity in multiple districts. Government announces relief measures.",
      type: "drought",
      severity: "medium",
      date: "2025-01-18",
      location: "Aurangabad, Latur, Osmanabad",
      affectedPeople: "500,000+",
      actionRequired: "Water conservation measures implemented"
    }
  ],
  "Gujarat": [
    {
      id: 1,
      title: "Earthquake Tremors Felt in Kutch Region",
      description: "Moderate intensity earthquake recorded in Kutch district. No major damage reported but residents advised to stay alert.",
      type: "earthquake",
      severity: "medium",
      date: "2025-01-21",
      location: "Kutch, Bhuj",
      affectedPeople: "25,000+",
      actionRequired: "Building safety inspections ongoing"
    }
  ],
  "West Bengal": [
    {
      id: 1,
      title: "Cyclone Approaching Bengal Coast",
      description: "Deep depression in Bay of Bengal likely to intensify into cyclonic storm. Coastal districts on high alert.",
      type: "cyclone",
      severity: "high",
      date: "2025-01-20",
      location: "North 24 Parganas, South 24 Parganas",
      affectedPeople: "300,000+",
      actionRequired: "Mass evacuation from coastal areas initiated"
    },
    {
      id: 2,
      title: "Flood Alert in North Bengal Districts",
      description: "Heavy rainfall in upstream areas causes river levels to rise. Flood alert issued for multiple districts.",
      type: "flood",
      severity: "medium",
      date: "2025-01-19",
      location: "Jalpaiguri, Cooch Behar",
      affectedPeople: "75,000+",
      actionRequired: "Relief camps set up in safe locations"
    }
  ],
  "Odisha": [
    {
      id: 1,
      title: "Heat Wave Warning Issued",
      description: "Temperature expected to soar above 45°C in several districts. Health advisory issued for vulnerable populations.",
      type: "drought",
      severity: "medium",
      date: "2025-01-20",
      location: "Balangir, Sambalpur, Jharsuguda",
      affectedPeople: "100,000+",
      actionRequired: "Cooling centers opened in affected areas"
    }
  ],
  "Assam": [
    {
      id: 1,
      title: "Brahmaputra River Flooding",
      description: "Brahmaputra crosses danger level at multiple points. Several villages inundated in riverine districts.",
      type: "flood",
      severity: "high",
      date: "2025-01-19",
      location: "Dhubri, Bongaigaon, Goalpara",
      affectedPeople: "150,000+",
      actionRequired: "Emergency relief operations in progress"
    }
  ],
  "Tamil Nadu": [
    {
      id: 1,
      title: "Cyclone Alert for Tamil Nadu Coast",
      description: "Low pressure area in Bay of Bengal may develop into cyclonic storm. Chennai and surrounding areas on alert.",
      type: "cyclone",
      severity: "medium",
      date: "2025-01-21",
      location: "Chennai, Kanchipuram, Tiruvallur",
      affectedPeople: "400,000+",
      actionRequired: "Fishermen advised to return to shore"
    }
  ],
  "Bihar": [
    {
      id: 1,
      title: "Flood Situation in North Bihar",
      description: "Rivers flowing above danger level due to heavy rainfall in Nepal and upstream areas.",
      type: "flood",
      severity: "high",
      date: "2025-01-18",
      location: "Darbhanga, Sitamarhi, Madhubani",
      affectedPeople: "200,000+",
      actionRequired: "Rescue operations ongoing in affected villages"
    }
  ],
  "Uttarakhand": [
    {
      id: 1,
      title: "Landslide Warning in Hill Districts",
      description: "Heavy rainfall triggers landslide warnings in mountainous regions. Pilgrimage routes temporarily closed.",
      type: "flood",
      severity: "medium",
      date: "2025-01-20",
      location: "Tehri, Chamoli, Uttarkashi",
      affectedPeople: "30,000+",
      actionRequired: "Temporary shelter arrangements made"
    }
  ],
  "Rajasthan": [
    {
      id: 1,
      title: "Severe Heat Wave Conditions",
      description: "Desert districts experience extreme temperatures. Water scarcity reported in several areas.",
      type: "drought",
      severity: "high",
      date: "2025-01-19",
      location: "Jaisalmer, Barmer, Bikaner",
      affectedPeople: "80,000+",
      actionRequired: "Emergency water supply arrangements"
    }
  ],
  "Himachal Pradesh": [
    {
      id: 1,
      title: "Heavy Snowfall Disrupts Normal Life",
      description: "Unprecedented snowfall in higher reaches. Road connectivity severely affected.",
      type: "flood",
      severity: "medium",
      date: "2025-01-21",
      location: "Manali, Shimla, Kinnaur",
      affectedPeople: "40,000+",
      actionRequired: "Snow clearing operations in progress"
    }
  ],
  "Karnataka": [
    {
      id: 1,
      title: "Drought Alert in North Karnataka",
      description: "Deficient rainfall affects agricultural activities. Government announces drought relief measures.",
      type: "drought",
      severity: "medium",
      date: "2025-01-18",
      location: "Belgaum, Bagalkot, Bijapur",
      affectedPeople: "300,000+",
      actionRequired: "Crop insurance claims expedited"
    }
  ],
  "Andhra Pradesh": [
    {
      id: 1,
      title: "Cyclone Watch for Andhra Coast",
      description: "Weather system in Bay of Bengal being monitored. Coastal districts advised to stay prepared.",
      type: "cyclone",
      severity: "low",
      date: "2025-01-20",
      location: "Visakhapatnam, East Godavari",
      affectedPeople: "150,000+",
      actionRequired: "Preventive measures being taken"
    }
  ]
}

// Disaster type configurations
export const disasterTypes = {
  flood: {
    color: "blue",
    icon: "Cloud",
    description: "Water-related disasters including floods, heavy rainfall, and waterlogging"
  },
  earthquake: {
    color: "red",
    icon: "AlertTriangle", 
    description: "Seismic activities and earthquake-related incidents"
  },
  cyclone: {
    color: "purple",
    icon: "Cloud",
    description: "Tropical storms, cyclones, and severe weather systems"
  },
  drought: {
    color: "yellow",
    icon: "AlertTriangle",
    description: "Water scarcity, heat waves, and drought conditions"
  }
}

// Severity level configurations
export const severityLevels = {
  high: {
    color: "red",
    bgColor: "bg-red-50",
    borderColor: "border-red-400",
    textColor: "text-red-700",
    description: "Immediate action required - High risk to life and property"
  },
  medium: {
    color: "yellow", 
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-400",
    textColor: "text-yellow-700",
    description: "Moderate risk - Precautionary measures recommended"
  },
  low: {
    color: "green",
    bgColor: "bg-green-50", 
    borderColor: "border-green-400",
    textColor: "text-green-700",
    description: "Low risk - Stay informed and prepared"
  }
}