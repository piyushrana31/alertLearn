
// API Configuration for Disaster News
// src/config/newsApi.js

export const NEWS_CONFIG = {
  // Primary API: NewsAPI.org (Free tier: 100 requests/day)
  newsApi: {
    baseUrl: 'https://newsapi.org/v2',
    apiKey: process.env.REACT_APP_NEWS_API_KEY, // Add to .env file
    enabled: true
  },

  // Alternative API: NewsData.io (Free tier: 200 requests/day)
  newsDataIo: {
    baseUrl: 'https://newsdata.io/api/1/news',
    apiKey: process.env.REACT_APP_NEWSDATA_API_KEY, // Add to .env file
    enabled: true
  },

  // RSS Feeds (Free but requires parsing)
  rssFeeds: {
    ndma: 'https://sachet.ndma.gov.in/CapFeed',
    imd: 'https://mausam.imd.gov.in/Feeds/RSS/english/rssmain.xml',
    pib: 'https://www.pib.gov.in/RSS/RSSEnglish.aspx',
    rss2json: 'https://api.rss2json.com/v1/api.json'
  }
}

// Disaster-related search keywords
export const DISASTER_KEYWORDS = [
  'disaster management India',
  'natural disaster India', 
  'earthquake India',
  'flood India',
  'cyclone India',
  'tsunami India',
  'emergency preparedness India',
  'NDMA India',
  'disaster relief India',
  'weather warning India',
  'monsoon India',
  'drought India',
  'wildfire India'
]

// News categories mapping
export const NEWS_CATEGORIES = {
  earthquake: ['earthquake', 'seismic', 'tremor', 'quake'],
  flood: ['flood', 'heavy rain', 'waterlogging', 'inundation'],
  cyclone: ['cyclone', 'storm', 'hurricane', 'wind'],
  fire: ['fire', 'wildfire', 'forest fire', 'blaze'],
  drought: ['drought', 'water shortage', 'dry spell'],
  tsunami: ['tsunami', 'tidal wave', 'sea surge'],
  preparedness: ['preparedness', 'training', 'drill', 'awareness'],
  relief: ['relief', 'rescue', 'aid', 'rehabilitation']
}
