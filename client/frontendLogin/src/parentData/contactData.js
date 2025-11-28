// Contact page configuration data for a disaster management website
export const contactData = {
 // Page header configuration
header: {
title: "Disaster Preparedness & Safety Contacts",
subtitle: "Your go-to directory for safety and support during emergencies",
icon: "AlertTriangle", // Icon name from lucide-react
},

 // General support contacts
generalContacts: [
{
id: 1,
department: "National Disaster Management Authority (NDMA)",
name: "NDMA Control Room",
phone: "011-26701728 / 011-26701730",
email: "ndma@nic.in", // Note: This is a general contact.
hours: "24/7 National Helpline",
description: "Central government authority for disaster management and policy.",
},
{
id: 2,
department: "National Disaster Response Force (NDRF)",
name: "NDRF Headquarters",
phone: "011-24363260",
email: "hq[dot]ndrf[at]nic[dot]in", // Formatted to prevent spam
hours: "24/7 Available",
description: "National rescue and relief operations force.",
},
{
id: 3,
department: "Ministry of Home Affairs",
name: "Disaster Management Division",
phone: "011-23438252 / 011-23438253",
email: "controlroommha@nic.in",
hours: "24/7 Available",
description: "Central government's nodal division for disaster management.",
},
  ],
// Emergency contacts with priority levels
emergencyContacts: [
 {
id: 1,
type: "National Emergency Number",
name: "Pan-India Emergency",
phone: "112",
available: "24/7 Emergency Line",
priority: "high", // high, medium, low
description: "All-in-one emergency number for Police, Fire, and Ambulance.",
},
{
id: 2,
type: "NDMA Helpline",
name: "National Disaster Management",
phone: "1078",
available: "24/7 Disaster Helpline",
priority: "high",
description: "Direct helpline for reporting and seeking assistance during a disaster.",
},
 {
id: 3,
type: "General Relief Commissioner",
name: "Natural Calamities Helpline",
phone: "1070",
available: "24/7 Helpline",
priority: "medium",
description: "Relief Commissioner's helpline for natural calamities.",
 },
  {
id: 4,
type: "Medical Emergency",
name: "Ambulance / Medical Helpline",
phone: "108",
available: "24/7 Medical Line",
priority: "high",
description: "Medical emergencies and health-related concerns.",
},
 ],

 // Additional resources section
additionalResources: {
title: "Additional Resources",
icon: "MessageCircle",
resources: [
{
id: 1,
title: "Student Welfare Office",
icon: "Users",
content: ["Your university-specific welfare team.", "Contact for counseling and support."],
},
{
id: 2,
title: "Campus Security",
icon: "Shield",
content: ["For immediate on-campus safety concerns.", "Phone: (Your Campus Security Number)"],
},
{
id: 3,
title: "Mental Health Support",
icon: "Heart",
content: ["Crisis and emotional support.", "Phone: (Your University Counselor's Number)"],
},
],
},

 // Section titles and descriptions
sections: {
 generalSupport: {
title: "General Government Contacts",
description: "Central government bodies for disaster management and relief.",
icon: "Briefcase",
},
emergencyContacts: {
 title: "Urgent & Emergency Contacts",
 description: "For immediate assistance during a disaster or crisis.",
 icon: "AlertTriangle",
},
 },

 // Button text configuration
buttons: {
call: "Call",
email: "Email",
emergencyCall: "Emergency Call",
},

// Priority color configuration
priorityColors: {
high: "border-red-300 bg-red-50",
medium: "border-yellow-300 bg-yellow-50",
low: "border-blue-300 bg-blue-50",
 },

 // Priority icon colors
priorityIconColors: {
high: "text-red-600",
medium: "text-yellow-600",
low: "text-blue-600",
},
};

// Template for adding new contacts (unchanged, but provided for completeness)
export const contactTemplate = {
general: {
id: 0,
department: "Department Name",
name: "Contact Name",
phone: "+1 (555) XXX-XXXX",
email: "contact@altlearn-network.edu",
hours: "Mon-Fri: X:XX AM - X:XX PM",
description: "Brief description of services provided",
},
emergency: {
id: 0,
type: "Emergency Type",
name: "Emergency Contact Name",
phone: "+1 (555) XXX-XXXX",
available: "24/7 or specific hours",
priority: "high",
description: "Description of emergency services",
},
resource: {
id: 0,
title: "Resource Title",
icon: "IconName",
content: ["Line 1 of content", "Line 2 of content"],
},
};