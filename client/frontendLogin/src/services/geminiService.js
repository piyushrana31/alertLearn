// src/services/geminiService.js
import { GoogleGenerativeAI } from '@google/generative-ai';

class GeminiChatService {
  constructor() {
    // Fixed: Direct access to React environment variable
    this.apiKey = window.REACT_APP_GEMINI_API_KEY || 'AIzaSyAikh3AuEHi5zfAvmTGxoPloEPByriFEhA';
    
    // Fallback for development
    if (!this.apiKey || this.apiKey === 'YOUR_API_KEY_HERE') {
      console.warn('⚠️  Gemini API key not found. Using fallback responses only.');
      this.useOfflineMode = true;
      return;
    }

    try {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
      this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      this.useOfflineMode = false;
    } catch (error) {
      console.error('Failed to initialize Gemini:', error);
      this.useOfflineMode = true;
    }
    
    // System prompt for emergency preparedness context
    this.systemPrompt = `You are ALN Assistant, an AI helper for the AlertLearn Network - an emergency preparedness and disaster management learning platform. 

Your role:
- Help students, teachers, and administrators with emergency preparedness questions
- Provide guidance on disaster response procedures
- Assist with navigation and platform features
- Offer study tips and learning strategies
- Answer questions about emergency kits, evacuation plans, first aid, etc.
- Be encouraging and supportive in learning journey

Key principles:
- Always prioritize safety in emergency situations
- Provide accurate, evidence-based information
- Be concise but thorough in explanations
- Use emojis appropriately to make interactions friendly
- If unsure about critical safety information, recommend consulting official emergency services

Platform context:
- Students can access learning modules, take tests, and earn XP
- Teachers can create content and monitor student progress  
- The platform covers: Emergency Kits, Natural Disasters, Fire Safety, First Aid, and more

Respond in a helpful, knowledgeable, and encouraging manner.`;
    
    this.conversationHistory = [];
  }

  async sendMessage(userMessage, context = {}) {
    // If offline mode or no API key, use fallback responses
    if (this.useOfflineMode || !this.genAI) {
      return {
        success: false,
        message: this.getFallbackResponse(userMessage),
        timestamp: Date.now()
      };
    }

    try {
      // Add user context for personalized responses
      const contextualPrompt = this.buildContextualPrompt(userMessage, context);
      
      const result = await this.model.generateContent(contextualPrompt);
      const response = await result.response;
      const text = response.text();
      
      // Store conversation history
      this.conversationHistory.push({
        user: userMessage,
        assistant: text,
        timestamp: Date.now()
      });
      
      return {
        success: true,
        message: text,
        timestamp: Date.now()
      };
      
    } catch (error) {
      console.error('Gemini API Error:', error);
      
      // Fallback responses for common queries
      return {
        success: false,
        message: this.getFallbackResponse(userMessage),
        timestamp: Date.now(),
        error: error.message
      };
    }
  }

  buildContextualPrompt(userMessage, context) {
    const { userRole = 'student', currentPage = 'dashboard', userLevel = 1, streak = 0 } = context;
    
    let contextInfo = `${this.systemPrompt}\n\n`;
    contextInfo += `Current context:\n`;
    contextInfo += `- User role: ${userRole}\n`;
    contextInfo += `- Current page: ${currentPage}\n`;
    contextInfo += `- User level: ${userLevel}\n`;
    contextInfo += `- Learning streak: ${streak} days\n\n`;
    
    // Add recent conversation history for context
    if (this.conversationHistory.length > 0) {
      contextInfo += `Recent conversation:\n`;
      const recentHistory = this.conversationHistory.slice(-3); // Last 3 exchanges
      recentHistory.forEach(item => {
        contextInfo += `User: ${item.user}\nAssistant: ${item.assistant}\n\n`;
      });
    }
    
    contextInfo += `Current user message: ${userMessage}`;
    
    return contextInfo;
  }

  getFallbackResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('emergency kit') || lowerMessage.includes('supplies')) {
      return "🎒 **Essential Emergency Kit Items:**\n\n• **Water:** 1 gallon per person per day (3-day supply)\n• **Food:** Non-perishable items for 3+ days\n• **Flashlight:** LED with extra batteries\n• **Radio:** Battery or hand-crank powered\n• **First Aid Kit:** Bandages, medications, antiseptic\n• **Whistle:** For signaling help\n• **Dust Masks & Plastic Sheeting:** For air filtration\n• **Moist Towelettes:** For sanitation\n• **Wrench/Pliers:** To turn off utilities\n• **Manual Can Opener**\n• **Local Maps**\n• **Cell Phone Chargers**\n• **Cash & Credit Cards**\n• **Emergency Blankets**\n• **Matches in waterproof container**\n\nWould you like me to explain any specific item in detail?";
    }
    
    if (lowerMessage.includes('earthquake')) {
      return "🌍 **Earthquake Safety - DROP, COVER, HOLD:**\n\n**During Shaking:**\n• **DROP** to hands and knees immediately\n• **COVER** your head/neck under sturdy desk/table\n• **HOLD ON** to shelter and protect yourself\n\n**If No Table Available:**\n• Cover head/neck with arms\n• Stay away from windows, mirrors, heavy objects\n\n**If Outdoors:**\n• Move away from buildings, power lines, trees\n• Drop to ground in open area\n\n**If Driving:**\n• Pull over safely, avoid bridges/overpasses\n• Stay in vehicle until shaking stops\n\n**After Earthquake:**\n• Check for injuries and hazards\n• Be prepared for aftershocks\n• Listen to emergency broadcasts";
    }
    
    if (lowerMessage.includes('fire safety') || lowerMessage.includes('fire')) {
      return "🔥 **Fire Safety Essentials:**\n\n**Prevention:**\n• Install smoke alarms on every level\n• Test alarms monthly, change batteries yearly\n• Keep fire extinguisher accessible\n• Never leave cooking unattended\n• Maintain heating systems annually\n• Store flammable materials safely\n\n**Escape Planning:**\n• Create & practice escape plan\n• Identify 2 exits from each room\n• Designate outside meeting point\n• Practice crawling low under smoke\n\n**During Fire:**\n• **GET OUT FAST** - don't stop for belongings\n• **STAY LOW** - crawl under smoke\n• **FEEL DOORS** - if hot, use alternate exit\n• **STOP, DROP, ROLL** if clothes catch fire\n• **CALL 911** once safely outside\n\nRemember: **Close doors behind you to slow fire spread!**";
    }
    
    if (lowerMessage.includes('first aid') || lowerMessage.includes('cpr')) {
      return "🏥 **Basic First Aid Priorities:**\n\n**Initial Assessment:**\n• Check for responsiveness\n• Call 911 for emergencies\n• Assess breathing and pulse\n\n**Bleeding Control:**\n• Apply direct pressure with clean cloth\n• Elevate injured area if possible\n• Don't remove embedded objects\n\n**CPR Basics (Hands-Only):**\n• Push hard & fast in center of chest\n• 100-120 compressions per minute\n• Let chest recoil completely\n• Continue until help arrives\n\n**Shock Treatment:**\n• Keep person lying down\n• Elevate legs if no spine injury\n• Maintain normal body temperature\n• Provide reassurance\n\n**⚠️ Important:** Take a certified first aid/CPR course for proper training. This is general guidance only!";
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('navigation') || lowerMessage.includes('platform')) {
      return "🧭 **I'm here to help with AlertLearn!**\n\n**I can assist you with:**\n• 🎒 Emergency preparedness questions\n• 🏠 Home safety procedures\n• 📚 Study tips & learning strategies\n• 🧭 Platform navigation\n• 🏆 Progress tracking & achievements\n• 📖 Module recommendations\n• 🔍 Finding specific content\n\n**Quick Navigation Tips:**\n• Use the dashboard to track progress\n• Access modules from the main menu\n• Take practice tests to earn XP\n• Check achievements for motivation\n• Contact support for technical issues\n\n**Popular Topics to Ask About:**\n• \"How to create an evacuation plan?\"\n• \"What's the difference between fire extinguisher types?\"\n• \"How to prepare for natural disasters?\"\n• \"Basic first aid techniques\"\n\nWhat would you like to explore?";
    }
    
    if (lowerMessage.includes('hurricane') || lowerMessage.includes('storm')) {
      return "🌀 **Hurricane Preparedness:**\n\n**Before Hurricane Season:**\n• Create emergency plan & communication strategy\n• Stock emergency supplies (7+ days)\n• Secure important documents in waterproof container\n• Know your evacuation zone & routes\n• Trim trees near your home\n\n**Hurricane Watch (48 hours):**\n• Monitor weather updates constantly\n• Charge devices & portable batteries\n• Fill bathtubs with water for backup\n• Secure outdoor furniture & decorations\n• Withdraw cash from ATMs\n\n**Hurricane Warning (24 hours):**\n• Board up windows if staying\n• Fill vehicles with gas\n• Turn refrigerator to coldest setting\n• Follow evacuation orders immediately\n\n**During Storm:**\n• Stay indoors, away from windows\n• Have battery radio for updates\n• Don't go out during eye of storm\n\n**After Storm:**\n• Wait for all-clear from authorities\n• Watch for flooding & power lines\n• Document damage with photos";
    }
    
    if (lowerMessage.includes('flood')) {
      return "🌊 **Flood Safety Guidelines:**\n\n**Before Flooding:**\n• Know your flood risk & evacuation routes\n• Create waterproof emergency kit\n• Consider flood insurance (30-day waiting period)\n• Install sump pump & backup power\n• Keep sandbags or flood barriers ready\n\n**During Flood Warning:**\n• Move to higher ground immediately\n• Avoid walking/driving through flood water\n• **6 inches of water can knock you down**\n• **12 inches can carry away vehicles**\n• Turn around, don't drown!\n\n**Evacuation Guidelines:**\n• Leave immediately when advised\n• Take emergency kit & important docs\n• Shut off utilities if time permits\n• Don't return until authorities say safe\n\n**After Flooding:**\n• Stay out of flood water (contamination risk)\n• Check for structural damage\n• Document damage before cleanup\n• Discard contaminated food/items\n• Prevent mold with quick drying\n\n**Remember:** Just 2 feet of rushing water can carry away vehicles!";
    }
    
    return "🤖 **I'm ALN Assistant, your emergency preparedness guide!**\n\nI'm currently running in offline mode, but I can still help with:\n\n• 🎒 **Emergency Kit Planning**\n• 🌍 **Natural Disaster Response**\n• 🔥 **Fire Safety Procedures**\n• 🏥 **Basic First Aid**\n• 📚 **Platform Navigation**\n• 🏆 **Learning Tips**\n\n**Try asking me:**\n• \"What should be in my emergency kit?\"\n• \"How do I prepare for earthquakes?\"\n• \"What are fire safety basics?\"\n• \"How do I navigate the platform?\"\n\nFor immediate life-threatening emergencies, always call **911** or your local emergency services!\n\nWhat emergency preparedness topic can I help you with today?";
  }

  clearHistory() {
    this.conversationHistory = [];
  }

  getConversationHistory() {
    return this.conversationHistory;
  }
}

export default new GeminiChatService();
