// Search and AI-answer-engine settings for this app, written by MonstarX's SEO/GEO settings.
//
// Change them in Preview → SEO/GEO or through the authorized builder SEO tools, not here: every save replaces this file. The managed helper
// src/lib/monstarx/seo.ts turns them into the <head> of every page, /robots.txt, /sitemap.xml and /llms.txt.

import type { SeoConfig } from '@/lib/monstarx/seo'

export const seo: SeoConfig = {
  "siteUrl": "",
  "siteName": "Balu's Classic Website",
  "defaultTitle": "Balu's Classic · Pure veg fast food in Dadar since 1990",
  "titleTemplate": "%s · Balu's Classic",
  "defaultDescription": "Pure veg sandwiches, grills, frankies, pizzas and juices from three shops in Dadar, Mumbai. Open every day, 11 am to 11.30 pm.",
  "keywords": [],
  "locale": "en",
  "themeColor": "",
  "image": "https://files.monstarx.app/u9oloanbc0/public/images/hero-dadar-street.webp",
  "imageAlt": "Sketch of a Dadar street with a sandwich stall and customers",
  "twitterSite": "",
  "twitterCard": "summary_large_image",
  "indexable": false,
  "robots": {
    "mode": "allow",
    "disallow": [],
    "aiCrawlers": "allow",
    "custom": ""
  },
  "sitemap": {
    "enabled": true,
    "exclude": [],
    "extra": []
  },
  "llms": {
    "enabled": true,
    "summary": "",
    "notes": ""
  },
  "organization": {
    "name": "Balu's Classic Website",
    "type": "Organization",
    "logo": null,
    "sameAs": [],
    "email": "",
    "phone": "",
    "address": ""
  },
  "verification": {
    "google": "",
    "bing": "",
    "yandex": "",
    "pinterest": ""
  },
  "faq": [],
  "pages": [
    {
      "path": "/"
    },
    {
      "path": "/download-menu"
    },
    {
      "path": "/find-us",
      "title": "Find us",
      "description": "Addresses, hours, phone numbers and directions for Balu's Classic on Gokhale Road, at Kamgar Stadium and in Dadar East."
    },
    {
      "path": "/llms.txt"
    },
    {
      "path": "/menu",
      "title": "Menu",
      "description": "Sandwiches, grills, frankies, pizzas, juices and hot drinks at Balu's Classic, with Jain options."
    },
    {
      "path": "/our-story",
      "title": "Our story",
      "description": "How Balu went from one pavement stall in 1990 to three shops in Dadar."
    },
    {
      "path": "/party-orders",
      "title": "Party orders",
      "description": "Pure veg party orders for 50 people or more in Dadar, with at least five days' notice."
    },
    {
      "path": "/robots.txt"
    },
    {
      "path": "/sitemap.xml"
    }
  ],
  "paths": [
    "/",
    "/download-menu",
    "/find-us",
    "/llms.txt",
    "/menu",
    "/our-story",
    "/party-orders",
    "/robots.txt",
    "/sitemap.xml"
  ]
}

export default seo
