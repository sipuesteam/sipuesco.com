/* SIPUES CO config — contact email lives ONLY here. Patch this one value if routing changes. */
window.SIPUES = {
 "email": "domain@sipuesco.com",
 "estimator": {
  "types": {
   "landing": {
    "label": "Landing page / one-page site",
    "base": [
     750,
     1500
    ],
    "included_pages": 1
   },
   "business": {
    "label": "Business website",
    "base": [
     1800,
     4500
    ],
    "included_pages": 8
   },
   "redesign": {
    "label": "Website redesign / rebuild",
    "base": [
     1200,
     3500
    ],
    "included_pages": 8
   },
   "ecommerce": {
    "label": "E-commerce store",
    "base": [
     3500,
     9000
    ],
    "included_pages": 12
   },
   "webapp": {
    "label": "Web app / custom software",
    "base": [
     5000,
     15000
    ],
    "included_pages": 6
   },
   "pwa": {
    "label": "Installable app (PWA) + site",
    "base": [
     2500,
     7000
    ],
    "included_pages": 8
   }
  },
  "per_extra_page": [
   75,
   150
  ],
  "features": {
   "booking": {
    "label": "Online booking / scheduling",
    "range": [
     400,
     900
    ]
   },
   "payments": {
    "label": "Payments / checkout (non-store)",
    "range": [
     500,
     1200
    ]
   },
   "ai_chat": {
    "label": "AI chat assistant (trained on your content)",
    "range": [
     600,
     1500
    ]
   },
   "multilingual": {
    "label": "Second language (e.g. Spanish)",
    "range": [
     400,
     1000
    ]
   },
   "blog_cms": {
    "label": "Blog / easy-edit content system",
    "range": [
     300,
     800
    ]
   },
   "crm": {
    "label": "CRM / email / tool integrations",
    "range": [
     500,
     1500
    ]
   },
   "membership": {
    "label": "Memberships / customer accounts",
    "range": [
     800,
     2000
    ]
   },
   "seo_setup": {
    "label": "Local SEO + AI-search setup",
    "range": [
     350,
     900
    ]
   }
  },
  "timeline": {
   "flexible": {
    "label": "Flexible (no rush)",
    "multiplier": 1.0
   },
   "standard": {
    "label": "Standard",
    "multiplier": 1.0
   },
   "rush": {
    "label": "Rush (priority schedule)",
    "multiplier": 1.25
   }
  },
  "care_monthly": [
   49,
   149
  ]
 }
};
