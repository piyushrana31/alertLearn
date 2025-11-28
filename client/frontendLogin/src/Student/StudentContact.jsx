"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Phone, Mail, MapPin, Clock, AlertTriangle, Users, Building, Headphones, MessageCircle } from "lucide-react"
import { contactData } from "../studentData/contactData"

function Contact() {
  const {
    header,
    generalContacts,
    emergencyContacts,
    additionalResources,
    sections,
    buttons,
    priorityColors,
    priorityIconColors,
  } = contactData

  const getPriorityColor = (priority) => {
    return priorityColors[priority] || priorityColors.low
  }

  const getPriorityIcon = (priority) => {
    const colorClass = priorityIconColors[priority] || priorityIconColors.low
    switch (priority) {
      case "high":
        return <AlertTriangle className={`w-5 h-5 ${colorClass}`} />
      case "medium":
        return <AlertTriangle className={`w-5 h-5 ${colorClass}`} />
      default:
        return <Phone className={`w-5 h-5 ${colorClass}`} />
    }
  }

  const getIconComponent = (iconName, className = "w-8 h-8 text-purple-600 mx-auto mb-2") => {
    const icons = {
      MapPin: <MapPin className={className} />,
      MessageCircle: <MessageCircle className={className} />,
      Building: <Building className={className} />,
      Headphones: <Headphones className={className} />,
      Users: <Users className={className} />,
      AlertTriangle: <AlertTriangle className={className} />,
    }
    return icons[iconName] || <MessageCircle className={className} />
  }

  return (
    <div className="space-y-6 animate-slide-in-up">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-purple-200/50 shadow-lg">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
            {getIconComponent(header.icon, "w-6 h-6 text-white")}
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              {header.title}
            </h1>
            <p className="text-gray-600 mt-1">{header.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Blueprint-style Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* General Contacts */}
        <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
          <CardHeader className="border-b border-purple-100">
            <div className="flex items-center space-x-3">
              {getIconComponent(sections.generalSupport.icon, "w-6 h-6 text-purple-600")}
              <div>
                <CardTitle className="text-xl font-bold text-gray-800">{sections.generalSupport.title}</CardTitle>
                <CardDescription>{sections.generalSupport.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-0">
              {generalContacts.map((contact, index) => (
                <div
                  key={contact.id}
                  className={`p-4 border-l-4 border-purple-300 hover:bg-purple-50/50 transition-all duration-200 ${
                    index !== generalContacts.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">{contact.name}</h3>
                      <p className="text-purple-600 font-medium text-sm">{contact.department}</p>
                    </div>
                    <Building className="w-5 h-5 text-gray-400" />
                  </div>

                  <p className="text-gray-600 text-sm mb-3">{contact.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-sm">
                      <Phone className="w-4 h-4 text-purple-600" />
                      <span className="font-mono font-medium">{contact.phone}</span>
                      <Button size="sm" variant="outline" className="ml-auto hover:bg-purple-50 bg-transparent">
                        <Phone className="w-3 h-3 mr-1" />
                        {buttons.call}
                      </Button>
                    </div>

                    <div className="flex items-center space-x-3 text-sm">
                      <Mail className="w-4 h-4 text-purple-600" />
                      <span className="font-mono">{contact.email}</span>
                      <Button size="sm" variant="outline" className="ml-auto hover:bg-purple-50 bg-transparent">
                        <Mail className="w-3 h-3 mr-1" />
                        {buttons.email}
                      </Button>
                    </div>

                    <div className="flex items-center space-x-3 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{contact.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card className="bg-white/80 backdrop-blur-sm border-red-200/50 shadow-lg">
          <CardHeader className="border-b border-red-100 bg-red-50/30">
            <div className="flex items-center space-x-3">
              {getIconComponent(sections.emergencyContacts.icon, "w-6 h-6 text-red-600")}
              <div>
                <CardTitle className="text-xl font-bold text-gray-800">{sections.emergencyContacts.title}</CardTitle>
                <CardDescription className="text-red-600">{sections.emergencyContacts.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-0">
              {emergencyContacts.map((contact, index) => (
                <div
                  key={contact.id}
                  className={`p-4 border-l-4 hover:shadow-md transition-all duration-200 ${getPriorityColor(contact.priority)} ${
                    index !== emergencyContacts.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">{contact.name}</h3>
                      <p className="text-gray-700 font-medium text-sm">{contact.type}</p>
                    </div>
                    {getPriorityIcon(contact.priority)}
                  </div>

                  <p className="text-gray-600 text-sm mb-3">{contact.description}</p>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-sm">
                      <Phone className="w-4 h-4 text-red-600" />
                      <span className="font-mono font-bold text-lg">{contact.phone}</span>
                      <Button size="sm" className="ml-auto bg-red-600 hover:bg-red-700 text-white">
                        <Phone className="w-3 h-3 mr-1" />
                        {buttons.emergencyCall}
                      </Button>
                    </div>

                    <div className="flex items-center space-x-3 text-sm">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="font-medium text-gray-700">{contact.available}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Resources */}
      <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {getIconComponent(additionalResources.icon, "w-5 h-5 text-purple-600")}
            <span>{additionalResources.title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {additionalResources.resources.map((resource) => (
              <div
                key={resource.id}
                className="text-center p-4 rounded-lg border border-purple-200 hover:bg-purple-50 transition-colors"
              >
                {getIconComponent(resource.icon)}
                <h4 className="font-semibold text-gray-800">{resource.title}</h4>
                <p className="text-sm text-gray-600 mt-1">
                  {resource.content.map((line, index) => (
                    <span key={index}>
                      {line}
                      {index < resource.content.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Contact
