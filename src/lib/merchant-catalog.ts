import type { Category } from "./catalog";

/**
 * Brands and stores people pay at, by how card companies usually code them.
 * One string per place: "Name|alias|alias". These have no special rules, so
 * they follow their kind of place. Stores with special coding (Costco, Target,
 * Walmart, delivery apps) live in merchants.ts with a note.
 *
 * Brand names like Sony or Canon mean the brand's own store or website. Bought
 * at Best Buy or Amazon, the purchase codes as that store instead.
 */
export const CATALOG: Record<Category, string[]> = {
  dining: [
    "Carl's Jr.|carls jr", "Hardee's|hardees", "White Castle", "Checkers|rally's|rallys", "Steak 'n Shake|steak n shake",
    "Freddy's|freddys", "Smashburger", "Habit Burger|the habit", "Fatburger", "Red Robin",
    "Zaxby's|zaxbys", "Bojangles", "Church's Chicken|churchs", "Slim Chicken's|slim chickens", "Dave's Hot Chicken|daves hot chicken",
    "Little Caesars", "Papa Murphy's|papa murphys", "Marco's Pizza|marcos", "Blaze Pizza", "MOD Pizza", "Round Table Pizza", "Sbarro", "California Pizza Kitchen|cpk",
    "Moe's Southwest Grill|moes", "Taco Cabana", "Taco John's|taco johns", "Rubio's|rubios", "On The Border", "Chuy's|chuys", "Torchy's Tacos|torchys",
    "Potbelly", "Jason's Deli|jasons deli", "McAlister's Deli|mcalisters", "Schlotzsky's|schlotzskys", "Which Wich", 
    "Chopt", "Just Salad", "Tropical Smoothie Cafe", "Pressed Juicery", "Joe & the Juice|joe and the juice",
    "Pret A Manger|pret", "Au Bon Pain", "Corner Bakery", "Einstein Bros Bagels|einstein bagels", "Bruegger's|brueggers", "Auntie Anne's|auntie annes", "Cinnabon", "Wetzel's Pretzels|wetzels",
    "Baskin-Robbins|baskin robbins", "Cold Stone Creamery|cold stone", "Ben & Jerry's|ben and jerrys", "Menchie's|menchies", "Yogurtland", "Insomnia Cookies", "Nothing Bundt Cakes",
    "Caribou Coffee", "Coffee Bean & Tea Leaf|coffee bean", "Philz Coffee|philz", "Black Rifle Coffee", "Scooter's Coffee|scooters", "Biggby Coffee", "La Colombe", "Intelligentsia", "Stumptown", "Gong Cha", "Kung Fu Tea", "Boba Guys", "Teavana",
    "Outback", "LongHorn Steakhouse|longhorn", "Ruth's Chris|ruths chris", "Morton's|mortons", "The Capital Grille|capital grille", "Fogo de Chao|fogo", "Texas de Brazil", "Saltgrass Steakhouse",
    "TGI Fridays|fridays", "Ruby Tuesday", "Bob Evans", "Perkins", "First Watch", "Another Broken Egg", "Snooze", "Black Bear Diner", "Village Inn",
    "BJ's Restaurant|bjs restaurant", "Yard House", "Twin Peaks", "Hooters", "Dave & Buster's|dave and busters", "Chuck E. Cheese|chuck e cheese", "Topgolf",
    "Benihana", "P.F. Chang's China Bistro", "Pei Wei", "Panda Inn", "Nobu", "Kura Sushi", "Sushi Roku", "Din Tai Fung", "Ippudo", "Ichiran", 
    "Maggiano's|maggianos", "Carrabba's|carrabbas", "Buca di Beppo", "Bonefish Grill", "Red Lobster Seafood", "Bubba Gump", "Joe's Crab Shack|joes crab shack", "Legal Sea Foods",
    "Seasons 52", "Eddie V's|eddie vs", "Cheddar's|cheddars", "Logan's Roadhouse|logans", "Golden Corral", 
    "Wingstop Wings", "Pollo Tropical", "Pollo Campero", "Nando's|nandos", "Portillo's|portillos", "Culver's Butterburgers", "Steak Escape", "Charleys Philly Steaks|charleys",
    "Seamless", "ezCater", "Toast Tab", "OpenTable", "Resy", "Tock",
  ],
  groceries: [
    "Food City", "Ingles", "Piggly Wiggly", "Save A Lot", "Grocery Outlet", "Stater Bros|stater brothers", "Raley's|raleys", "Bristol Farms", "Gelson's|gelsons", "Erewhon",
    "Fairway Market|fairway", "Key Food", "C-Town|ctown", "Gristedes", "D'Agostino|dagostino", "Morton Williams", "Jewel-Osco|jewel osco|jewel", "Mariano's|marianos", "Pick 'n Save|pick n save",
    "Fry's Food|frys food", "King Soopers", "Smith's|smiths", "Dillons", "QFC", "Giant Eagle", "Giant Food", "Martin's|martins", "Hannaford",
    "Price Chopper", "Market Basket", "Big Y", "Tops Markets|tops", "Weis Markets|weis", "ACME Markets|acme", "Shaw's|shaws", "Star Market", "Tom Thumb", "Randalls", 
    "Natural Grocers", "Earth Fare", "New Seasons", "PCC Markets", "Mother's Market", "Lazy Acres", "Central Market", "Fiesta Mart", "El Super", "Vallarta Supermarkets|vallarta",
    "Northgate Market", "Cardenas", "Patel Brothers", "Mitsuwa", "Uwajimaya", "Seafood City", "Hmart|h mart", "Zion Market", "Lotte Plaza",
    "FreshDirect|fresh direct", "Thrive Market", "Misfits Market", "Imperfect Foods", "Shipt", "Gopuff|go puff", "Weee!|weee", "Boxed",
  ],
  gas: [
    "Gulf", "Texaco", "Conoco", "Sinclair", "Holiday Stationstores|holiday gas", "Kwik Trip", "Kum & Go|kum and go", "Maverik", "Love's|loves travel stop", "Pilot Flying J|pilot|flying j",
    "TA Petro|travelcenters|petro", "RaceTrac", "RaceWay", "Murphy USA|murphy express", "Thorntons", "GetGo", "Royal Farms", "Cumberland Farms", "Stewart's Shops|stewarts", 
    "Kroger Fuel", "Safeway Fuel", "Sam's Club Gas|sams gas", "BJ's Gas|bjs gas", "Shell Recharge", "Electrify America", "ChargePoint", "EVgo", "Tesla Supercharger",
  ],
  superstore: [],
  wholesale: [],
  drugstore: ["Duane Reade", "Bartell Drugs|bartell", "Kinney Drugs", "GoodRx", "Capsule Pharmacy|capsule", "Amazon Pharmacy", "Hims|hers", "Ro|roman"],
  online: [
    "Newegg", "B&H Photo|bh photo|b and h", "Adorama", "Crutchfield", "Zappos", "ASOS", "Farfetch", "SSENSE", "Net-a-Porter|net a porter", "Revolve", "Fashion Nova", "Boohoo", "PrettyLittleThing|pretty little thing",
    "Overstock", "AliExpress|ali express", "Wish", "Poshmark", "Depop", "Mercari", "StockX", "GOAT", "Grailed", "The RealReal|realreal", "ThredUp", "Vinted",
    "Rakuten", "Groupon", "1-800-Flowers|1800flowers", "Shutterfly", "Redbubble", "Teespring",
    "Woot", "Zulily", "QVC", "HSN", "Build.com|build com", "Backcountry", "Moosejaw", "Steepandcheap",
  ],
  streaming: [
    "Hulu", "ESPN+|espn plus", "Sling TV|sling", "fuboTV|fubo", "Philo", "DirecTV Stream|directv", "Discovery+|discovery plus", "Starz", "Showtime", "BritBox", "Acorn TV", "Shudder", "Mubi", "Criterion Channel",
    "Pandora", "Tidal", "Deezer", "SoundCloud", "Amazon Music", "YouTube Music", "Audible", "Kindle Unlimited", "Scribd", "Twitch", "Patreon", 
    "Xbox Game Pass|game pass", "PlayStation Plus|ps plus", "Nintendo Switch Online", "EA Play", "Ubisoft+|ubisoft plus", "Apple Arcade", "Apple One", "iCloud", "Google One", "Dropbox", "Microsoft 365|office 365", "Adobe|creative cloud",
    "ChatGPT|openai", "Claude|anthropic", "Midjourney", "Canva", "Notion", "Duolingo", "Headspace", "Calm", "Strava", "Peloton App",
  ],
  transit: [
    "Via", "Curb", "Yellow Cab|taxi", "Revel", "Bolt", "Grab", "Didi", "Ola", "Free Now",
    "BART", "Caltrain", "Metro-North|metro north", "LIRR|long island rail road", "NJ Transit|njtransit", "SEPTA", "MBTA|the t", "CTA|ventra", "WMATA|dc metro|smartrip", "LA Metro|tap card", "MARTA", "TriMet", "King County Metro|orca", "Clipper",
    "Greyhound", "Megabus", "FlixBus|flix bus", "Peter Pan Bus", "Brightline", "Eurostar", "Trainline",
    "SpotHero", "ParkMobile", "PayByPhone", "LAZ Parking", "SP+ Parking|sp plus", "ParkWhiz", "E-ZPass|ezpass", "SunPass", "FasTrak", "TxTag", "I-PASS|ipass",
    "Divvy", "Bay Wheels", "Capital Bikeshare", "Spin", "Veo", "Zipcar", "Getaround", "Turo",
  ],
  travel: [
    "Delta Air Lines", "United Airlines", "Hawaiian Airlines", "Allegiant", "Sun Country", "Breeze Airways|breeze", "Avelo", "Air Canada", "WestJet", "Aeromexico", "Volaris", "Copa Airlines|copa",
    "British Airways", "Virgin Atlantic", "Lufthansa", "Air France", "KLM", "Iberia", "Aer Lingus", "Swiss", "Turkish Airlines", "Emirates", "Qatar Airways", "Etihad", "Singapore Airlines", "Cathay Pacific", "Japan Airlines|jal", "ANA|all nippon", "Korean Air", "Qantas", "Air New Zealand", "Ryanair", "easyJet", "Norse",
    "Hilton Hotels", "Marriott Bonvoy", "Hyatt Hotels", "Wyndham", "Choice Hotels", "Best Western", "Radisson", "Accor", "Four Seasons", "Ritz-Carlton|ritz carlton", "St. Regis|st regis", "W Hotels", "Westin", "Sheraton", "Hampton Inn", "Embassy Suites", "DoubleTree", "Courtyard", "Residence Inn", "Fairfield Inn", "Holiday Inn Express", "Kimpton", "La Quinta", "Motel 6", "Red Roof Inn", "Super 8", "Days Inn", "Extended Stay America", "Hostelworld", "MGM Resorts|mgm", "Caesars|caesars palace", "Wynn", "Venetian", "Disney World|walt disney world", "Disneyland", "Universal Studios|universal orlando", "Six Flags", "Cedar Point",
    "National Car Rental|national", "Alamo", "Budget", "Thrifty", "Dollar Rent A Car", "Sixt", "Fox Rent A Car",
    "Priceline", "Orbitz", "Travelocity", "Hopper", "Trip.com|trip com", "Agoda", "Google Flights", "Chase Travel", "Amex Travel", "Capital One Travel", "Airbnb Experiences",
    "Norwegian Cruise Line|ncl", "Princess Cruises", "Celebrity Cruises", "Holland America", "MSC Cruises", "Virgin Voyages", "Disney Cruise Line",
    "Global Entry", "TSA PreCheck", "CLEAR", "Priority Pass",
  ],
  other: [
    // Electronics brands and stores
    "Sony|sony store|playstation direct", "Canon", "Nikon", "Fujifilm|fuji", "Panasonic", "LG|lg electronics", "Samsung", "Nvidia", "AMD", "Intel", "Dell", "HP|hewlett packard", "Lenovo", "Microsoft Store|microsoft", "Google Store|google pixel", "Asus", "Acer", "Razer", "Logitech", "Corsair", "Alienware", "MSI",
    "Bose", "Sonos", "JBL", "Beats", "Sennheiser", "Bang & Olufsen|bang and olufsen", "Skullcandy", "Dyson", "iRobot|roomba", "Ring", "Nest", "Arlo", "GoPro", "DJI", "Garmin", "Fitbit", "Oura", "Whoop", "Peloton", "Tonal", "Theragun|therabody",
    "Nintendo", "PlayStation", "Xbox", "Steam|valve", "Epic Games", "Riot Games", "Roblox", "Fortnite", "Meta Quest|oculus", "Tesla", "Rivian", "OnePlus", "Motorola",
    "Micro Center|microcenter", "RadioShack", "Verizon Store", "AT&T Store", "Cricket Wireless", "Mint Mobile", "Visible", "Google Fi", "Boost Mobile", "Spectrum", "Cox", "Optimum", "Frontier", "Starlink",
    // Department stores and clothing
    "Kohl's|kohls", "JCPenney|jcpenney|jc penney", "Dillard's|dillards", "Bloomingdale's|bloomingdales", "Saks Fifth Avenue|saks", "Neiman Marcus", "Belk", "Burlington", "HomeGoods|home goods", "Nordstrom Rack", "Saks Off 5th", "Century 21",
    "Banana Republic", "J.Crew|j crew", "Madewell", "Abercrombie & Fitch|abercrombie", "Hollister", "American Eagle|aerie", "Aeropostale", "Express", "Forever 21", "Urban Outfitters", "Anthropologie", "Free People", "Everlane", "Aritzia", "Reformation", "Alo Yoga|alo", "Vuori", "Athleta", "Fabletics", "Gymshark",
    "Nike Store", "Puma", "Under Armour", "New Balance", "Reebok", "Converse", "Vans", "Skechers", "Asics", "Hoka", "On Running|on cloud", "Brooks", "Salomon", "Crocs", "UGG", "Birkenstock", "Dr. Martens|doc martens", "Timberland", "Clarks", "Steve Madden", "DSW", "Famous Footwear", "Journeys", "Finish Line", "JD Sports",
    "Levi's|levis", "Ralph Lauren|polo", "Tommy Hilfiger", "Calvin Klein", "Michael Kors", "Coach", "Kate Spade", "Tory Burch", "Lacoste", "Hugo Boss|boss", "Brooks Brothers", "Men's Wearhouse|mens wearhouse", "Jos. A. Bank|jos a bank", "Bonobos", "Patagonia", "The North Face|north face", "Columbia", "Arc'teryx|arcteryx", "Canada Goose", "Carhartt",
    "Gucci", "Louis Vuitton", "Chanel", "Prada", "Hermès|hermes", "Dior", "Balenciaga", "Burberry", "Versace", "Fendi", "Saint Laurent|ysl", "Cartier", "Tiffany & Co.|tiffany", "Rolex", "Omega", "Pandora Jewelry", "Kay Jewelers|kay", "Zales", "Jared", "Swarovski",
    "Victoria's Secret|victorias secret", "Bath & Body Works|bath and body works", "Lush", "Glossier", "MAC Cosmetics|mac", "Fenty Beauty|fenty", "Charlotte Tilbury", "Benefit Cosmetics", "Kiehl's|kiehls", "Aesop", "Le Labo", "Sally Beauty", "Great Clips", "Supercuts", "Sport Clips", "European Wax Center",
    "Claire's|claires", "Torrid", "Lane Bryant", "Old Navy Store", "Gap Factory", "Banana Republic Factory", "Carter's|carters", "The Children's Place|childrens place", "Janie and Jack",
    // Home, hardware and furniture
    "Ace Hardware|ace", "True Value", "Menards", "Harbor Freight", "Tractor Supply", "Northern Tool", "Sherwin-Williams|sherwin williams", "Benjamin Moore", "Floor & Decor|floor and decor", "Lumber Liquidators|ll flooring",
    "Pottery Barn", "West Elm", "Williams-Sonoma|williams sonoma", "Crate & Barrel|crate and barrel", "CB2", "Restoration Hardware|rh", "Ashley Furniture|ashley", "Rooms To Go", "Bob's Discount Furniture|bobs furniture", "Living Spaces", "Article", "Burrow", "Joybird", "La-Z-Boy|lazboy", "Mattress Firm", "Casper", "Purple", "Tempur-Pedic|tempurpedic", "Sleep Number",
    "Container Store|the container store", "Kirkland's|kirklands", "At Home", "Pier 1", "World Market|cost plus world market", "HomeSense", "Tuesday Morning", "Big Lots", "Ollie's|ollies", "Five Below", "Dollar Tree", "Dollar General", "Family Dollar", "99 Cents Only",
    "Joann|joann fabrics", "Blick Art Materials|blick", "Party City", "Spirit Halloween", "Yankee Candle",
    // Sports, outdoors and hobbies
    "Academy Sports|academy", "Big 5 Sporting Goods|big 5", "Bass Pro Shops|bass pro", "Cabela's|cabelas", "Scheels", "Golf Galaxy", "PGA Tour Superstore", "Decathlon", "Play It Again Sports", "Trek Bikes|trek", "Specialized", "Cannondale",
    "Guitar Center", "Sam Ash", "Sweetwater", "Games Workshop|warhammer", "LEGO|lego store", "Build-A-Bear|build a bear", "Toys R Us|toysrus", "FAO Schwarz", "Hamleys",
    // Books, office and entertainment
    "Books-A-Million|books a million", "Half Price Books", "Powell's Books|powells", "Office Depot", "OfficeMax", "FedEx Office|fedex", "UPS Store|the ups store", "USPS|post office", "DHL",
    "Cinemark", "Alamo Drafthouse", "Fandango", "Live Nation", "SeatGeek", "Vivid Seats", "Eventbrite", "Bowlero", "Main Event", "Round1|round 1", "iFly", "Sky Zone",
    // Pets, health and services
    "Pet Supplies Plus", "Petland", "Banfield", "VCA Animal Hospital|vca", "BarkBox", "Rover", "Wag",
    "LensCrafters", "Warby Parker", "Pearle Vision", "America's Best|americas best contacts", "1-800 Contacts|1800 contacts", "Zenni",
    "24 Hour Fitness", "LA Fitness", "Gold's Gym|golds gym", "Anytime Fitness", "Crunch Fitness|crunch", "Orangetheory", "F45", "SoulCycle", "Barry's|barrys", "CorePower Yoga|corepower", "ClassPass", "YMCA",
    "Jiffy Lube", "Valvoline", "Firestone", "Discount Tire", "Les Schwab", "Pep Boys", "AutoZone", "O'Reilly Auto Parts|oreilly", "Advance Auto Parts|advance auto", "NAPA Auto Parts|napa", "Midas", "Meineke", "Mister Car Wash", "CarMax", "Carvana",
    "Geico", "State Farm", "Progressive", "Allstate", "Lemonade", "PG&E|pge", "Con Edison|coned", "Duke Energy", "Xfinity Mobile", "Venmo", "PayPal", "Cash App|cashapp", "Zelle", "Apple Pay Cash",
    "H&R Block|hr block", "TurboTax|intuit", "LegalZoom", "Care.com|care com", "TaskRabbit", "Thumbtack", "Angi|angies list", "Handy", 
  ],
};

/** Words in a store's name that hint at what kind of place it is. */
const HINTS: [Category, RegExp][] = [
  ["dining", /\b(cafe|caf|coffee|espresso|tea|boba|bakery|bagel|donut|doughnut|pizza|pizzeria|burger|burgers|grill|bbq|barbecue|taco|taqueria|tacos|sushi|ramen|pho|noodle|noodles|thai|kitchen|diner|bistro|brasserie|steakhouse|steak|wings|chicken|deli|sandwich|subs|bar|pub|tavern|brewery|brewing|cantina|eatery|restaurant|trattoria|osteria|creamery|ice cream|gelato|juice|smoothie|food truck|dumpling|bao|kebab|shawarma|gyro|curry|tandoori|biryani|poke|crepe|waffle|pancake)\b/],
  ["groceries", /\b(market|grocer|grocery|groceries|supermarket|foods|mercado|bodega|butcher|farmers market|fish market|produce|organic)\b/],
  ["gas", /\b(gas|fuel|petro|petroleum|oil|gasoline|charging|ev charging|truck stop|travel center)\b/],
  ["drugstore", /\b(pharmacy|pharma|drug|drugs|apothecary|chemist|rx)\b/],
  ["travel", /\b(hotel|inn|motel|resort|suites|lodge|hostel|airlines|airline|airways|air|airport|cruise|cruises|vacation|travel|tours|rental car|car rental)\b/],
  ["transit", /\b(taxi|cab|parking|garage|toll|tolls|transit|metro|rail|railway|train|bus|shuttle|ferry|bike share|scooter)\b/],
  ["streaming", /\b(streaming|tv plus|plus subscription|music|radio|podcast|subscription|membership app)\b/],
  ["online", /(\.com|\.co|\.io|\.shop)\b|\b(online|website|app store)\b/],
];

/** Best guess at the kind of place from its name. Defaults to everything else. */
export function guessCategory(name: string): Category {
  const s = name.toLowerCase();
  for (const [c, re] of HINTS) if (re.test(s)) return c;
  return "other";
}
