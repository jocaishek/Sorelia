/**
 * How each store's purchases reach the card networks: the ways people pay
 * there (in store, pickup, the gas pumps...), each with its merchant code
 * and how often it happens. Generated from the store-code research
 * (issuer pages, Doctor of Credit, FlyerTalk and MCC lookups, Dec 2026).
 * "conf" is how sure the research is; "alt" lists other codes the store has
 * been seen using. Do not edit by hand.
 *
 * Imports nothing, so the simulator can load it in Node.
 */
export interface Way {
  p: number;
  label: string;
  charge: {
    mcc: number;
    online?: boolean;
    brand?: string;
    superstore?: boolean;
    mealKit?: boolean;
    thirdParty?: boolean;
    noRewards?: boolean;
  };
}

export interface StoreCodes {
  conf: "high" | "medium" | "low";
  alt: number[];
  ways: Way[];
}

export const CODES: Record<string, StoreCodes> = {
 "Whole Foods Market": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5999,
     "online": true,
     "superstore": true
    },
    "label": "Ordered on Amazon"
   }
  ]
 },
 "Trader Joe's": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Kroger": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Safeway": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Publix": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "H-E-B": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Wegmans": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Aldi": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Lidl": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Instacart": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Grocery delivery"
   }
  ]
 },
 "H Mart": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "99 Ranch Market": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Mitsuwa Marketplace": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Weee!": {
  "conf": "low",
  "alt": [
   5499,
   5964
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Sprouts Farmers Market": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Erewhon": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Gelson's": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Ralphs": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Vons": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Albertsons": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Food Lion": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Giant Food": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Stop & Shop": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "ShopRite": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Smart & Final": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Grocery Outlet": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Harris Teeter": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "FreshDirect": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Starbucks": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Chipotle": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Sweetgreen": {
  "conf": "high",
  "alt": [
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Chick-fil-A": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Panera Bread": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Domino's": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "McDonald's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Dunkin'": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Uber Eats": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "DoorDash": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Grubhub": {
  "conf": "high",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "In-N-Out Burger": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Shake Shack": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Five Guys": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Taco Bell": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Wendy's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Burger King": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Jack in the Box": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Arby's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Panda Express": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Popeyes": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "KFC": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Raising Cane's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Wingstop": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Pizza Hut": {
  "conf": "medium",
  "alt": [
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Cava": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Denny's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Chili's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "The Cheesecake Factory": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Din Tai Fung": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Jollibee": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Dutch Bros": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Peet's Coffee": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 0.8,
    "charge": {
     "mcc": 5814
    },
    "label": "In store"
   },
   {
    "p": 0.2,
    "charge": {
     "mcc": 5499,
     "online": true
    },
    "label": "Online"
   }
  ]
 },
 "Paris Baguette": {
  "conf": "low",
  "alt": [
   5814,
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5462
    },
    "label": "Purchase"
   }
  ]
 },
 "Sonic Drive-In": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "OpenTable": {
  "conf": "low",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Shell": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Chevron": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "ExxonMobil": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "BP": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Wawa": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Circle K": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Speedway": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Sunoco": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Mobil": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Phillips 66": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Sheetz": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "QuikTrip": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Buc-ee's": {
  "conf": "medium",
  "alt": [
   5541
  ],
  "ways": [
   {
    "p": 0.6,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.4,
    "charge": {
     "mcc": 5411,
     "superstore": true
    },
    "label": "Inside the store"
   }
  ]
 },
 "Casey's": {
  "conf": "low",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Delta Air Lines": {
  "conf": "high",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3058
    },
    "label": "Purchase"
   }
  ]
 },
 "United Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3000
    },
    "label": "Purchase"
   }
  ]
 },
 "American Airlines": {
  "conf": "high",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3001
    },
    "label": "Purchase"
   }
  ]
 },
 "Southwest Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3066
    },
    "label": "Purchase"
   }
  ]
 },
 "JetBlue": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3174
    },
    "label": "Purchase"
   }
  ]
 },
 "Marriott": {
  "conf": "high",
  "alt": [
   3509
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Hilton": {
  "conf": "medium",
  "alt": [
   3504
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Hyatt": {
  "conf": "medium",
  "alt": [
   3640
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Airbnb": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722,
     "online": true,
     "brand": "airbnb"
    },
    "label": "Booking"
   }
  ]
 },
 "Expedia": {
  "conf": "medium",
  "alt": [
   3000
  ],
  "ways": [
   {
    "p": 0.6,
    "charge": {
     "mcc": 4722,
     "online": true
    },
    "label": "Prepaid booking"
   },
   {
    "p": 0.4,
    "charge": {
     "mcc": 7011
    },
    "label": "Paid at the hotel"
   }
  ]
 },
 "Booking.com": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 0.3,
    "charge": {
     "mcc": 4722,
     "online": true
    },
    "label": "Prepaid booking"
   },
   {
    "p": 0.7,
    "charge": {
     "mcc": 7011
    },
    "label": "Paid at the hotel"
   }
  ]
 },
 "EVA Air": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3084
    },
    "label": "Purchase"
   }
  ]
 },
 "Alaska Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3256
    },
    "label": "Purchase"
   }
  ]
 },
 "Hawaiian Airlines": {
  "conf": "medium",
  "alt": [
   3256,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3196
    },
    "label": "Purchase"
   }
  ]
 },
 "Spirit Airlines": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3260
    },
    "label": "Purchase"
   }
  ]
 },
 "Frontier Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3132
    },
    "label": "Purchase"
   }
  ]
 },
 "Air Canada": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3009
    },
    "label": "Purchase"
   }
  ]
 },
 "British Airways": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3005
    },
    "label": "Purchase"
   }
  ]
 },
 "Lufthansa": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3008
    },
    "label": "Purchase"
   }
  ]
 },
 "Air France": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3007
    },
    "label": "Purchase"
   }
  ]
 },
 "KLM": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3010
    },
    "label": "Purchase"
   }
  ]
 },
 "Emirates": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3026
    },
    "label": "Purchase"
   }
  ]
 },
 "Virgin Atlantic": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3144
    },
    "label": "Purchase"
   }
  ]
 },
 "Turkish Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3047
    },
    "label": "Purchase"
   }
  ]
 },
 "Singapore Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3075
    },
    "label": "Purchase"
   }
  ]
 },
 "Cathay Pacific": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3099
    },
    "label": "Purchase"
   }
  ]
 },
 "Japan Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3006
    },
    "label": "Purchase"
   }
  ]
 },
 "All Nippon Airways": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3161
    },
    "label": "Purchase"
   }
  ]
 },
 "Korean Air": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3082
    },
    "label": "Purchase"
   }
  ]
 },
 "IHG Hotels": {
  "conf": "medium",
  "alt": [
   3501,
   3512,
   3750
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Four Seasons": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3543
    },
    "label": "Purchase"
   }
  ]
 },
 "Vrbo": {
  "conf": "medium",
  "alt": [
   7011,
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6513,
     "online": true,
     "brand": "vrbo"
    },
    "label": "Booking"
   }
  ]
 },
 "Hotels.com": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 0.6,
    "charge": {
     "mcc": 4722,
     "online": true
    },
    "label": "Prepaid booking"
   },
   {
    "p": 0.4,
    "charge": {
     "mcc": 7011
    },
    "label": "Paid at the hotel"
   }
  ]
 },
 "Kayak": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 0.6,
    "charge": {
     "mcc": 4722,
     "online": true
    },
    "label": "Prepaid booking"
   },
   {
    "p": 0.4,
    "charge": {
     "mcc": 7011
    },
    "label": "Paid at the hotel"
   }
  ]
 },
 "Priceline": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 0.6,
    "charge": {
     "mcc": 4722,
     "online": true
    },
    "label": "Prepaid booking"
   },
   {
    "p": 0.4,
    "charge": {
     "mcc": 7011
    },
    "label": "Paid at the hotel"
   }
  ]
 },
 "Hertz": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3357
    },
    "label": "Purchase"
   }
  ]
 },
 "Enterprise Rent-A-Car": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3405
    },
    "label": "Purchase"
   }
  ]
 },
 "Avis": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3389
    },
    "label": "Purchase"
   }
  ]
 },
 "Amtrak": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4112
    },
    "label": "Purchase"
   }
  ]
 },
 "Royal Caribbean": {
  "conf": "high",
  "alt": [
   5969
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Uber": {
  "conf": "medium",
  "alt": [
   4789
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Lyft": {
  "conf": "medium",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4121,
     "online": true,
     "brand": "lyft"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4121,
     "online": true,
     "brand": "lyft",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Waymo": {
  "conf": "low",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Lime": {
  "conf": "low",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Citi Bike": {
  "conf": "low",
  "alt": [
   4111
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "NJ Transit": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "ParkMobile": {
  "conf": "medium",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "SpotHero": {
  "conf": "medium",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "Netflix": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "netflix"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "netflix",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Spotify": {
  "conf": "medium",
  "alt": [
   4899
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "spotify"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "spotify",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "YouTube": {
  "conf": "low",
  "alt": [
   7841,
   4899
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "youtube"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "youtube",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Hulu": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "hulu"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "hulu",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Max": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "max"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "max",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Disney+": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "disney+"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "disney+",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Peacock": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "peacock"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "peacock",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Prime Video": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "prime video"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "prime video",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Paramount+": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "paramount+"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "paramount+",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Crunchyroll": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "crunchyroll"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "crunchyroll",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Audible": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "audible"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "audible",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "SiriusXM": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "siriusxm"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "siriusxm",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Tidal": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "tidal"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "tidal",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Pandora": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "pandora"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "pandora",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Twitch": {
  "conf": "low",
  "alt": [
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "twitch"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "twitch",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "ESPN+": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "espn+"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "espn+",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Sling TV": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "sling tv"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "sling tv",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Amazon": {
  "conf": "medium",
  "alt": [
   5999,
   5964
  ],
  "ways": [
   {
    "p": 0.9,
    "charge": {
     "mcc": 5942,
     "online": true,
     "superstore": true
    },
    "label": "Amazon order"
   },
   {
    "p": 0.07,
    "charge": {
     "mcc": 5411,
     "online": true,
     "superstore": true
    },
    "label": "Amazon Fresh"
   },
   {
    "p": 0.03,
    "charge": {
     "mcc": 5815,
     "online": true,
     "superstore": true
    },
    "label": "Digital purchase"
   }
  ]
 },
 "Apple": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 0.8,
    "charge": {
     "mcc": 5732
    },
    "label": "In store"
   },
   {
    "p": 0.2,
    "charge": {
     "mcc": 5818,
     "online": true
    },
    "label": "Online"
   }
  ]
 },
 "eBay": {
  "conf": "low",
  "alt": [
   5262
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Etsy": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Wayfair": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Chewy": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5995,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Nike": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Canon": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5946,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "B&H Photo": {
  "conf": "low",
  "alt": [
   5732
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5946,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Adorama": {
  "conf": "low",
  "alt": [
   5732
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5946,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Newegg": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Dell": {
  "conf": "low",
  "alt": [
   5732
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5045,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Samsung": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Microsoft": {
  "conf": "low",
  "alt": [
   5816,
   5734,
   5732
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5818,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Steam": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "PlayStation": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Nintendo": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Zappos": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Warby Parker": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8043,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Glossier": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Allbirds": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "SSENSE": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5691,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "StockX": {
  "conf": "low",
  "alt": [
   5661
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Shein": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Temu": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Target": {
  "conf": "high",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5310,
     "superstore": true
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5310,
     "online": true,
     "superstore": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Costco": {
  "conf": "high",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 0.8,
    "charge": {
     "mcc": 5300,
     "superstore": true
    },
    "label": "In the warehouse"
   },
   {
    "p": 0.2,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Gas pumps"
   }
  ]
 },
 "Walmart": {
  "conf": "high",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5310,
     "superstore": true
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5310,
     "online": true,
     "superstore": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.03,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Gas pumps"
   }
  ]
 },
 "Best Buy": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732
    },
    "label": "Purchase"
   }
  ]
 },
 "Home Depot": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5200
    },
    "label": "Purchase"
   }
  ]
 },
 "Lowe's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5200
    },
    "label": "Purchase"
   }
  ]
 },
 "CVS": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5912
    },
    "label": "Purchase"
   }
  ]
 },
 "Walgreens": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5912
    },
    "label": "Purchase"
   }
  ]
 },
 "Sephora": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "IKEA": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Ralph Lauren": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5691
    },
    "label": "Purchase"
   }
  ]
 },
 "Vineyard Vines": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5691
    },
    "label": "Purchase"
   }
  ]
 },
 "J.Crew": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Uniqlo": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Zara": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Lululemon": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5655
    },
    "label": "Purchase"
   }
  ]
 },
 "Patagonia": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5655
    },
    "label": "Purchase"
   }
  ]
 },
 "REI": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Nordstrom": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Macy's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Bloomingdale's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Saks Fifth Avenue": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "TJ Maxx": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Ulta Beauty": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "Apple Store": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732
    },
    "label": "Purchase"
   }
  ]
 },
 "Williams Sonoma": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719
    },
    "label": "Purchase"
   }
  ]
 },
 "Crate & Barrel": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Sam's Club": {
  "conf": "medium",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 0.8,
    "charge": {
     "mcc": 5300,
     "superstore": true
    },
    "label": "In the warehouse"
   },
   {
    "p": 0.2,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Gas pumps"
   }
  ]
 },
 "Dick's Sporting Goods": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Petco": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5995
    },
    "label": "Purchase"
   }
  ]
 },
 "Barnes & Noble": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5942
    },
    "label": "Purchase"
   }
  ]
 },
 "Coach": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5948
    },
    "label": "Purchase"
   }
  ]
 },
 "BJ's Wholesale Club": {
  "conf": "high",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 0.8,
    "charge": {
     "mcc": 5300,
     "superstore": true
    },
    "label": "In the warehouse"
   },
   {
    "p": 0.2,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Gas pumps"
   }
  ]
 },
 "Dollar General": {
  "conf": "low",
  "alt": [
   5331
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5310
    },
    "label": "Purchase"
   }
  ]
 },
 "Walmart Pickup": {
  "conf": "low",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5310,
     "superstore": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Target.com": {
  "conf": "medium",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5310,
     "superstore": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Kohl's": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "JCPenney": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Marshalls": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Burlington": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Ross Dress for Less": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "HomeGoods": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719
    },
    "label": "Purchase"
   }
  ]
 },
 "Menards": {
  "conf": "low",
  "alt": [
   5211
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5200
    },
    "label": "Purchase"
   }
  ]
 },
 "Tractor Supply": {
  "conf": "low",
  "alt": [
   5261,
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "GameStop": {
  "conf": "low",
  "alt": [
   5945
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734
    },
    "label": "Purchase"
   }
  ]
 },
 "Staples": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5943
    },
    "label": "Purchase"
   }
  ]
 },
 "Office Depot": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5943
    },
    "label": "Purchase"
   }
  ]
 },
 "AutoZone": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5533
    },
    "label": "Purchase"
   }
  ]
 },
 "O'Reilly Auto Parts": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5533
    },
    "label": "Purchase"
   }
  ]
 },
 "PetSmart": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5995
    },
    "label": "Purchase"
   }
  ]
 },
 "Bass Pro Shops": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Academy Sports": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Foot Locker": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Walt Disney World": {
  "conf": "medium",
  "alt": [
   4722,
   7999
  ],
  "ways": [
   {
    "p": 0.5,
    "charge": {
     "mcc": 7996
    },
    "label": "Park tickets"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5812
    },
    "label": "Food in the park"
   },
   {
    "p": 0.2,
    "charge": {
     "mcc": 7011
    },
    "label": "Resort hotel"
   }
  ]
 },
 "Universal Orlando": {
  "conf": "medium",
  "alt": [
   4722,
   7999
  ],
  "ways": [
   {
    "p": 0.5,
    "charge": {
     "mcc": 7996
    },
    "label": "Park tickets"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5812
    },
    "label": "Food in the park"
   },
   {
    "p": 0.2,
    "charge": {
     "mcc": 7011
    },
    "label": "Resort hotel"
   }
  ]
 },
 "AMC Theatres": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "Fandango": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "StubHub": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922
    },
    "label": "Purchase"
   }
  ]
 },
 "Planet Fitness": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Xbox Game Pass": {
  "conf": "low",
  "alt": [
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816
    },
    "label": "Purchase"
   }
  ]
 },
 "AT&T": {
  "conf": "high",
  "alt": [
   4899,
   4812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "T-Mobile": {
  "conf": "high",
  "alt": [
   4812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Xfinity": {
  "conf": "high",
  "alt": [
   4814
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4899
    },
    "label": "Purchase"
   }
  ]
 },
 "Con Edison": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4900
    },
    "label": "Purchase"
   }
  ]
 },
 "Geico": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "Progressive": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "State Farm": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "Venmo": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4829,
     "noRewards": true
    },
    "label": "Sending money"
   }
  ]
 },
 "Cash App": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4829,
     "noRewards": true
    },
    "label": "Sending money"
   }
  ]
 },
 "PayPal": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4829,
     "noRewards": true
    },
    "label": "Sending money"
   }
  ]
 },
 "Zelle": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4829,
     "noRewards": true
    },
    "label": "Sending money"
   }
  ]
 },
 "IRS (taxes)": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 9311
    },
    "label": "Purchase"
   }
  ]
 },
 "Tesla Supercharger": {
  "conf": "medium",
  "alt": [
   5541,
   7523
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5552
    },
    "label": "Purchase"
   }
  ]
 },
 "ChargePoint": {
  "conf": "medium",
  "alt": [
   7523
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5552
    },
    "label": "Purchase"
   }
  ]
 },
 "Electrify America": {
  "conf": "medium",
  "alt": [
   5541,
   7523
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5552
    },
    "label": "Purchase"
   }
  ]
 },
 "Fry's Food": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "King Soopers": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Food 4 Less": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Hannaford": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Winn-Dixie": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Piggly Wiggly": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Factor": {
  "conf": "high",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5499,
     "online": true,
     "mealKit": true
    },
    "label": "Meal kit order"
   }
  ]
 },
 "Crumbl": {
  "conf": "low",
  "alt": [
   5462
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Krispy Kreme": {
  "conf": "high",
  "alt": [
   5462
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Jersey Mike's": {
  "conf": "medium",
  "alt": [
   5814
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Whataburger": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Waffle House": {
  "conf": "medium",
  "alt": [
   5814
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Seamless": {
  "conf": "high",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Costco Gas": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541,
     "superstore": true
    },
    "label": "Inside the store"
   }
  ]
 },
 "Murphy USA": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Marathon": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Citgo": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Love's": {
  "conf": "low",
  "alt": [
   7511
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Pilot Flying J": {
  "conf": "medium",
  "alt": [
   7511
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "RaceTrac": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Maverik": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Kwik Trip": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Sixt": {
  "conf": "high",
  "alt": [
   3355
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7512
    },
    "label": "Purchase"
   }
  ]
 },
 "National Car Rental": {
  "conf": "high",
  "alt": [
   3393
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7512
    },
    "label": "Purchase"
   }
  ]
 },
 "Budget Car Rental": {
  "conf": "high",
  "alt": [
   3366
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7512
    },
    "label": "Purchase"
   }
  ]
 },
 "Carnival Cruise Line": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Norwegian Cruise Line": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "CLEAR": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4582
    },
    "label": "Purchase"
   }
  ]
 },
 "Best Western": {
  "conf": "high",
  "alt": [
   3502
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Choice Hotels": {
  "conf": "medium",
  "alt": [
   3562,
   3508,
   3644
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Allegiant Air": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Sun Country Airlines": {
  "conf": "medium",
  "alt": [
   3069
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Breeze Airways": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Qantas": {
  "conf": "medium",
  "alt": [
   3012
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "HotelTonight": {
  "conf": "low",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Hopper": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 0.6,
    "charge": {
     "mcc": 4722,
     "online": true
    },
    "label": "Prepaid booking"
   },
   {
    "p": 0.4,
    "charge": {
     "mcc": 7011
    },
    "label": "Paid at the hotel"
   }
  ]
 },
 "FasTrak": {
  "conf": "medium",
  "alt": [
   9399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "MTA": {
  "conf": "high",
  "alt": [
   4112,
   4784
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "BART": {
  "conf": "high",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "WMATA Metro": {
  "conf": "high",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Greyhound": {
  "conf": "high",
  "alt": [
   4111
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4131
    },
    "label": "Purchase"
   }
  ]
 },
 "FlixBus": {
  "conf": "medium",
  "alt": [
   4111
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4131
    },
    "label": "Purchase"
   }
  ]
 },
 "Bird": {
  "conf": "low",
  "alt": [
   4111,
   7512,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "YouTube TV": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "youtube tv"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "youtube tv",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Fubo": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "fubo"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "fubo",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Apple TV+": {
  "conf": "medium",
  "alt": [
   4899,
   5815
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5735,
     "online": true,
     "brand": "apple tv+"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5735,
     "online": true,
     "brand": "apple tv+",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Apple Music": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5735,
     "online": true,
     "brand": "apple music"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5735,
     "online": true,
     "brand": "apple music",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Starz": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "starz"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "starz",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Philo": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "philo"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "philo",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Costco.com": {
  "conf": "medium",
  "alt": [
   5399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5300,
     "online": true,
     "superstore": true
    },
    "label": "Purchase"
   }
  ]
 },
 "AliExpress": {
  "conf": "low",
  "alt": [
   5499,
   5411
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5964,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Poshmark": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Mercari": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Depop": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "GOAT": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Fanatics": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Kindle Unlimited": {
  "conf": "low",
  "alt": [
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "kindle unlimited"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "kindle unlimited",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Dollar Tree": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5331
    },
    "label": "Purchase"
   }
  ]
 },
 "Family Dollar": {
  "conf": "low",
  "alt": [
   5310
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5331
    },
    "label": "Purchase"
   }
  ]
 },
 "Five Below": {
  "conf": "low",
  "alt": [
   5310,
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5331
    },
    "label": "Purchase"
   }
  ]
 },
 "7-Eleven": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5541,
     "superstore": true
    },
    "label": "Inside the store"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   }
  ]
 },
 "Ace Hardware": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Michaels": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5970
    },
    "label": "Purchase"
   }
  ]
 },
 "Hobby Lobby": {
  "conf": "low",
  "alt": [
   5945
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5970
    },
    "label": "Purchase"
   }
  ]
 },
 "Ticketmaster": {
  "conf": "medium",
  "alt": [
   7941,
   7929
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922
    },
    "label": "Purchase"
   }
  ]
 },
 "Equinox": {
  "conf": "high",
  "alt": [
   7298
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Verizon": {
  "conf": "high",
  "alt": [
   4899
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Spectrum": {
  "conf": "high",
  "alt": [
   4814
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4899
    },
    "label": "Purchase"
   }
  ]
 },
 "PG&E": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4900
    },
    "label": "Purchase"
   }
  ]
 },
 "Hy-Vee": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Natural Grocers": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Price Chopper": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "HelloFresh": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5411,
     "online": true,
     "mealKit": true
    },
    "label": "Meal kit order"
   }
  ]
 },
 "Tim Hortons": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Subway": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Olive Garden": {
  "conf": "high",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Blue Bottle Coffee": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Valero": {
  "conf": "low",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Wyndham": {
  "conf": "medium",
  "alt": [
   3722,
   3510
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Qatar Airways": {
  "conf": "medium",
  "alt": [
   3136
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "SunPass": {
  "conf": "medium",
  "alt": [
   7523,
   4900
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "Meijer": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Fred Meyer": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Giant Eagle": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Lowes Foods": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Raley's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Key Food": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Food Bazaar": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Fiesta Mart": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Northgate Market": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Patel Brothers": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Hmart.com": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Amazon Fresh": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Thrive Market": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5968,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Misfits Market": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Gopuff": {
  "conf": "low",
  "alt": [
   5411
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5499
    },
    "label": "Purchase"
   }
  ]
 },
 "Blue Apron": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5411,
     "online": true,
     "mealKit": true
    },
    "label": "Meal kit order"
   }
  ]
 },
 "Home Chef": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5411,
     "online": true,
     "mealKit": true
    },
    "label": "Meal kit order"
   }
  ]
 },
 "Hungryroot": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5411,
     "online": true,
     "mealKit": true
    },
    "label": "Meal kit order"
   }
  ]
 },
 "Eataly": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Total Wine & More": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5921
    },
    "label": "Purchase"
   }
  ]
 },
 "BevMo!": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5921
    },
    "label": "Purchase"
   }
  ]
 },
 "Spec's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5921
    },
    "label": "Purchase"
   }
  ]
 },
 "Cracker Barrel": {
  "conf": "high",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Outback Steakhouse": {
  "conf": "high",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Red Lobster": {
  "conf": "high",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Buffalo Wild Wings": {
  "conf": "high",
  "alt": [
   5813
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Red Robin": {
  "conf": "high",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Ruth's Chris Steak House": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Benihana": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Nobu": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Yard House": {
  "conf": "high",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Pret A Manger": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Joe & The Juice": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Philz Coffee": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Caribou Coffee": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Scooter's Coffee": {
  "conf": "low",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Smoothie King": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Tropical Smoothie Cafe": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Jamba": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Insomnia Cookies": {
  "conf": "low",
  "alt": [
   5999,
   5462
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Nothing Bundt Cakes": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5462
    },
    "label": "Purchase"
   }
  ]
 },
 "Auntie Anne's": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Cinnabon": {
  "conf": "medium",
  "alt": [
   5462
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Cold Stone Creamery": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Steak 'n Shake": {
  "conf": "low",
  "alt": [
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Zaxby's": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Bojangles": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "El Pollo Loco": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Del Taco": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Qdoba": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Noodles & Company": {
  "conf": "medium",
  "alt": [
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Potbelly": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Firehouse Subs": {
  "conf": "high",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Habit Burger Grill": {
  "conf": "medium",
  "alt": [
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Portillo's": {
  "conf": "low",
  "alt": [
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Dave's Hot Chicken": {
  "conf": "medium",
  "alt": [
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Kura Sushi": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Caviar": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "ezCater": {
  "conf": "medium",
  "alt": [
   5811
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Tock": {
  "conf": "medium",
  "alt": [
   5921,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Resy": {
  "conf": "low",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Toast Takeout": {
  "conf": "medium",
  "alt": [
   5814
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "ARCO": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Gulf": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Holiday Stationstores": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Thorntons": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "GetGo": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Kum & Go": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Cumberland Farms": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Royal Farms": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Stewart's Shops": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Sam's Club Fuel": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541,
     "superstore": true
    },
    "label": "Inside the store"
   }
  ]
 },
 "BJ's Gas": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541,
     "superstore": true
    },
    "label": "Inside the store"
   }
  ]
 },
 "Kroger Fuel": {
  "conf": "high",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Accor": {
  "conf": "medium",
  "alt": [
   3590,
   3641,
   3642
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Radisson": {
  "conf": "medium",
  "alt": [
   3583,
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3649
    },
    "label": "Purchase"
   }
  ]
 },
 "Omni Hotels": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3592
    },
    "label": "Purchase"
   }
  ]
 },
 "Loews Hotels": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3654
    },
    "label": "Purchase"
   }
  ]
 },
 "Motel 6": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3700
    },
    "label": "Purchase"
   }
  ]
 },
 "Extended Stay America": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3627
    },
    "label": "Purchase"
   }
  ]
 },
 "Great Wolf Lodge": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3618
    },
    "label": "Purchase"
   }
  ]
 },
 "MGM Resorts": {
  "conf": "medium",
  "alt": [
   3730,
   3765,
   3777
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Caesars Entertainment": {
  "conf": "low",
  "alt": [
   7995
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Sandals Resorts": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Disney Cruise Line": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Princess Cruises": {
  "conf": "low",
  "alt": [
   3584
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Celebrity Cruises": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "MSC Cruises": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Viking": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Aeromexico": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3076
    },
    "label": "Purchase"
   }
  ]
 },
 "Avianca": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3039
    },
    "label": "Purchase"
   }
  ]
 },
 "Copa Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3219
    },
    "label": "Purchase"
   }
  ]
 },
 "Iberia": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3102
    },
    "label": "Purchase"
   }
  ]
 },
 "Aer Lingus": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3043
    },
    "label": "Purchase"
   }
  ]
 },
 "Icelandair": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3050
    },
    "label": "Purchase"
   }
  ]
 },
 "WestJet": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3180
    },
    "label": "Purchase"
   }
  ]
 },
 "Volaris": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Avelo Airlines": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Alamo Rent a Car": {
  "conf": "medium",
  "alt": [
   7512
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3387
    },
    "label": "Purchase"
   }
  ]
 },
 "Thrifty": {
  "conf": "medium",
  "alt": [
   7512
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3395
    },
    "label": "Purchase"
   }
  ]
 },
 "Turo": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7512
    },
    "label": "Purchase"
   }
  ]
 },
 "Zipcar": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7512
    },
    "label": "Purchase"
   }
  ]
 },
 "Trip.com": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Agoda": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Viator": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "GetYourGuide": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "TSA PreCheck": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 9399
    },
    "label": "Purchase"
   }
  ]
 },
 "Global Entry": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 9399
    },
    "label": "Purchase"
   }
  ]
 },
 "LIRR": {
  "conf": "low",
  "alt": [
   4112
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Metro-North": {
  "conf": "low",
  "alt": [
   4112
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "SEPTA": {
  "conf": "low",
  "alt": [
   4112
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "CTA Ventra": {
  "conf": "high",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "MBTA": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "PATH": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Caltrain": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "LA Metro": {
  "conf": "medium",
  "alt": [
   4784
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Brightline": {
  "conf": "medium",
  "alt": [
   4111
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4112
    },
    "label": "Purchase"
   }
  ]
 },
 "NYC Ferry": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Curb": {
  "conf": "medium",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Revel": {
  "conf": "medium",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "LAZ Parking": {
  "conf": "medium",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "ParkWhiz": {
  "conf": "medium",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "The Parking Spot": {
  "conf": "medium",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "DirecTV Stream": {
  "conf": "high",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "directv stream"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "directv stream",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "BritBox": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "britbox"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "britbox",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "AMC+": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "amc+"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "amc+",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "MGM+": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "mgm+"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "mgm+",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Mubi": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "mubi"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "mubi",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Criterion Channel": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "criterion channel"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "criterion channel",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Shudder": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "shudder"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "shudder",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "YouTube Music": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "youtube music premium"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "youtube music premium",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Amazon Music": {
  "conf": "low",
  "alt": [
   4899
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "amazon music unlimited"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "amazon music unlimited",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Deezer": {
  "conf": "low",
  "alt": [
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "deezer"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "deezer",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Discovery+": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "discovery+"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "discovery+",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "ASOS": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Revolve": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Farfetch": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5691,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Quince": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Skims": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Fabletics": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5655,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Gymshark": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5655,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Google Store": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Sonos": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Dyson": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5722,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Article": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "1-800-Flowers": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5992,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Coursera": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "MasterClass": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Duolingo": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5817,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Gap": {
  "conf": "high",
  "alt": [
   5691,
   5699
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Old Navy": {
  "conf": "high",
  "alt": [
   5311,
   5691,
   5699
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "H&M": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Abercrombie & Fitch": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "American Eagle": {
  "conf": "high",
  "alt": [
   5691,
   5699
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Urban Outfitters": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Anthropologie": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Madewell": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Alo Yoga": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5655
    },
    "label": "Purchase"
   }
  ]
 },
 "Adidas": {
  "conf": "low",
  "alt": [
   5655,
   5941
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "New Balance": {
  "conf": "low",
  "alt": [
   5941
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Nordstrom Rack": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "DSW": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Bath & Body Works": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "Victoria's Secret": {
  "conf": "low",
  "alt": [
   5621
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5631
    },
    "label": "Purchase"
   }
  ]
 },
 "Sally Beauty": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "Pottery Barn": {
  "conf": "low",
  "alt": [
   5719
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "West Elm": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "RH": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "The Container Store": {
  "conf": "medium",
  "alt": [
   5712
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719
    },
    "label": "Purchase"
   }
  ]
 },
 "At Home": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719
    },
    "label": "Purchase"
   }
  ]
 },
 "Micro Center": {
  "conf": "medium",
  "alt": [
   5734,
   5045
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732
    },
    "label": "Purchase"
   }
  ]
 },
 "Harbor Freight": {
  "conf": "medium",
  "alt": [
   5200
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Advance Auto Parts": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5533
    },
    "label": "Purchase"
   }
  ]
 },
 "Discount Tire": {
  "conf": "low",
  "alt": [
   7538
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5532
    },
    "label": "Purchase"
   }
  ]
 },
 "Jiffy Lube": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7538
    },
    "label": "Purchase"
   }
  ]
 },
 "Firestone": {
  "conf": "medium",
  "alt": [
   7538
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5532
    },
    "label": "Purchase"
   }
  ]
 },
 "Mister Car Wash": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7542
    },
    "label": "Purchase"
   }
  ]
 },
 "CarMax": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5521
    },
    "label": "Purchase"
   }
  ]
 },
 "Scheels": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Cabela's": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "USPS": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 9402
    },
    "label": "Purchase"
   }
  ]
 },
 "The UPS Store": {
  "conf": "medium",
  "alt": [
   4215,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5943
    },
    "label": "Purchase"
   }
  ]
 },
 "FedEx Office": {
  "conf": "low",
  "alt": [
   4215,
   5943
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7338
    },
    "label": "Purchase"
   }
  ]
 },
 "U-Haul": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7513
    },
    "label": "Purchase"
   }
  ]
 },
 "Public Storage": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4225
    },
    "label": "Purchase"
   }
  ]
 },
 "TurboTax": {
  "conf": "low",
  "alt": [
   7372,
   9311
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734
    },
    "label": "Purchase"
   }
  ]
 },
 "Bilt Rent": {
  "conf": "medium",
  "alt": [
   7011,
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6513
    },
    "label": "Purchase"
   }
  ]
 },
 "Coinbase": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6051
    },
    "label": "Purchase"
   }
  ]
 },
 "DraftKings": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7995
    },
    "label": "Purchase"
   }
  ]
 },
 "FanDuel": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7995
    },
    "label": "Purchase"
   }
  ]
 },
 "One Medical": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8011
    },
    "label": "Purchase"
   }
  ]
 },
 "Labcorp": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8071
    },
    "label": "Purchase"
   }
  ]
 },
 "Quest Diagnostics": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8071
    },
    "label": "Purchase"
   }
  ]
 },
 "Banfield Pet Hospital": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 742
    },
    "label": "Purchase"
   }
  ]
 },
 "VCA Animal Hospitals": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 742
    },
    "label": "Purchase"
   }
  ]
 },
 "Rover": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7299
    },
    "label": "Purchase"
   }
  ]
 },
 "Hims & Hers": {
  "conf": "low",
  "alt": [
   8099
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5912
    },
    "label": "Purchase"
   }
  ]
 },
 "Mint Mobile": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Google Fi": {
  "conf": "medium",
  "alt": [
   4899
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Starlink": {
  "conf": "low",
  "alt": [
   4814,
   4816
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4899
    },
    "label": "Purchase"
   }
  ]
 },
 "Duke Energy": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4900
    },
    "label": "Purchase"
   }
  ]
 },
 "National Grid": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4900
    },
    "label": "Purchase"
   }
  ]
 },
 "Allstate": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "Lemonade": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "American Red Cross": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "Regal Cinemas": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "Cinemark": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "Alamo Drafthouse": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "Topgolf": {
  "conf": "low",
  "alt": [
   7999,
   7992
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Dave & Buster's": {
  "conf": "medium",
  "alt": [
   5812
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7994
    },
    "label": "Purchase"
   }
  ]
 },
 "Six Flags": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "SeaWorld": {
  "conf": "medium",
  "alt": [
   5812,
   5814
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Live Nation": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922
    },
    "label": "Purchase"
   }
  ]
 },
 "SeatGeek": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922
    },
    "label": "Purchase"
   }
  ]
 },
 "Vivid Seats": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922
    },
    "label": "Purchase"
   }
  ]
 },
 "Eventbrite": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922
    },
    "label": "Purchase"
   }
  ]
 },
 "Orangetheory Fitness": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "SoulCycle": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "ClassPass": {
  "conf": "low",
  "alt": [
   7299,
   7392
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Peloton": {
  "conf": "medium",
  "alt": [
   7997
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5940
    },
    "label": "Purchase"
   }
  ]
 },
 "LA Fitness": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Life Time": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Crunch Fitness": {
  "conf": "high",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Jewel-Osco": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Acme Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Shaw's": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Star Market": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Tom Thumb": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Randalls": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Pavilions": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Smith's Food and Drug": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "QFC": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Dillons": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Mariano's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Pick 'n Save": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Baker's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "City Market": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Ingles": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Schnucks": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Market Basket": {
  "conf": "high",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Stater Bros.": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Save Mart": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Lucky Supermarkets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "FoodMaxx": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Food City": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Brookshire's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.82,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.12,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   },
   {
    "p": 0.06,
    "charge": {
     "mcc": 5542,
     "superstore": true
    },
    "label": "Fuel center"
   }
  ]
 },
 "Weis Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Tops Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Bashas'": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Cub Foods": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Fareway": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Woodman's Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Festival Foods": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Dierbergs": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Harmons": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Big Y": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Rouses Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Bristol Farms": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "New Seasons Market": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "PCC Community Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "The Fresh Market": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Save A Lot": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "El Super": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Cardenas Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Vallarta Supermarkets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Seafood City": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Uwajimaya": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Tokyo Central": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Lotte Plaza Market": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Lazy Acres": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Earth Fare": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Pete's Fresh Market": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Foodtown": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Stew Leonard's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Lunds & Byerlys": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Sedano's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Super King Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Shipt": {
  "conf": "low",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Grocery delivery"
   }
  ]
 },
 "Martin's Food Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "WinCo Foods": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Hornbacher's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Kowalski's Markets": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Mollie Stone's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Draeger's": {
  "conf": "medium",
  "alt": [
   5499
  ],
  "ways": [
   {
    "p": 0.86,
    "charge": {
     "mcc": 5411
    },
    "label": "In store"
   },
   {
    "p": 0.14,
    "charge": {
     "mcc": 5411,
     "online": true
    },
    "label": "Pickup or delivery"
   }
  ]
 },
 "Applebee's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "IHOP": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "TGI Fridays": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Texas Roadhouse": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "LongHorn Steakhouse": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Carrabba's Italian Grill": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Bonefish Grill": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "P.F. Chang's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "BJ's Restaurant & Brewhouse": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Maggiano's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Bob Evans": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Perkins": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Ruby Tuesday": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Hooters": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Twin Peaks": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "California Pizza Kitchen": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "The Capital Grille": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Morton's The Steakhouse": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Fogo de Chão": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "STK Steakhouse": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Seasons 52": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Bahama Breeze": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Eddie V's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "First Watch": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Another Broken Egg Cafe": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Snooze": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Huddle House": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Golden Corral": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Logan's Roadhouse": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Miller's Ale House": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Hard Rock Cafe": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Rainforest Cafe": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Bubba Gump Shrimp Co.": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Chuy's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Black Bear Diner": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Cheddar's Scratch Kitchen": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Ocean Prime": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Del Frisco's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Fleming's Steakhouse": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Gyu-Kaku": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Hillstone": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "True Food Kitchen": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Lazy Dog Restaurant": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Cooper's Hawk": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "North Italia": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Carl's Jr.": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Hardee's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Culver's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Checkers": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Krystal": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "White Castle": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Church's Texas Chicken": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Long John Silver's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Dairy Queen": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Baskin-Robbins": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Little Caesars": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Papa Johns": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Papa Murphy's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Marco's Pizza": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "MOD Pizza": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Blaze Pizza": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Jimmy John's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Jason's Deli": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "McAlister's Deli": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Schlotzsky's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Which Wich": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Moe's Southwest Grill": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Taco Cabana": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Taco John's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Torchy's Tacos": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Tijuana Flats": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Rubio's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Chuck E. Cheese": {
  "conf": "low",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Pollo Tropical": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Slim Chickens": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Captain D's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Freddy's Frozen Custard & Steakburgers": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "A&W": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Fatburger": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Smashburger": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Wahlburgers": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Mendocino Farms": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Just Salad": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Salad and Go": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Chopt": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Dig": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Roti": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Menchie's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Yogurtland": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Rita's Italian Ice": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Bruegger's Bagels": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Einstein Bros. Bagels": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Corner Bakery": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "La Madeleine": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Le Pain Quotidien": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Wetzel's Pretzels": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Duck Donuts": {
  "conf": "low",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Shipley Do-Nuts": {
  "conf": "low",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Biggby Coffee": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Ziggi's Coffee": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "7 Brew": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "PJ's Coffee": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "The Coffee Bean & Tea Leaf": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "La Colombe": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Gong cha": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Kung Fu Tea": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "85°C Bakery Cafe": {
  "conf": "low",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5462
    },
    "label": "Purchase"
   }
  ]
 },
 "Bonchon": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Pieology": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "&pizza": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Round Table Pizza": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Hungry Howie's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Jet's Pizza": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Cicis Pizza": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Sbarro": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Donatos": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Mellow Mushroom": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Dickey's Barbecue Pit": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Sonny's BBQ": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Famous Dave's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Mission BBQ": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Nando's": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "The Halal Guys": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Hattie B's": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Jack's Family Restaurants": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Runza": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Cook Out": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Biscuitville": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Golden Krust": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Teriyaki Madness": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Pinkberry": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Krispy Krunchy Chicken": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Velvet Taco": {
  "conf": "medium",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Tupelo Honey": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Eggs Up Grill": {
  "conf": "medium",
  "alt": [
   5814,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5812
    },
    "label": "Purchase"
   }
  ]
 },
 "Slice": {
  "conf": "low",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Wonder": {
  "conf": "low",
  "alt": [
   5812,
   5499
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5814
    },
    "label": "Purchase"
   }
  ]
 },
 "Texaco": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Conoco": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "76": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Sinclair": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "QuickChek": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Rutter's": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Allsup's": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Spinx": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Kwik Fill": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Weigel's": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Parker's Kitchen": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Twice Daily": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "MAPCO": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Enmarket": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Loaf 'N Jug": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "TravelCenters of America": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Jacksons": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Stripes": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Family Express": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Kwik Star": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "Fastrip": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "United Pacific": {
  "conf": "medium",
  "alt": [
   5541,
   5499
  ],
  "ways": [
   {
    "p": 0.7,
    "charge": {
     "mcc": 5542
    },
    "label": "Gas pumps"
   },
   {
    "p": 0.3,
    "charge": {
     "mcc": 5541
    },
    "label": "Inside the store"
   }
  ]
 },
 "EVgo": {
  "conf": "medium",
  "alt": [
   5541,
   7523
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5552
    },
    "label": "Purchase"
   }
  ]
 },
 "Blink Charging": {
  "conf": "medium",
  "alt": [
   5541,
   7523
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5552
    },
    "label": "Purchase"
   }
  ]
 },
 "Shell Recharge": {
  "conf": "low",
  "alt": [
   5541,
   7523
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5552
    },
    "label": "Purchase"
   }
  ]
 },
 "Air New Zealand": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3025
    },
    "label": "Purchase"
   }
  ]
 },
 "Etihad Airways": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Swiss": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Austrian Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3051
    },
    "label": "Purchase"
   }
  ]
 },
 "Finnair": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3042
    },
    "label": "Purchase"
   }
  ]
 },
 "SAS Scandinavian Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3016
    },
    "label": "Purchase"
   }
  ]
 },
 "TAP Air Portugal": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3035
    },
    "label": "Purchase"
   }
  ]
 },
 "LATAM Airlines": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Philippine Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3022
    },
    "label": "Purchase"
   }
  ]
 },
 "China Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3078
    },
    "label": "Purchase"
   }
  ]
 },
 "Asiana Airlines": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Vietnam Airlines": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Thai Airways": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3077
    },
    "label": "Purchase"
   }
  ]
 },
 "Air India": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "El Al": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3032
    },
    "label": "Purchase"
   }
  ]
 },
 "Ethiopian Airlines": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3294
    },
    "label": "Purchase"
   }
  ]
 },
 "Porter Airlines": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Cape Air": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Southern Airways Express": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Condor": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Norse Atlantic Airways": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Viva Aerobus": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "STARLUX Airlines": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Fiji Airways": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "ZIPAIR": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Caribbean Airlines": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4511
    },
    "label": "Purchase"
   }
  ]
 },
 "Cayman Airways": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3228
    },
    "label": "Purchase"
   }
  ]
 },
 "Saudia": {
  "conf": "medium",
  "alt": [
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3014
    },
    "label": "Purchase"
   }
  ]
 },
 "Ritz-Carlton": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3710
    },
    "label": "Purchase"
   }
  ]
 },
 "Red Roof": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Sonesta": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3591
    },
    "label": "Purchase"
   }
  ]
 },
 "Drury Hotels": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3693
    },
    "label": "Purchase"
   }
  ]
 },
 "Kimpton Hotels": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Ace Hotel": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Aman": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Rosewood Hotels": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Mandarin Oriental": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3577
    },
    "label": "Purchase"
   }
  ]
 },
 "The Peninsula Hotels": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Fairmont": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3590
    },
    "label": "Purchase"
   }
  ]
 },
 "Shangri-La": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3545
    },
    "label": "Purchase"
   }
  ]
 },
 "Montage": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Auberge Resorts": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "1 Hotels": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "citizenM": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Wynn Las Vegas": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "The Venetian Resort": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Resorts World Las Vegas": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Hard Rock Hotels": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Kalahari Resorts": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Club Med": {
  "conf": "medium",
  "alt": [
   7011
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3742
    },
    "label": "Purchase"
   }
  ]
 },
 "Hostelworld": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Dollar Rent A Car": {
  "conf": "medium",
  "alt": [
   7512
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3390
    },
    "label": "Purchase"
   }
  ]
 },
 "Fox Rent A Car": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7512
    },
    "label": "Purchase"
   }
  ]
 },
 "Payless Car Rental": {
  "conf": "medium",
  "alt": [
   7512
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 3359
    },
    "label": "Purchase"
   }
  ]
 },
 "Holland America Line": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Oceania Cruises": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Regent Seven Seas Cruises": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Silversea": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Cunard": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Virgin Voyages": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Windstar Cruises": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Seabourn": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Azamara": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "American Cruise Lines": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4411
    },
    "label": "Purchase"
   }
  ]
 },
 "Orbitz": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Travelocity": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "CheapOair": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Hotwire": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Costco Travel": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Klook": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Vacasa": {
  "conf": "low",
  "alt": [
   7011,
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6513,
     "online": true,
     "brand": "vacasa"
    },
    "label": "Booking"
   }
  ]
 },
 "Outdoorsy": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7519
    },
    "label": "Purchase"
   }
  ]
 },
 "RVshare": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7519
    },
    "label": "Purchase"
   }
  ]
 },
 "Hipcamp": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7033
    },
    "label": "Purchase"
   }
  ]
 },
 "KOA": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7033
    },
    "label": "Purchase"
   }
  ]
 },
 "Recreation.gov": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7033
    },
    "label": "Purchase"
   }
  ]
 },
 "Priority Pass": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Funjet Vacations": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Delta Vacations": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Southwest Vacations": {
  "conf": "medium",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Margaritaville Resorts": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Atlantis Paradise Island": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Gaylord Hotels": {
  "conf": "medium",
  "alt": [
   4722
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7011
    },
    "label": "Purchase"
   }
  ]
 },
 "Clipper": {
  "conf": "low",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "ORCA": {
  "conf": "low",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "MARTA": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "DART": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Metro Transit": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "TriMet": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Sound Transit": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "RTD Denver": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Valley Metro": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Metrolink": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Tri-Rail": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "San Diego MTS": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "SFMTA Muni": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Megabus": {
  "conf": "medium",
  "alt": [
   4111
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4131
    },
    "label": "Purchase"
   }
  ]
 },
 "Peter Pan Bus": {
  "conf": "medium",
  "alt": [
   4111
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4131
    },
    "label": "Purchase"
   }
  ]
 },
 "Wanderu": {
  "conf": "low",
  "alt": [
   7011,
   4511
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4722
    },
    "label": "Purchase"
   }
  ]
 },
 "Alto": {
  "conf": "medium",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Veo": {
  "conf": "low",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Divvy": {
  "conf": "low",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Capital Bikeshare": {
  "conf": "low",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Bluebikes": {
  "conf": "low",
  "alt": [
   4789,
   7999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4121
    },
    "label": "Purchase"
   }
  ]
 },
 "Premium Parking": {
  "conf": "medium",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "SP+ Parking": {
  "conf": "medium",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "PayByPhone": {
  "conf": "low",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "E-ZPass": {
  "conf": "high",
  "alt": [
   9399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "I-PASS": {
  "conf": "medium",
  "alt": [
   7523,
   4900
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "TxTag": {
  "conf": "medium",
  "alt": [
   7523,
   4900
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "Peach Pass": {
  "conf": "medium",
  "alt": [
   7523,
   4900
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "EZ TAG": {
  "conf": "medium",
  "alt": [
   7523,
   4900
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "NC Quick Pass": {
  "conf": "medium",
  "alt": [
   7523,
   4900
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "E-PASS": {
  "conf": "medium",
  "alt": [
   7523,
   4900
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "Good To Go": {
  "conf": "medium",
  "alt": [
   7523,
   4900
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4784
    },
    "label": "Purchase"
   }
  ]
 },
 "Washington State Ferries": {
  "conf": "medium",
  "alt": [
   4112,
   4131
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4111
    },
    "label": "Purchase"
   }
  ]
 },
 "Ace Parking": {
  "conf": "medium",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "Metropolis": {
  "conf": "low",
  "alt": [
   4784,
   7399
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7523
    },
    "label": "Purchase"
   }
  ]
 },
 "iHeartRadio": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "iheartradio"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "iheartradio",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Luminary": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "luminary"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "brand": "luminary",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Acorn TV": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Sundance Now": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "CuriosityStream": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Nebula": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Dropout": {
  "conf": "low",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Frndly TV": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "ViX": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "NFL+": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "NBA League Pass": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "nba league pass"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "nba league pass",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "MLB.TV": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "mlb.tv"
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "brand": "mlb.tv",
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "DAZN": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "F1 TV": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Qobuz": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "SoundCloud": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "HIDIVE": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Viki": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Fandango at Home": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Libro.fm": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Hallmark+": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Apple Arcade": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816
    },
    "label": "Purchase"
   }
  ]
 },
 "PlayStation Plus": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816
    },
    "label": "Purchase"
   }
  ]
 },
 "Nintendo Switch Online": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816
    },
    "label": "Purchase"
   }
  ]
 },
 "Plex Pass": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Gaia": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 4899,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 4899,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Everand": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 0.85,
    "charge": {
     "mcc": 5815,
     "online": true
    },
    "label": "Subscription"
   },
   {
    "p": 0.15,
    "charge": {
     "mcc": 5815,
     "online": true,
     "thirdParty": true
    },
    "label": "Billed through Apple or Google"
   }
  ]
 },
 "Lenovo": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "HP": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Logitech": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Razer": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Bose": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Casper": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Purple": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Tempur-Pedic": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Saatva": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Brooklinen": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Parachute": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Burrow": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Joybird": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Castlery": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Lovesac": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Everlane": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Bonobos": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5611,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Vuori": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Rent the Runway": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Stitch Fix": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "ThredUp": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "The RealReal": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Grailed": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Shopbop": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Net-a-Porter": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Mytheresa": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Lulus": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Princess Polly": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Fashion Nova": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Boohoo": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Fenty Beauty": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Rare Beauty": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Ipsy": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Dermstore": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Curology": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Harry's": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Dollar Shave Club": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Manscaped": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Zenni Optical": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8043,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "EyeBuyDirect": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8043,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "1-800 Contacts": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8043,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "BarkBox": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5995,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "The Farmer's Dog": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5995,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Ollie": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5995,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Lovevery": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5945,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "LEGO": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5945,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Bookshop.org": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5942,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "ThriftBooks": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5942,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "AbeBooks": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5942,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Adobe": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Dropbox": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Google One": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "iCloud+": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Google Play": {
  "conf": "low",
  "alt": [
   5815,
   5816,
   5817
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5818,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Canva": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Notion": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "ChatGPT": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Claude": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "1Password": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "NordVPN": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "ExpressVPN": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Squarespace": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "GoDaddy": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Epic Games Store": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Roblox": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Battle.net": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5816,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Udemy": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Skillshare": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "LinkedIn Premium": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Babbel": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Rosetta Stone": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "The New York Times": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5994,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "The Wall Street Journal": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5994,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "The Washington Post": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5994,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "The Atlantic": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5994,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "The Economist": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5994,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Substack": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5815,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Medium": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5815,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Patreon": {
  "conf": "low",
  "alt": [
   4899,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5815,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Tinder": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7273,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Bumble": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7273,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Hinge": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7273,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Match.com": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7273,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Strava": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Whoop": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Oura": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5732,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Calm": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Headspace": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Noom": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "MyFitnessPal": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Edible Arrangements": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5992,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "ProFlowers": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5992,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "FTD": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5992,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Harry & David": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5499,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Omaha Steaks": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5499,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "ButcherBox": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5422,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Goldbelly": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5499,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Wine.com": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5921,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Shutterfly": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7395,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Snapfish": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7395,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Minted": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5947,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Zazzle": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Vistaprint": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 2741,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "AXS": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "DICE": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Fever": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7922,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Ancestry": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5734,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Wish": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Sweetwater": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5733,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Backcountry": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Gilt": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Nuuly": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Hanna Andersson": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5641,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Bombas": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Uncommon Goods": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Function of Beauty": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Prose": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977,
     "online": true
    },
    "label": "Purchase"
   }
  ]
 },
 "Dillard's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Belk": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Neiman Marcus": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Bergdorf Goodman": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Saks OFF 5TH": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Von Maur": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Boscov's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Century 21": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Bealls": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5311
    },
    "label": "Purchase"
   }
  ]
 },
 "Ollie's Bargain Outlet": {
  "conf": "medium",
  "alt": [
   5411,
   5311
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5310
    },
    "label": "Purchase"
   }
  ]
 },
 "Sierra": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Homesense": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719
    },
    "label": "Purchase"
   }
  ]
 },
 "Daiso": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5331
    },
    "label": "Purchase"
   }
  ]
 },
 "Muji": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5399
    },
    "label": "Purchase"
   }
  ]
 },
 "Banana Republic": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Athleta": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Express": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Loft": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Ann Taylor": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Talbots": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Chico's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "White House Black Market": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "J.Jill": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Lane Bryant": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Torrid": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Hollister": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Aéropostale": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "PacSun": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Zumiez": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Hot Topic": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Brandy Melville": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Aritzia": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Free People": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Lucky Brand": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Levi's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Guess": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Tommy Hilfiger": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Calvin Klein": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Michael Kors": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5948
    },
    "label": "Purchase"
   }
  ]
 },
 "Kate Spade": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5948
    },
    "label": "Purchase"
   }
  ]
 },
 "Tory Burch": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Brooks Brothers": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5611
    },
    "label": "Purchase"
   }
  ]
 },
 "Men's Wearhouse": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5611
    },
    "label": "Purchase"
   }
  ]
 },
 "Jos. A. Bank": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5611
    },
    "label": "Purchase"
   }
  ]
 },
 "Suitsupply": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5611
    },
    "label": "Purchase"
   }
  ]
 },
 "Burberry": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Louis Vuitton": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5948
    },
    "label": "Purchase"
   }
  ]
 },
 "Gucci": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Chanel": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Hermès": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5948
    },
    "label": "Purchase"
   }
  ]
 },
 "Prada": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Tiffany & Co.": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Cartier": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Kay Jewelers": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Zales": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Jared": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Blue Nile": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Mejuri": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Kendra Scott": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Famous Footwear": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Skechers": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Converse": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Vans": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Journeys": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Rack Room Shoes": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Shoe Carnival": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Hoka": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "On Running": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Brooks Running": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Crocs": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Dr. Martens": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "UGG": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Birkenstock": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "The North Face": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Columbia Sportswear": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Under Armour": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Puma": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Reebok": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Champs Sports": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Finish Line": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "JD Sports": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Big 5 Sporting Goods": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Hibbett": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Dunham's Sports": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Sportsman's Warehouse": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Golf Galaxy": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "PGA Tour Superstore": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Orvis": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "L.L.Bean": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Duluth Trading": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Carhartt": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Yeti": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Arc'teryx": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Rogue Fitness": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5941
    },
    "label": "Purchase"
   }
  ]
 },
 "Ashley": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Rooms To Go": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Bob's Discount Furniture": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Living Spaces": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Raymour & Flanigan": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Ethan Allen": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Mattress Firm": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Sleep Number": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "La-Z-Boy": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Arhaus": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Room & Board": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Design Within Reach": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "CB2": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Sur La Table": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719
    },
    "label": "Purchase"
   }
  ]
 },
 "World Market": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719
    },
    "label": "Purchase"
   }
  ]
 },
 "Floor & Decor": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5713
    },
    "label": "Purchase"
   }
  ]
 },
 "84 Lumber": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5211
    },
    "label": "Purchase"
   }
  ]
 },
 "True Value": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Do it Best": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Sherwin-Williams": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5231
    },
    "label": "Purchase"
   }
  ]
 },
 "Northern Tool": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Spirit Halloween": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999
    },
    "label": "Purchase"
   }
  ]
 },
 "Blick Art Materials": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5970
    },
    "label": "Purchase"
   }
  ]
 },
 "Guitar Center": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5733
    },
    "label": "Purchase"
   }
  ]
 },
 "Books-A-Million": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5942
    },
    "label": "Purchase"
   }
  ]
 },
 "Half Price Books": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5942
    },
    "label": "Purchase"
   }
  ]
 },
 "Build-A-Bear Workshop": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5945
    },
    "label": "Purchase"
   }
  ]
 },
 "Cricket Wireless": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Boost Mobile": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Metro by T-Mobile": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Visible": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Consumer Cellular": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Cox": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4899
    },
    "label": "Purchase"
   }
  ]
 },
 "Optimum": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4899
    },
    "label": "Purchase"
   }
  ]
 },
 "Frontier": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4814
    },
    "label": "Purchase"
   }
  ]
 },
 "Google Fiber": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4899
    },
    "label": "Purchase"
   }
  ]
 },
 "DirecTV": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4899
    },
    "label": "Purchase"
   }
  ]
 },
 "Dish": {
  "conf": "medium",
  "alt": [
   5815,
   5818
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4899
    },
    "label": "Purchase"
   }
  ]
 },
 "USAA": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "Liberty Mutual": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "Farmers Insurance": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "Nationwide": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "Travelers": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "Root Insurance": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 6300
    },
    "label": "Purchase"
   }
  ]
 },
 "GNC": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5499
    },
    "label": "Purchase"
   }
  ]
 },
 "The Vitamin Shoppe": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5499
    },
    "label": "Purchase"
   }
  ]
 },
 "LensCrafters": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8043
    },
    "label": "Purchase"
   }
  ]
 },
 "Pearle Vision": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8043
    },
    "label": "Purchase"
   }
  ]
 },
 "Visionworks": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8043
    },
    "label": "Purchase"
   }
  ]
 },
 "America's Best": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8043
    },
    "label": "Purchase"
   }
  ]
 },
 "Aspen Dental": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8021
    },
    "label": "Purchase"
   }
  ]
 },
 "Bluemercury": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "MAC Cosmetics": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "Lush": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "Kiehl's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "Aesop": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5977
    },
    "label": "Purchase"
   }
  ]
 },
 "Great Clips": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7230
    },
    "label": "Purchase"
   }
  ]
 },
 "Supercuts": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7230
    },
    "label": "Purchase"
   }
  ]
 },
 "Sport Clips": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7230
    },
    "label": "Purchase"
   }
  ]
 },
 "European Wax Center": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7298
    },
    "label": "Purchase"
   }
  ]
 },
 "Drybar": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7230
    },
    "label": "Purchase"
   }
  ]
 },
 "Massage Envy": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7298
    },
    "label": "Purchase"
   }
  ]
 },
 "Hand & Stone": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7298
    },
    "label": "Purchase"
   }
  ]
 },
 "Pep Boys": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5533
    },
    "label": "Purchase"
   }
  ]
 },
 "NAPA Auto Parts": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5533
    },
    "label": "Purchase"
   }
  ]
 },
 "Valvoline Instant Oil Change": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7538
    },
    "label": "Purchase"
   }
  ]
 },
 "Take 5 Oil Change": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7538
    },
    "label": "Purchase"
   }
  ]
 },
 "Meineke": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7538
    },
    "label": "Purchase"
   }
  ]
 },
 "Midas": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7538
    },
    "label": "Purchase"
   }
  ]
 },
 "Les Schwab": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5532
    },
    "label": "Purchase"
   }
  ]
 },
 "Mavis Tires & Brakes": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5532
    },
    "label": "Purchase"
   }
  ]
 },
 "Goodyear Auto Service": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5532
    },
    "label": "Purchase"
   }
  ]
 },
 "Safelite": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7531
    },
    "label": "Purchase"
   }
  ]
 },
 "AAA": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8699
    },
    "label": "Purchase"
   }
  ]
 },
 "Zips Car Wash": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7542
    },
    "label": "Purchase"
   }
  ]
 },
 "Main Event": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7994
    },
    "label": "Purchase"
   }
  ]
 },
 "Round1": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7994
    },
    "label": "Purchase"
   }
  ]
 },
 "Sky Zone": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7999
    },
    "label": "Purchase"
   }
  ]
 },
 "Urban Air": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7999
    },
    "label": "Purchase"
   }
  ]
 },
 "Cedar Point": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Knott's Berry Farm": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Busch Gardens": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Legoland": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Hersheypark": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Dollywood": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Kings Island": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Disneyland Resort": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Universal Studios Hollywood": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7996
    },
    "label": "Purchase"
   }
  ]
 },
 "Marcus Theatres": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "Harkins Theatres": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "Studio Movie Grill": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "Cinépolis": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7832
    },
    "label": "Purchase"
   }
  ]
 },
 "GolfNow": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7992
    },
    "label": "Purchase"
   }
  ]
 },
 "24 Hour Fitness": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Gold's Gym": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Anytime Fitness": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "YMCA": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8641
    },
    "label": "Purchase"
   }
  ]
 },
 "Pure Barre": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "F45 Training": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Barry's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Club Pilates": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "CorePower Yoga": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Solidcore": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "Blink Fitness": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "EoS Fitness": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "H&R Block": {
  "conf": "medium",
  "alt": [
   9311
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7276
    },
    "label": "Purchase"
   }
  ]
 },
 "Jackson Hewitt": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7276
    },
    "label": "Purchase"
   }
  ]
 },
 "TaxAct": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7276
    },
    "label": "Purchase"
   }
  ]
 },
 "FreeTaxUSA": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7276
    },
    "label": "Purchase"
   }
  ]
 },
 "LegalZoom": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8111
    },
    "label": "Purchase"
   }
  ]
 },
 "Care.com": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7299
    },
    "label": "Purchase"
   }
  ]
 },
 "Thumbtack": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7299
    },
    "label": "Purchase"
   }
  ]
 },
 "Angi": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7299
    },
    "label": "Purchase"
   }
  ]
 },
 "TaskRabbit": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7299
    },
    "label": "Purchase"
   }
  ]
 },
 "Wag!": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7299
    },
    "label": "Purchase"
   }
  ]
 },
 "Extra Space Storage": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4225
    },
    "label": "Purchase"
   }
  ]
 },
 "CubeSmart": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4225
    },
    "label": "Purchase"
   }
  ]
 },
 "PODS": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4214
    },
    "label": "Purchase"
   }
  ]
 },
 "Penske Truck Rental": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7513
    },
    "label": "Purchase"
   }
  ]
 },
 "Budget Truck Rental": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7513
    },
    "label": "Purchase"
   }
  ]
 },
 "DHL": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 4215
    },
    "label": "Purchase"
   }
  ]
 },
 "Goodwill": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5931
    },
    "label": "Purchase"
   }
  ]
 },
 "Savers": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5931
    },
    "label": "Purchase"
   }
  ]
 },
 "Plato's Closet": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5931
    },
    "label": "Purchase"
   }
  ]
 },
 "ABC Fine Wine & Spirits": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5921
    },
    "label": "Purchase"
   }
  ]
 },
 "Binny's Beverage Depot": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5921
    },
    "label": "Purchase"
   }
  ]
 },
 "Godiva": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5441
    },
    "label": "Purchase"
   }
  ]
 },
 "See's Candies": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5441
    },
    "label": "Purchase"
   }
  ]
 },
 "Lindt": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5441
    },
    "label": "Purchase"
   }
  ]
 },
 "Ghirardelli": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5441
    },
    "label": "Purchase"
   }
  ]
 },
 "Rocky Mountain Chocolate Factory": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5441
    },
    "label": "Purchase"
   }
  ]
 },
 "Dylan's Candy Bar": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5441
    },
    "label": "Purchase"
   }
  ]
 },
 "Pet Supplies Plus": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5995
    },
    "label": "Purchase"
   }
  ]
 },
 "Carter's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5641
    },
    "label": "Purchase"
   }
  ]
 },
 "The Children's Place": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5641
    },
    "label": "Purchase"
   }
  ]
 },
 "Janie and Jack": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5641
    },
    "label": "Purchase"
   }
  ]
 },
 "Rural King": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Atwoods": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Bomgaars": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Blain's Farm & Fleet": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Fleet Farm": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5251
    },
    "label": "Purchase"
   }
  ]
 },
 "Camping World": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5561
    },
    "label": "Purchase"
   }
  ]
 },
 "West Marine": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5551
    },
    "label": "Purchase"
   }
  ]
 },
 "Altar'd State": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Buckle": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Tilly's": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5651
    },
    "label": "Purchase"
   }
  ]
 },
 "Cato": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Maurices": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5621
    },
    "label": "Purchase"
   }
  ]
 },
 "Soma": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5631
    },
    "label": "Purchase"
   }
  ]
 },
 "Aerie": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5631
    },
    "label": "Purchase"
   }
  ]
 },
 "Savage X Fenty": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5631
    },
    "label": "Purchase"
   }
  ]
 },
 "Spanx": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5631
    },
    "label": "Purchase"
   }
  ]
 },
 "Johnston & Murphy": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Allen Edmonds": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Clarks": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Steve Madden": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Aldo": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Cole Haan": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Timberland": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Teva": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5661
    },
    "label": "Purchase"
   }
  ]
 },
 "Sunglass Hut": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999
    },
    "label": "Purchase"
   }
  ]
 },
 "Ray-Ban": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999
    },
    "label": "Purchase"
   }
  ]
 },
 "Oakley": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999
    },
    "label": "Purchase"
   }
  ]
 },
 "Swarovski": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Fossil": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Brilliant Earth": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Helzberg Diamonds": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5944
    },
    "label": "Purchase"
   }
  ]
 },
 "Hallmark": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5947
    },
    "label": "Purchase"
   }
  ]
 },
 "Yankee Candle": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999
    },
    "label": "Purchase"
   }
  ]
 },
 "Pottery Barn Kids": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Serena & Lily": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5712
    },
    "label": "Purchase"
   }
  ]
 },
 "Lamps Plus": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5719
    },
    "label": "Purchase"
   }
  ]
 },
 "Batteries Plus": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5065
    },
    "label": "Purchase"
   }
  ]
 },
 "uBreakiFix": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7622
    },
    "label": "Purchase"
   }
  ]
 },
 "Kumon": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299
    },
    "label": "Purchase"
   }
  ]
 },
 "Sylvan Learning": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299
    },
    "label": "Purchase"
   }
  ]
 },
 "Mathnasium": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8299
    },
    "label": "Purchase"
   }
  ]
 },
 "Goldfish Swim School": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "The Little Gym": {
  "conf": "medium",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 7997
    },
    "label": "Purchase"
   }
  ]
 },
 "KinderCare": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8351
    },
    "label": "Purchase"
   }
  ]
 },
 "Bright Horizons": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8351
    },
    "label": "Purchase"
   }
  ]
 },
 "Rocket Lawyer": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8111
    },
    "label": "Purchase"
   }
  ]
 },
 "Zola": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 5999
    },
    "label": "Purchase"
   }
  ]
 },
 "St. Jude": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "UNICEF USA": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "Salvation Army": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "Feeding America": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "ASPCA": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "Doctors Without Borders": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "Wikimedia Foundation": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "NPR": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 },
 "PBS": {
  "conf": "low",
  "alt": [
   5999
  ],
  "ways": [
   {
    "p": 1,
    "charge": {
     "mcc": 8398
    },
    "label": "Purchase"
   }
  ]
 }
};
