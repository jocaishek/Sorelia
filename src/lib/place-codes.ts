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
 }
};
