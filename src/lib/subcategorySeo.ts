export interface SubcategorySeoEntry {
  category: string;
  parentSubcategory: string | null;
  subcategory: string;
  h1: string;
  p1: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  path: string;
  parentCategoryPath: string;
  legacyMenuPath: string;
  localKeywordExample: string;
}

export const SUBCATEGORY_SEO_LIST: SubcategorySeoEntry[] = [
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Cars & Trucks",
    "h1": "Used Cars & Trucks for Sale in Canada",
    "p1": "Compare the odometer reading with the service history and ask when the brakes were last replaced.",
    "metaTitle": "Used Cars & Trucks for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse used cars & trucks for sale in Canada, including used sedans and cars for sale by owner. Check local listings on HitAds.ca.",
    "primaryKeyword": "used cars & trucks for sale in Canada",
    "relatedKeywords": [
      "used sedans",
      "cars for sale by owner"
    ],
    "path": "/vehicles/cars-trucks",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Cars%20%26%20Trucks",
    "localKeywordExample": "used sedans in Toronto"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "SUVs",
    "h1": "Used SUVs for Sale in Canada",
    "p1": "Check how much cargo space remains behind the third row and whether winter tires come with the vehicle.",
    "metaTitle": "Used SUVs for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore used SUVs for sale in Canada, including AWD crossovers and seven-seat SUVs. Check local listings on HitAds.ca.",
    "primaryKeyword": "used SUVs for sale in Canada",
    "relatedKeywords": [
      "AWD crossovers",
      "seven-seat SUVs"
    ],
    "path": "/vehicles/suvs",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=SUVs",
    "localKeywordExample": "AWD crossovers in Vancouver"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Pickup Trucks",
    "h1": "Used Pickup Trucks for Sale in Canada",
    "p1": "Match the bed length and cab layout to your workday. Check the payload rating for the exact trim.",
    "metaTitle": "Used Pickup Trucks for Sale in Canada | HitAds.ca",
    "metaDescription": "Find used pickup trucks for sale in Canada, including 4x4 pickups and crew cab trucks. Check local listings on HitAds.ca.",
    "primaryKeyword": "used pickup trucks for sale in Canada",
    "relatedKeywords": [
      "4x4 pickups",
      "crew cab trucks"
    ],
    "path": "/vehicles/pickup-trucks",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Pickup%20Trucks",
    "localKeywordExample": "4x4 pickups in Calgary"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Vans",
    "h1": "Used Vans for Sale in Canada",
    "p1": "Look for sliding doors and removable seats for family trips, or measure the load floor for your tools.",
    "metaTitle": "Used Vans for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare used vans for sale in Canada, including cargo vans and family minivans. Check local listings on HitAds.ca.",
    "primaryKeyword": "used vans for sale in Canada",
    "relatedKeywords": [
      "cargo vans",
      "family minivans"
    ],
    "path": "/vehicles/vans",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Vans",
    "localKeywordExample": "cargo vans in Edmonton"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Commercial Vehicles",
    "h1": "Commercial Vehicles for Sale in Canada",
    "p1": "Compare body length and load capacity. Ask fleet sellers for service records and liftgate details.",
    "metaTitle": "Commercial Vehicles for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse commercial vehicles for sale in Canada, including box trucks and delivery vehicles. Check local listings on HitAds.ca.",
    "primaryKeyword": "commercial vehicles for sale in Canada",
    "relatedKeywords": [
      "box trucks",
      "delivery vehicles"
    ],
    "path": "/vehicles/commercial-vehicles",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Commercial%20Vehicles",
    "localKeywordExample": "box trucks in Brampton"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Auto Parts",
    "h1": "Used Auto Parts for Sale in Canada",
    "p1": "Have the year, make and model handy. Match the part number and mounting points before arranging pickup.",
    "metaTitle": "Used Auto Parts for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore used auto parts for sale in Canada, including replacement engines and car body panels. Check local listings on HitAds.ca.",
    "primaryKeyword": "used auto parts for sale in Canada",
    "relatedKeywords": [
      "replacement engines",
      "car body panels"
    ],
    "path": "/vehicles/auto-parts",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Auto%20Parts",
    "localKeywordExample": "replacement engines in Ottawa"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Tires & Rims",
    "h1": "Tires & Rims for Sale in Canada",
    "p1": "Match tire size and bolt pattern to your vehicle. Ask for tread depth and photos of each rim.",
    "metaTitle": "Tires & Rims for Sale in Canada | HitAds.ca",
    "metaDescription": "Find tires & rims for sale in Canada, including winter tires and alloy wheels. Check local listings on HitAds.ca.",
    "primaryKeyword": "tires & rims for sale in Canada",
    "relatedKeywords": [
      "winter tires",
      "alloy wheels"
    ],
    "path": "/vehicles/tires-rims",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Tires%20%26%20Rims",
    "localKeywordExample": "winter tires in Mississauga"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Motorcycles",
    "h1": "Used Motorcycles for Sale in Canada",
    "p1": "Consider seat height and riding position, then ask about tire age, maintenance and any modifications.",
    "metaTitle": "Used Motorcycles for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare used motorcycles for sale in Canada, including touring bikes and sport motorcycles. Check local listings on HitAds.ca.",
    "primaryKeyword": "used motorcycles for sale in Canada",
    "relatedKeywords": [
      "touring bikes",
      "sport motorcycles"
    ],
    "path": "/vehicles/motorcycles",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Motorcycles",
    "localKeywordExample": "touring bikes in Winnipeg"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "ATVs",
    "h1": "Used ATVs for Sale in Canada",
    "p1": "Compare engine hours and drivetrain options. Ask whether the winch, plow or storage box is included.",
    "metaTitle": "Used ATVs for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse used ATVs for sale in Canada, including utility quads and 4x4 ATVs. Check local listings on HitAds.ca.",
    "primaryKeyword": "used ATVs for sale in Canada",
    "relatedKeywords": [
      "utility quads",
      "4x4 ATVs"
    ],
    "path": "/vehicles/atvs",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=ATVs",
    "localKeywordExample": "utility quads in Halifax"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Boats",
    "h1": "Used Boats for Sale in Canada",
    "p1": "Check the hull length and motor hours. Confirm whether the asking price includes a trailer and cover.",
    "metaTitle": "Used Boats for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore used boats for sale in Canada, including fishing boats and pontoon boats. Check local listings on HitAds.ca.",
    "primaryKeyword": "used boats for sale in Canada",
    "relatedKeywords": [
      "fishing boats",
      "pontoon boats"
    ],
    "path": "/vehicles/boats",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Boats",
    "localKeywordExample": "fishing boats in Hamilton"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "RVs",
    "h1": "Used RVs for Sale in Canada",
    "p1": "Look at the sleeping layout and storage, then ask about roof repairs and winter storage history.",
    "metaTitle": "Used RVs for Sale in Canada | HitAds.ca",
    "metaDescription": "Find used RVs for sale in Canada, including motorhomes and camper vans. Check local listings on HitAds.ca.",
    "primaryKeyword": "used RVs for sale in Canada",
    "relatedKeywords": [
      "motorhomes",
      "camper vans"
    ],
    "path": "/vehicles/rvs",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=RVs",
    "localKeywordExample": "motorhomes in Toronto"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Trailers",
    "h1": "Trailers for Sale in Canada",
    "p1": "Measure the deck and rear opening against your load. Check the hitch type and axle ratings.",
    "metaTitle": "Trailers for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare trailers for sale in Canada, including utility trailers and enclosed trailers. Check local listings on HitAds.ca.",
    "primaryKeyword": "trailers for sale in Canada",
    "relatedKeywords": [
      "utility trailers",
      "enclosed trailers"
    ],
    "path": "/vehicles/trailers",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Trailers",
    "localKeywordExample": "utility trailers in Vancouver"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Heavy Equipment",
    "h1": "Used Heavy Equipment for Sale in Canada",
    "p1": "Compare operating hours, hydraulic service records and attachments. Ask about transport to your worksite.",
    "metaTitle": "Used Heavy Equipment for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse used heavy equipment for sale in Canada, including excavators and skid steers. Check local listings on HitAds.ca.",
    "primaryKeyword": "used heavy equipment for sale in Canada",
    "relatedKeywords": [
      "excavators",
      "skid steers"
    ],
    "path": "/vehicles/heavy-equipment",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Heavy%20Equipment",
    "localKeywordExample": "excavators in Calgary"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Vehicle Services",
    "h1": "Vehicle Maintenance Services in Canada",
    "p1": "Describe the vehicle and the work you need. Ask which diagnostic checks and parts the estimate covers.",
    "metaTitle": "Vehicle Maintenance Services in Canada | HitAds.ca",
    "metaDescription": "Explore vehicle maintenance services in Canada, including mobile mechanics and vehicle inspections. Check local listings on HitAds.ca.",
    "primaryKeyword": "vehicle maintenance services in Canada",
    "relatedKeywords": [
      "mobile mechanics",
      "vehicle inspections"
    ],
    "path": "/vehicles/vehicle-services",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Vehicle%20Services",
    "localKeywordExample": "mobile mechanics in Edmonton"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Classic Cars",
    "h1": "Classic Cars for Sale in Canada",
    "p1": "Request photos of the underbody and interior. Find out which components are original and what has been restored.",
    "metaTitle": "Classic Cars for Sale in Canada | HitAds.ca",
    "metaDescription": "Find classic cars for sale in Canada, including vintage cars and restoration projects. Check local listings on HitAds.ca.",
    "primaryKeyword": "classic cars for sale in Canada",
    "relatedKeywords": [
      "vintage cars",
      "restoration projects"
    ],
    "path": "/vehicles/classic-cars",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Classic%20Cars",
    "localKeywordExample": "vintage cars in Brampton"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Salvage Vehicles",
    "h1": "Salvage Vehicles for Sale in Canada",
    "p1": "Review the damage photos and ownership documents. Confirm what can be collected and whether towing is required.",
    "metaTitle": "Salvage Vehicles for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare salvage vehicles for sale in Canada, including parts cars and damaged vehicles. Check local listings on HitAds.ca.",
    "primaryKeyword": "salvage vehicles for sale in Canada",
    "relatedKeywords": [
      "parts cars",
      "damaged vehicles"
    ],
    "path": "/vehicles/salvage-vehicles",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Salvage%20Vehicles",
    "localKeywordExample": "parts cars in Ottawa"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Snowmobiles",
    "h1": "Used Snowmobiles for Sale in Canada",
    "p1": "Look at track wear and suspension history. Ask how the sled was stored between winters.",
    "metaTitle": "Used Snowmobiles for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse used snowmobiles for sale in Canada, including trail sleds and mountain snowmobiles. Check local listings on HitAds.ca.",
    "primaryKeyword": "used snowmobiles for sale in Canada",
    "relatedKeywords": [
      "trail sleds",
      "mountain snowmobiles"
    ],
    "path": "/vehicles/snowmobiles",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Snowmobiles",
    "localKeywordExample": "trail sleds in Mississauga"
  },
  {
    "category": "Vehicles",
    "parentSubcategory": null,
    "subcategory": "Dirt Bikes",
    "h1": "Used Dirt Bikes for Sale in Canada",
    "p1": "Compare seat heights and engine sizes. Check hours since the last rebuild and what spare parts come with the bike.",
    "metaTitle": "Used Dirt Bikes for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore used dirt bikes for sale in Canada, including motocross bikes and off-road motorcycles. Check local listings on HitAds.ca.",
    "primaryKeyword": "used dirt bikes for sale in Canada",
    "relatedKeywords": [
      "motocross bikes",
      "off-road motorcycles"
    ],
    "path": "/vehicles/dirt-bikes",
    "parentCategoryPath": "/vehicles",
    "legacyMenuPath": "/search?cat=Vehicles&sub=Dirt%20Bikes",
    "localKeywordExample": "motocross bikes in Winnipeg"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Houses for Sale",
    "h1": "Houses for Sale in Canada",
    "p1": "Look beyond the bedroom count. Compare lot size, recent renovations and the trip to work or school.",
    "metaTitle": "Houses for Sale in Canada | HitAds.ca",
    "metaDescription": "Find houses for sale in Canada, including detached homes and semi-detached houses. See prices and locations on HitAds.ca.",
    "primaryKeyword": "houses for sale in Canada",
    "relatedKeywords": [
      "detached homes",
      "semi-detached houses"
    ],
    "path": "/real-estate/houses-for-sale",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Houses%20for%20Sale",
    "localKeywordExample": "detached homes in Halifax"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Condos for Sale",
    "h1": "Condos for Sale in Canada",
    "p1": "Compare monthly fees and check whether parking, storage and utilities are included in the listing.",
    "metaTitle": "Condos for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare condos for sale in Canada, including condo apartments and resale condos. See prices and locations on HitAds.ca.",
    "primaryKeyword": "condos for sale in Canada",
    "relatedKeywords": [
      "condo apartments",
      "resale condos"
    ],
    "path": "/real-estate/condos-for-sale",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Condos%20for%20Sale",
    "localKeywordExample": "condo apartments in Hamilton"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Townhouses",
    "h1": "Townhouses for Sale & Rent in Canada",
    "p1": "Compare end units with interior homes and check who handles snow removal and yard maintenance.",
    "metaTitle": "Townhouses for Sale & Rent in Canada | HitAds.ca",
    "metaDescription": "Browse townhouses for sale & rent in Canada, including freehold townhomes and townhouse rentals. See prices and locations on HitAds.ca.",
    "primaryKeyword": "townhouses for sale & rent in Canada",
    "relatedKeywords": [
      "freehold townhomes",
      "townhouse rentals"
    ],
    "path": "/real-estate/townhouses",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Townhouses",
    "localKeywordExample": "freehold townhomes in Toronto"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Commercial Property",
    "h1": "Commercial Property for Sale & Lease in Canada",
    "p1": "Match the space to your business. Ask about permitted uses, occupancy dates and operating expenses.",
    "metaTitle": "Commercial Property for Sale & Lease in Canada | HitAds.ca",
    "metaDescription": "Explore commercial property for sale & lease in Canada, including commercial buildings and mixed-use properties. See prices and locations on HitAds.ca.",
    "primaryKeyword": "commercial property for sale & lease in Canada",
    "relatedKeywords": [
      "commercial buildings",
      "mixed-use properties"
    ],
    "path": "/real-estate/commercial-property",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Commercial%20Property",
    "localKeywordExample": "commercial buildings in Vancouver"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Land for Sale",
    "h1": "Land for Sale in Canada",
    "p1": "Check road access, lot frontage and which utilities reach the property line before planning a visit.",
    "metaTitle": "Land for Sale in Canada | HitAds.ca",
    "metaDescription": "Find land for sale in Canada, including serviced lots and vacant land. See prices and locations on HitAds.ca.",
    "primaryKeyword": "land for sale in Canada",
    "relatedKeywords": [
      "serviced lots",
      "vacant land"
    ],
    "path": "/real-estate/land-for-sale",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Land%20for%20Sale",
    "localKeywordExample": "serviced lots in Calgary"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Apartments for Rent",
    "h1": "Apartments for Rent in Canada",
    "p1": "Compare monthly rent, transit access and move-in dates. Check whether heat, water and parking cost extra.",
    "metaTitle": "Apartments for Rent in Canada | HitAds.ca",
    "metaDescription": "Compare apartments for rent in Canada, including one-bedroom apartments and studio rentals. See prices and locations on HitAds.ca.",
    "primaryKeyword": "apartments for rent in Canada",
    "relatedKeywords": [
      "one-bedroom apartments",
      "studio rentals"
    ],
    "path": "/real-estate/apartments-for-rent",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Apartments%20for%20Rent",
    "localKeywordExample": "one-bedroom apartments in Edmonton"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Basements for Rent",
    "h1": "Basement Apartments for Rent in Canada",
    "p1": "Look for details about natural light, ceiling height and entrances. Ask how laundry and utilities are shared.",
    "metaTitle": "Basement Apartments for Rent in Canada | HitAds.ca",
    "metaDescription": "Browse basement apartments for rent in Canada, including basement suites and private entrance rentals. See prices and locations on HitAds.ca.",
    "primaryKeyword": "basement apartments for rent in Canada",
    "relatedKeywords": [
      "basement suites",
      "private entrance rentals"
    ],
    "path": "/real-estate/basements-for-rent",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Basements%20for%20Rent",
    "localKeywordExample": "basement suites in Brampton"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Office Space",
    "h1": "Office Space for Rent in Canada",
    "p1": "Estimate how many desks you need and check meeting room access, internet costs and lease length.",
    "metaTitle": "Office Space for Rent in Canada | HitAds.ca",
    "metaDescription": "Explore office space for rent in Canada, including private offices and coworking spaces. See prices and locations on HitAds.ca.",
    "primaryKeyword": "office space for rent in Canada",
    "relatedKeywords": [
      "private offices",
      "coworking spaces"
    ],
    "path": "/real-estate/office-space",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Office%20Space",
    "localKeywordExample": "private offices in Ottawa"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Retail Space",
    "h1": "Retail Space for Lease in Canada",
    "p1": "Compare street frontage, foot traffic and delivery access. Ask about signage and additional monthly charges.",
    "metaTitle": "Retail Space for Lease in Canada | HitAds.ca",
    "metaDescription": "Find retail space for lease in Canada, including storefronts for rent and shopping plaza units. See prices and locations on HitAds.ca.",
    "primaryKeyword": "retail space for lease in Canada",
    "relatedKeywords": [
      "storefronts for rent",
      "shopping plaza units"
    ],
    "path": "/real-estate/retail-space",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Retail%20Space",
    "localKeywordExample": "storefronts for rent in Mississauga"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Vacation Rentals",
    "h1": "Vacation Rentals in Canada",
    "p1": "Choose dates and sleeping arrangements first. Compare cleaning fees and travel time to local attractions.",
    "metaTitle": "Vacation Rentals in Canada | HitAds.ca",
    "metaDescription": "Compare vacation rentals in Canada, including cottage rentals and short-term stays. See prices and locations on HitAds.ca.",
    "primaryKeyword": "vacation rentals in Canada",
    "relatedKeywords": [
      "cottage rentals",
      "short-term stays"
    ],
    "path": "/real-estate/vacation-rentals",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Vacation%20Rentals",
    "localKeywordExample": "cottage rentals in Winnipeg"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Room Rentals",
    "h1": "Rooms for Rent in Canada",
    "p1": "Check what furniture is provided, who shares the bathroom and how much notice is needed to move in.",
    "metaTitle": "Rooms for Rent in Canada | HitAds.ca",
    "metaDescription": "Browse rooms for rent in Canada, including furnished rooms and private rooms. See prices and locations on HitAds.ca.",
    "primaryKeyword": "rooms for rent in Canada",
    "relatedKeywords": [
      "furnished rooms",
      "private rooms"
    ],
    "path": "/real-estate/room-rentals",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Room%20Rentals",
    "localKeywordExample": "furnished rooms in Halifax"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Storage & Parking",
    "h1": "Storage & Parking for Rent in Canada",
    "p1": "Compare access hours and dimensions. For indoor parking, check clearance and entry arrangements.",
    "metaTitle": "Storage & Parking for Rent in Canada | HitAds.ca",
    "metaDescription": "Explore storage & parking for rent in Canada, including parking spaces and storage units. See prices and locations on HitAds.ca.",
    "primaryKeyword": "storage & parking for rent in Canada",
    "relatedKeywords": [
      "parking spaces",
      "storage units"
    ],
    "path": "/real-estate/storage-parking",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Storage%20%26%20Parking",
    "localKeywordExample": "parking spaces in Hamilton"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Shared Accommodation",
    "h1": "Shared Accommodation in Canada",
    "p1": "Look for housemates with compatible schedules. Discuss shared bills, chores and common areas before committing.",
    "metaTitle": "Shared Accommodation in Canada | HitAds.ca",
    "metaDescription": "Find shared accommodation in Canada, including roommates wanted and shared apartments. See prices and locations on HitAds.ca.",
    "primaryKeyword": "shared accommodation in Canada",
    "relatedKeywords": [
      "roommates wanted",
      "shared apartments"
    ],
    "path": "/real-estate/shared-accommodation",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Shared%20Accommodation",
    "localKeywordExample": "roommates wanted in Toronto"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Student Housing",
    "h1": "Student Housing in Canada",
    "p1": "Compare travel time to campus and lease dates with your academic term. Ask about furniture and internet access.",
    "metaTitle": "Student Housing in Canada | HitAds.ca",
    "metaDescription": "Compare student housing in Canada, including off-campus housing and student rooms. See prices and locations on HitAds.ca.",
    "primaryKeyword": "student housing in Canada",
    "relatedKeywords": [
      "off-campus housing",
      "student rooms"
    ],
    "path": "/real-estate/student-housing",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Student%20Housing",
    "localKeywordExample": "off-campus housing in Vancouver"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Farm Land",
    "h1": "Farmland for Sale in Canada",
    "p1": "Compare workable acreage, soil type and water access. Ask about outbuildings and existing land use.",
    "metaTitle": "Farmland for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse farmland for sale in Canada, including agricultural land and farms for sale. See prices and locations on HitAds.ca.",
    "primaryKeyword": "farmland for sale in Canada",
    "relatedKeywords": [
      "agricultural land",
      "farms for sale"
    ],
    "path": "/real-estate/farm-land",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Farm%20Land",
    "localKeywordExample": "agricultural land in Calgary"
  },
  {
    "category": "Real Estate",
    "parentSubcategory": null,
    "subcategory": "Industrial Property",
    "h1": "Industrial Property for Sale & Lease in Canada",
    "p1": "Check ceiling height, loading docks and electrical capacity against the needs of your operation.",
    "metaTitle": "Industrial Property for Sale & Lease in Canada | HitAds.ca",
    "metaDescription": "Explore industrial property for sale & lease in Canada, including warehouse space and industrial units. See prices and locations on HitAds.ca.",
    "primaryKeyword": "industrial property for sale & lease in Canada",
    "relatedKeywords": [
      "warehouse space",
      "industrial units"
    ],
    "path": "/real-estate/industrial-property",
    "parentCategoryPath": "/real-estate",
    "legacyMenuPath": "/search?cat=Real%20Estate&sub=Industrial%20Property",
    "localKeywordExample": "warehouse space in Edmonton"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Hospitality & Restaurant",
    "h1": "Hospitality & Restaurant Jobs in Canada",
    "p1": "Compare front-of-house and kitchen roles by shift, tip arrangements and weekend availability.",
    "metaTitle": "Hospitality & Restaurant Jobs in Canada | HitAds.ca",
    "metaDescription": "Find hospitality & restaurant jobs in Canada, including server jobs and kitchen jobs. Review job details and contact employers.",
    "primaryKeyword": "hospitality & restaurant jobs in Canada",
    "relatedKeywords": [
      "server jobs",
      "kitchen jobs"
    ],
    "path": "/jobs/hospitality-restaurant",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Hospitality%20%26%20Restaurant",
    "localKeywordExample": "server jobs in Brampton"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Cleaning & Maintenance",
    "h1": "Cleaning & Maintenance Jobs in Canada",
    "p1": "Check whether you will work at one site or travel between buildings. Ask about shift times and supplies.",
    "metaTitle": "Cleaning & Maintenance Jobs in Canada | HitAds.ca",
    "metaDescription": "Compare cleaning & maintenance jobs in Canada, including janitor jobs and housekeeping jobs. Review job details and contact employers.",
    "primaryKeyword": "cleaning & maintenance jobs in Canada",
    "relatedKeywords": [
      "janitor jobs",
      "housekeeping jobs"
    ],
    "path": "/jobs/cleaning-maintenance",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Cleaning%20%26%20Maintenance",
    "localKeywordExample": "janitor jobs in Ottawa"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Manufacturing & Warehouse",
    "h1": "Manufacturing & Warehouse Jobs in Canada",
    "p1": "Look for shift premiums and training options. Check lifting requirements and forklift experience before applying.",
    "metaTitle": "Manufacturing & Warehouse Jobs in Canada | HitAds.ca",
    "metaDescription": "Browse manufacturing & warehouse jobs in Canada, including order picker jobs and assembly jobs. Review job details and contact employers.",
    "primaryKeyword": "manufacturing & warehouse jobs in Canada",
    "relatedKeywords": [
      "order picker jobs",
      "assembly jobs"
    ],
    "path": "/jobs/manufacturing-warehouse",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Manufacturing%20%26%20Warehouse",
    "localKeywordExample": "order picker jobs in Mississauga"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Education & Training",
    "h1": "Education & Training Jobs in Canada",
    "p1": "Choose a learner age group and subject. Compare classroom hours, preparation time and required qualifications.",
    "metaTitle": "Education & Training Jobs in Canada | HitAds.ca",
    "metaDescription": "Explore education & training jobs in Canada, including teaching jobs and instructor jobs. Review job details and contact employers.",
    "primaryKeyword": "education & training jobs in Canada",
    "relatedKeywords": [
      "teaching jobs",
      "instructor jobs"
    ],
    "path": "/jobs/education-training",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Education%20%26%20Training",
    "localKeywordExample": "teaching jobs in Winnipeg"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Beauty & Wellness",
    "h1": "Beauty & Wellness Jobs in Canada",
    "p1": "Check whether a salon offers a wage, commission or chair rental and whether you need your own clientele.",
    "metaTitle": "Beauty & Wellness Jobs in Canada | HitAds.ca",
    "metaDescription": "Find beauty & wellness jobs in Canada, including salon jobs and spa jobs. Review job details and contact employers.",
    "primaryKeyword": "beauty & wellness jobs in Canada",
    "relatedKeywords": [
      "salon jobs",
      "spa jobs"
    ],
    "path": "/jobs/beauty-wellness",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Beauty%20%26%20Wellness",
    "localKeywordExample": "salon jobs in Halifax"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Media & Creative",
    "h1": "Media & Creative Jobs in Canada",
    "p1": "Match your portfolio to the formats in the brief and check whether the work is freelance or in-house.",
    "metaTitle": "Media & Creative Jobs in Canada | HitAds.ca",
    "metaDescription": "Compare media & creative jobs in Canada, including graphic design jobs and video editing jobs. Review job details and contact employers.",
    "primaryKeyword": "media & creative jobs in Canada",
    "relatedKeywords": [
      "graphic design jobs",
      "video editing jobs"
    ],
    "path": "/jobs/media-creative",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Media%20%26%20Creative",
    "localKeywordExample": "graphic design jobs in Hamilton"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Remote Jobs",
    "h1": "Remote Jobs in Canada",
    "p1": "Check which provinces the employer hires in and how much overlap the team needs across time zones.",
    "metaTitle": "Remote Jobs in Canada | HitAds.ca",
    "metaDescription": "Browse remote jobs in Canada, including remote developer jobs and distributed team roles. Review job details and contact employers.",
    "primaryKeyword": "remote jobs in Canada",
    "relatedKeywords": [
      "remote developer jobs",
      "distributed teams hiring"
    ],
    "path": "/jobs/remote-jobs",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Remote%20Jobs",
    "localKeywordExample": "remote developer jobs in Toronto"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Internship",
    "h1": "Internships in Canada",
    "p1": "Match start dates to your school term and ask about supervision, learning goals and compensation.",
    "metaTitle": "Internships in Canada | HitAds.ca",
    "metaDescription": "Explore internships in Canada, including paid internships and co-op placements. Review job details and contact employers.",
    "primaryKeyword": "internships in Canada",
    "relatedKeywords": [
      "paid internships",
      "co-op placements"
    ],
    "path": "/jobs/internship",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Internship",
    "localKeywordExample": "paid internships in Vancouver"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Cash Jobs",
    "h1": "Cash Jobs in Canada",
    "p1": "Confirm the tasks, rate, payment schedule and written record of hours before accepting a shift.",
    "metaTitle": "Cash Jobs in Canada | HitAds.ca",
    "metaDescription": "Find cash jobs in Canada, including daily pay jobs and short-term labour. Review job details and contact employers.",
    "primaryKeyword": "cash jobs in Canada",
    "relatedKeywords": [
      "daily pay jobs",
      "short-term labour"
    ],
    "path": "/jobs/cash-jobs",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Cash%20Jobs",
    "localKeywordExample": "daily pay jobs in Calgary"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Seasonal & Temporary",
    "h1": "Temporary Jobs & Short Contracts in Canada",
    "p1": "Compare contract lengths and weekly hours. Check whether the position covers a leave or a short project.",
    "metaTitle": "Temporary Jobs & Short Contracts in Canada | HitAds.ca",
    "metaDescription": "Compare temporary jobs & short contracts in Canada, including temporary office jobs and contract work. Review job details and contact employers.",
    "primaryKeyword": "temporary jobs & short contracts in Canada",
    "relatedKeywords": [
      "temporary office jobs",
      "contract work"
    ],
    "path": "/jobs/seasonal-temporary",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Seasonal%20%26%20Temporary",
    "localKeywordExample": "temporary office jobs in Edmonton"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Gig Jobs",
    "h1": "Gig Jobs in Canada",
    "p1": "Estimate travel time and equipment costs alongside the fee for each assignment.",
    "metaTitle": "Gig Jobs in Canada | HitAds.ca",
    "metaDescription": "Browse gig jobs in Canada, including delivery gigs and freelance tasks. Review job details and contact employers.",
    "primaryKeyword": "gig jobs in Canada",
    "relatedKeywords": [
      "delivery gigs",
      "freelance tasks"
    ],
    "path": "/jobs/gig-jobs",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Gig%20Jobs",
    "localKeywordExample": "delivery gigs in Brampton"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Seasonal Jobs",
    "h1": "Seasonal Jobs in Canada",
    "p1": "Plan around the season’s start and end dates. Ask about staff accommodation and peak-week schedules.",
    "metaTitle": "Seasonal Jobs in Canada | HitAds.ca",
    "metaDescription": "Explore seasonal jobs in Canada, including summer jobs and winter resort jobs. Review job details and contact employers.",
    "primaryKeyword": "seasonal jobs in Canada",
    "relatedKeywords": [
      "summer jobs",
      "winter resort jobs"
    ],
    "path": "/jobs/seasonal-jobs",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Seasonal%20Jobs",
    "localKeywordExample": "summer jobs in Ottawa"
  },
  {
    "category": "Jobs",
    "parentSubcategory": null,
    "subcategory": "Work From Home",
    "h1": "Work From Home Jobs in Canada",
    "p1": "Check the home office setup, internet requirements and whether the employer supplies a computer or headset.",
    "metaTitle": "Work From Home Jobs in Canada | HitAds.ca",
    "metaDescription": "Find work from home jobs in Canada, including home-based customer service and online admin jobs. Review job details and contact employers.",
    "primaryKeyword": "work from home jobs in Canada",
    "relatedKeywords": [
      "home-based customer service",
      "online admin jobs"
    ],
    "path": "/jobs/work-from-home",
    "parentCategoryPath": "/jobs",
    "legacyMenuPath": "/search?cat=Jobs&sub=Work%20From%20Home",
    "localKeywordExample": "home-based customer service in Mississauga"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Skilled Trades",
    "h1": "Skilled Trades Services in Canada",
    "p1": "Describe the materials and dimensions involved. Share photos so tradespeople can estimate labour and preparation.",
    "metaTitle": "Skilled Trades Services in Canada | HitAds.ca",
    "metaDescription": "Compare skilled trades services in Canada, including local carpenters and welding services. Compare local providers on HitAds.ca.",
    "primaryKeyword": "skilled trades services in Canada",
    "relatedKeywords": [
      "local carpenters",
      "welding services"
    ],
    "path": "/local-services/skilled-trades",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Skilled%20Trades",
    "localKeywordExample": "local carpenters in Winnipeg"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Home & Appliances Repair",
    "h1": "Home & Appliance Repair Services in Canada",
    "p1": "Explain what stopped working and when. Ask about call-out fees and whether replacement parts are available.",
    "metaTitle": "Home & Appliance Repair Services in Canada | HitAds.ca",
    "metaDescription": "Browse home & appliance repair services in Canada, including home repairs and appliance technicians. Compare local providers on HitAds.ca.",
    "primaryKeyword": "home & appliance repair services in Canada",
    "relatedKeywords": [
      "home repairs",
      "appliance technicians"
    ],
    "path": "/local-services/home-appliances-repair",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair",
    "localKeywordExample": "home repairs in Halifax"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Home Improvement",
    "h1": "Home Renovation Services in Canada",
    "p1": "Compare quotes for the same scope, including demolition, finishes and cleanup.",
    "metaTitle": "Home Renovation Services in Canada | HitAds.ca",
    "metaDescription": "Explore home renovation services in Canada, including kitchen renovations and bathroom contractors. Compare local providers on HitAds.ca.",
    "primaryKeyword": "home renovation services in Canada",
    "relatedKeywords": [
      "kitchen renovations",
      "bathroom contractors"
    ],
    "path": "/local-services/home-improvement",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20Improvement",
    "localKeywordExample": "kitchen renovations in Hamilton"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Cleaning Services",
    "h1": "Cleaning Services in Canada",
    "p1": "Share the number of rooms and preferred frequency. Confirm which tasks are included in a deep clean.",
    "metaTitle": "Cleaning Services in Canada | HitAds.ca",
    "metaDescription": "Find cleaning services in Canada, including house cleaning and move-out cleaners. Compare local providers on HitAds.ca.",
    "primaryKeyword": "cleaning services in Canada",
    "relatedKeywords": [
      "house cleaning",
      "move-out cleaners"
    ],
    "path": "/local-services/cleaning-services",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Cleaning%20Services",
    "localKeywordExample": "house cleaning in Toronto"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Landscaping & Outdoor",
    "h1": "Landscaping & Yard Services in Canada",
    "p1": "Describe the size and condition of your yard. Compare one-time cleanup with recurring maintenance.",
    "metaTitle": "Landscaping & Yard Services in Canada | HitAds.ca",
    "metaDescription": "Compare landscaping & yard services in Canada, including lawn care and garden maintenance. Compare local providers on HitAds.ca.",
    "primaryKeyword": "landscaping & yard services in Canada",
    "relatedKeywords": [
      "lawn care",
      "garden maintenance"
    ],
    "path": "/local-services/landscaping-outdoor",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Landscaping%20%26%20Outdoor",
    "localKeywordExample": "lawn care in Vancouver"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Moving & Transportation",
    "h1": "Moving & Transport Services in Canada",
    "p1": "List large items, stairs and elevator access at both addresses so movers can quote accurately.",
    "metaTitle": "Moving & Transport Services in Canada | HitAds.ca",
    "metaDescription": "Browse moving & transport services in Canada, including local movers and furniture delivery. Compare local providers on HitAds.ca.",
    "primaryKeyword": "moving & transport services in Canada",
    "relatedKeywords": [
      "local movers",
      "furniture delivery"
    ],
    "path": "/local-services/moving-transportation",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Moving%20%26%20Transportation",
    "localKeywordExample": "local movers in Calgary"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Automotive Services",
    "h1": "Automotive Services in Canada",
    "p1": "Mention the vehicle size and where it is parked. Ask which services can be done at your location.",
    "metaTitle": "Automotive Services in Canada | HitAds.ca",
    "metaDescription": "Explore automotive services in Canada, including car detailing and mobile tire changes. Compare local providers on HitAds.ca.",
    "primaryKeyword": "automotive services in Canada",
    "relatedKeywords": [
      "car detailing",
      "mobile tire changes"
    ],
    "path": "/local-services/automotive-services",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Automotive%20Services",
    "localKeywordExample": "car detailing in Edmonton"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Business Services",
    "h1": "Business Services in Canada",
    "p1": "Outline the volume of work and deadlines. Compare ongoing support with a one-time consultation.",
    "metaTitle": "Business Services in Canada | HitAds.ca",
    "metaDescription": "Find business services in Canada, including bookkeeping services and tax accountants. Compare local providers on HitAds.ca.",
    "primaryKeyword": "business services in Canada",
    "relatedKeywords": [
      "bookkeeping services",
      "tax accountants"
    ],
    "path": "/local-services/business-services",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Business%20Services",
    "localKeywordExample": "bookkeeping services in Brampton"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Marketing & Advertising",
    "h1": "Marketing & Advertising Services in Canada",
    "p1": "Share your audience and campaign goals. Check which creative work and reporting are covered by the fee.",
    "metaTitle": "Marketing & Advertising Services in Canada | HitAds.ca",
    "metaDescription": "Compare marketing & advertising services in Canada, including social media management and local advertising. Compare local providers on HitAds.ca.",
    "primaryKeyword": "marketing & advertising services in Canada",
    "relatedKeywords": [
      "social media management",
      "local advertising"
    ],
    "path": "/local-services/marketing-advertising",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Marketing%20%26%20Advertising",
    "localKeywordExample": "social media management in Ottawa"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Technology Services",
    "h1": "IT & Technology Services in Canada",
    "p1": "Describe your devices and software. Check whether the provider offers remote help or visits your premises.",
    "metaTitle": "IT & Technology Services in Canada | HitAds.ca",
    "metaDescription": "Browse IT & technology services in Canada, including computer repair and network support. Compare local providers on HitAds.ca.",
    "primaryKeyword": "IT & technology services in Canada",
    "relatedKeywords": [
      "computer repair",
      "network support"
    ],
    "path": "/local-services/technology-services",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Technology%20Services",
    "localKeywordExample": "computer repair in Mississauga"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Education & Training",
    "h1": "Tutoring & Training Services in Canada",
    "p1": "Choose a subject and level, then compare lesson length, teaching style and online availability.",
    "metaTitle": "Tutoring & Training Services in Canada | HitAds.ca",
    "metaDescription": "Explore tutoring & training services in Canada, including private tutors and language lessons. Compare local providers on HitAds.ca.",
    "primaryKeyword": "tutoring & training services in Canada",
    "relatedKeywords": [
      "private tutors",
      "language lessons"
    ],
    "path": "/local-services/education-training",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Education%20%26%20Training",
    "localKeywordExample": "private tutors in Winnipeg"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Health & Beauty",
    "h1": "Health & Beauty Services in Canada",
    "p1": "Review the treatment description, session length and provider experience before requesting an appointment.",
    "metaTitle": "Health & Beauty Services in Canada | HitAds.ca",
    "metaDescription": "Find health & beauty services in Canada, including massage appointments and beauty treatments. Compare local providers on HitAds.ca.",
    "primaryKeyword": "health & beauty services in Canada",
    "relatedKeywords": [
      "massage appointments",
      "beauty treatments"
    ],
    "path": "/local-services/health-beauty",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Health%20%26%20Beauty",
    "localKeywordExample": "massage appointments in Halifax"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Event Services",
    "h1": "Event Planning Services in Canada",
    "p1": "Give providers your date, guest count and venue. Agree on who handles setup and teardown.",
    "metaTitle": "Event Planning Services in Canada | HitAds.ca",
    "metaDescription": "Compare event planning services in Canada, including event planners and venue setup. Compare local providers on HitAds.ca.",
    "primaryKeyword": "event planning services in Canada",
    "relatedKeywords": [
      "event planners",
      "venue setup"
    ],
    "path": "/local-services/event-services",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Event%20Services",
    "localKeywordExample": "event planners in Hamilton"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Child & Senior Care",
    "h1": "Child & Senior Care Services in Canada",
    "p1": "Discuss routines, availability and relevant experience. Ask for references and arrange an introductory meeting.",
    "metaTitle": "Child & Senior Care Services in Canada | HitAds.ca",
    "metaDescription": "Browse child & senior care services in Canada, including babysitters and senior companions. Compare local providers on HitAds.ca.",
    "primaryKeyword": "child & senior care services in Canada",
    "relatedKeywords": [
      "babysitters",
      "senior companions"
    ],
    "path": "/local-services/child-senior-care",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Child%20%26%20Senior%20Care",
    "localKeywordExample": "babysitters in Toronto"
  },
  {
    "category": "Local Services",
    "parentSubcategory": null,
    "subcategory": "Creative & Media",
    "h1": "Creative & Media Services in Canada",
    "p1": "Share examples of your preferred style and agree on delivery dates, file formats and revision rounds.",
    "metaTitle": "Creative & Media Services in Canada | HitAds.ca",
    "metaDescription": "Explore creative & media services in Canada, including freelance photographers and video production. Compare local providers on HitAds.ca.",
    "primaryKeyword": "creative & media services in Canada",
    "relatedKeywords": [
      "freelance photographers",
      "video production"
    ],
    "path": "/local-services/creative-media",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Creative%20%26%20Media",
    "localKeywordExample": "freelance photographers in Vancouver"
  },
  {
    "category": "Local Services",
    "parentSubcategory": "Home & Appliances Repair",
    "subcategory": "Snow Removal",
    "h1": "Snow Removal Services in Canada",
    "p1": "Compare per-visit prices with seasonal plans. Ask what snowfall triggers a visit and whether walkways are covered.",
    "metaTitle": "Snow Removal Services in Canada | HitAds.ca",
    "metaDescription": "Find snow removal services in Canada, including driveway snow clearing and snow plowing. Request a local quote on HitAds.ca.",
    "primaryKeyword": "snow removal services in Canada",
    "relatedKeywords": [
      "driveway snow clearing",
      "snow plowing"
    ],
    "path": "/local-services/home-appliances-repair/snow-removal",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair&subsub=Snow%20Removal",
    "localKeywordExample": "driveway snow clearing in Calgary"
  },
  {
    "category": "Local Services",
    "parentSubcategory": "Home & Appliances Repair",
    "subcategory": "Junk Removal",
    "h1": "Junk Removal Services in Canada",
    "p1": "Send photos of the load and mention stairs. Check whether disposal charges are included.",
    "metaTitle": "Junk Removal Services in Canada | HitAds.ca",
    "metaDescription": "Compare junk removal services in Canada, including furniture removal and rubbish pickup. Request a local quote on HitAds.ca.",
    "primaryKeyword": "junk removal services in Canada",
    "relatedKeywords": [
      "furniture removal",
      "rubbish pickup"
    ],
    "path": "/local-services/home-appliances-repair/junk-removal",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair&subsub=Junk%20Removal",
    "localKeywordExample": "furniture removal in Edmonton"
  },
  {
    "category": "Local Services",
    "parentSubcategory": "Home & Appliances Repair",
    "subcategory": "Pest Control",
    "h1": "Pest Control Services in Canada",
    "p1": "Describe what you have noticed and where. Ask about inspection fees and follow-up visits.",
    "metaTitle": "Pest Control Services in Canada | HitAds.ca",
    "metaDescription": "Browse pest control services in Canada, including rodent control and insect treatment. Request a local quote on HitAds.ca.",
    "primaryKeyword": "pest control services in Canada",
    "relatedKeywords": [
      "rodent control",
      "insect treatment"
    ],
    "path": "/local-services/home-appliances-repair/pest-control",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair&subsub=Pest%20Control",
    "localKeywordExample": "rodent control in Brampton"
  },
  {
    "category": "Local Services",
    "parentSubcategory": "Home & Appliances Repair",
    "subcategory": "Appliance Repair",
    "h1": "Appliance Repair in Canada",
    "p1": "Locate the model number and note any error code. Ask the technician about parts and service fees.",
    "metaTitle": "Appliance Repair in Canada | HitAds.ca",
    "metaDescription": "Explore appliance repair in Canada, including washer repair and fridge repair. Request a local quote on HitAds.ca.",
    "primaryKeyword": "appliance repair in Canada",
    "relatedKeywords": [
      "washer repair",
      "fridge repair"
    ],
    "path": "/local-services/home-appliances-repair/appliance-repair",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair&subsub=Appliance%20Repair",
    "localKeywordExample": "washer repair in Ottawa"
  },
  {
    "category": "Local Services",
    "parentSubcategory": "Home & Appliances Repair",
    "subcategory": "Locksmith Services",
    "h1": "Locksmith Services in Canada",
    "p1": "Identify the type of lock and ask about call-out charges and replacement hardware.",
    "metaTitle": "Locksmith Services in Canada | HitAds.ca",
    "metaDescription": "Find locksmith services in Canada, including lock changes and key cutting. Request a local quote on HitAds.ca.",
    "primaryKeyword": "locksmith services in Canada",
    "relatedKeywords": [
      "lock changes",
      "key cutting"
    ],
    "path": "/local-services/home-appliances-repair/locksmith-services",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair&subsub=Locksmith%20Services",
    "localKeywordExample": "lock changes in Mississauga"
  },
  {
    "category": "Local Services",
    "parentSubcategory": "Home & Appliances Repair",
    "subcategory": "Plumbing",
    "h1": "Plumbing Services in Canada",
    "p1": "Explain where the problem occurs and when it started. Check availability and after-hours rates.",
    "metaTitle": "Plumbing Services in Canada | HitAds.ca",
    "metaDescription": "Compare plumbing services in Canada, including drain cleaning and local plumbers. Request a local quote on HitAds.ca.",
    "primaryKeyword": "plumbing services in Canada",
    "relatedKeywords": [
      "drain cleaning",
      "local plumbers"
    ],
    "path": "/local-services/home-appliances-repair/plumbing",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair&subsub=Plumbing",
    "localKeywordExample": "drain cleaning in Winnipeg"
  },
  {
    "category": "Local Services",
    "parentSubcategory": "Home & Appliances Repair",
    "subcategory": "Electrical",
    "h1": "Electrical Services in Canada",
    "p1": "Describe the fixtures and rooms involved. Request an itemized quote for labour and materials.",
    "metaTitle": "Electrical Services in Canada | HitAds.ca",
    "metaDescription": "Browse electrical services in Canada, including local electricians and lighting installation. Request a local quote on HitAds.ca.",
    "primaryKeyword": "electrical services in Canada",
    "relatedKeywords": [
      "local electricians",
      "lighting installation"
    ],
    "path": "/local-services/home-appliances-repair/electrical",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair&subsub=Electrical",
    "localKeywordExample": "local electricians in Halifax"
  },
  {
    "category": "Local Services",
    "parentSubcategory": "Home & Appliances Repair",
    "subcategory": "Roofing",
    "h1": "Roofing Services in Canada",
    "p1": "Share the roof age and any visible signs of damage. Compare inspection, material and cleanup costs.",
    "metaTitle": "Roofing Services in Canada | HitAds.ca",
    "metaDescription": "Explore roofing services in Canada, including roof repairs and shingle replacement. Request a local quote on HitAds.ca.",
    "primaryKeyword": "roofing services in Canada",
    "relatedKeywords": [
      "roof repairs",
      "shingle replacement"
    ],
    "path": "/local-services/home-appliances-repair/roofing",
    "parentCategoryPath": "/local-services",
    "legacyMenuPath": "/search?cat=Local%20Services&sub=Home%20%26%20Appliances%20Repair&subsub=Roofing",
    "localKeywordExample": "roof repairs in Hamilton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Furniture",
    "h1": "Second-Hand Furniture for Sale in Canada",
    "p1": "Furnishing on a budget? Compare individual pieces with complete sets and confirm the pickup address.",
    "metaTitle": "Second-Hand Furniture for Sale in Canada | HitAds.ca",
    "metaDescription": "Find second-hand furniture for sale in Canada, including used sofas and dining sets. Browse local deals on HitAds.ca.",
    "primaryKeyword": "second-hand furniture for sale in Canada",
    "relatedKeywords": [
      "used sofas",
      "dining sets"
    ],
    "path": "/buy-and-sell/furniture",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Furniture",
    "localKeywordExample": "used sofas in Toronto"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Electronics",
    "h1": "Second-Hand Electronics in Canada",
    "p1": "Look for local bundles and ask which cables, remotes and power adapters come with each device.",
    "metaTitle": "Second-Hand Electronics in Canada | HitAds.ca",
    "metaDescription": "Compare second-hand electronics in Canada, including used gadgets and electronic accessories. Browse local deals on HitAds.ca.",
    "primaryKeyword": "second-hand electronics in Canada",
    "relatedKeywords": [
      "used gadgets",
      "electronic accessories"
    ],
    "path": "/buy-and-sell/electronics",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Electronics",
    "localKeywordExample": "used gadgets in Vancouver"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "TVs",
    "h1": "Second-Hand TVs for Sale in Canada",
    "p1": "Check the screen for marks and confirm that the stand and remote are included in the price.",
    "metaTitle": "Second-Hand TVs for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse second-hand TVs for sale in Canada, including cheap TVs and used flat screens. Browse local deals on HitAds.ca.",
    "primaryKeyword": "second-hand TVs for sale in Canada",
    "relatedKeywords": [
      "cheap TVs",
      "used flat screens"
    ],
    "path": "/buy-and-sell/tvs",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=TVs",
    "localKeywordExample": "cheap TVs in Calgary"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Computers",
    "h1": "Used Computers for Sale in Canada",
    "p1": "Compare complete setups with systems sold on their own. Ask whether a monitor and keyboard are included.",
    "metaTitle": "Used Computers for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore used computers for sale in Canada, including second-hand PCs and computer bundles. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used computers for sale in Canada",
    "relatedKeywords": [
      "second-hand PCs",
      "computer bundles"
    ],
    "path": "/buy-and-sell/computers",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Computers",
    "localKeywordExample": "second-hand PCs in Edmonton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Laptops",
    "h1": "Budget Laptops for Sale in Canada",
    "p1": "Match the price to your school or work needs. Check the charger and how long the battery lasts off power.",
    "metaTitle": "Budget Laptops for Sale in Canada | HitAds.ca",
    "metaDescription": "Find budget laptops for sale in Canada, including low-cost laptops and used student laptops. Browse local deals on HitAds.ca.",
    "primaryKeyword": "budget laptops for sale in Canada",
    "relatedKeywords": [
      "low-cost laptops",
      "used student laptops"
    ],
    "path": "/buy-and-sell/laptops",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Laptops",
    "localKeywordExample": "low-cost laptops in Brampton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Tools",
    "h1": "Used Tools for Sale in Canada",
    "p1": "Check that cordless tools use your battery system and ask which bits, cases and chargers are included.",
    "metaTitle": "Used Tools for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare used tools for sale in Canada, including power tools and hand tools. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used tools for sale in Canada",
    "relatedKeywords": [
      "power tools",
      "hand tools"
    ],
    "path": "/buy-and-sell/tools",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Tools",
    "localKeywordExample": "power tools in Ottawa"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Appliances",
    "h1": "Used Appliances for Sale in Canada",
    "p1": "Measure doorways and hookups before arranging collection. Ask to see the appliance running.",
    "metaTitle": "Used Appliances for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse used appliances for sale in Canada, including used refrigerators and washer dryer sets. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used appliances for sale in Canada",
    "relatedKeywords": [
      "used refrigerators",
      "washer dryer sets"
    ],
    "path": "/buy-and-sell/appliances",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Appliances",
    "localKeywordExample": "used refrigerators in Mississauga"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Home Décor",
    "h1": "Home Décor for Sale in Canada",
    "p1": "Check frame dimensions and hanging hardware. Ask for a daylight photo to judge colours and finishes.",
    "metaTitle": "Home Décor for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore home décor for sale in Canada, including wall art and decorative mirrors. Browse local deals on HitAds.ca.",
    "primaryKeyword": "home décor for sale in Canada",
    "relatedKeywords": [
      "wall art",
      "decorative mirrors"
    ],
    "path": "/buy-and-sell/home-decor",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Home%20D%C3%A9cor",
    "localKeywordExample": "wall art in Winnipeg"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Office Furniture",
    "h1": "Used Office Furniture in Canada",
    "p1": "Compare seat adjustment and desk height. Confirm whether bulky furniture can be disassembled.",
    "metaTitle": "Used Office Furniture in Canada | HitAds.ca",
    "metaDescription": "Find used office furniture in Canada, including office chairs and standing desks. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used office furniture in Canada",
    "relatedKeywords": [
      "office chairs",
      "standing desks"
    ],
    "path": "/buy-and-sell/office-furniture",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Office%20Furniture",
    "localKeywordExample": "office chairs in Halifax"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Baby Items",
    "h1": "Baby Items for Sale in Canada",
    "p1": "Look for age ranges, measurements and photos of wear. Ask which parts and instructions are included.",
    "metaTitle": "Baby Items for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare baby items for sale in Canada, including baby clothes and nursery furniture. Browse local deals on HitAds.ca.",
    "primaryKeyword": "baby items for sale in Canada",
    "relatedKeywords": [
      "baby clothes",
      "nursery furniture"
    ],
    "path": "/buy-and-sell/baby-items",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Baby%20Items",
    "localKeywordExample": "baby clothes in Hamilton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Musical Instruments",
    "h1": "Used Musical Instruments in Canada",
    "p1": "Ask to play the instrument and check tuning, keys or strings. Find out whether a case is included.",
    "metaTitle": "Used Musical Instruments in Canada | HitAds.ca",
    "metaDescription": "Browse used musical instruments in Canada, including used guitars and digital pianos. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used musical instruments in Canada",
    "relatedKeywords": [
      "used guitars",
      "digital pianos"
    ],
    "path": "/buy-and-sell/musical-instruments",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Musical%20Instruments",
    "localKeywordExample": "used guitars in Toronto"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Collectibles",
    "h1": "Collectibles for Sale in Canada",
    "p1": "Compare editions, dates and condition. Request close-ups of identifying marks and original packaging.",
    "metaTitle": "Collectibles for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore collectibles for sale in Canada, including trading cards and collectible coins. Browse local deals on HitAds.ca.",
    "primaryKeyword": "collectibles for sale in Canada",
    "relatedKeywords": [
      "trading cards",
      "collectible coins"
    ],
    "path": "/buy-and-sell/collectibles",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Collectibles",
    "localKeywordExample": "trading cards in Vancouver"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Sports & Recreation",
    "h1": "Used Sports Equipment in Canada",
    "p1": "Match size and fit to the person using the gear. Ask about wear from previous seasons.",
    "metaTitle": "Used Sports Equipment in Canada | HitAds.ca",
    "metaDescription": "Find used sports equipment in Canada, including hockey gear and camping equipment. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used sports equipment in Canada",
    "relatedKeywords": [
      "hockey gear",
      "camping equipment"
    ],
    "path": "/buy-and-sell/sports-recreation",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Sports%20%26%20Recreation",
    "localKeywordExample": "hockey gear in Calgary"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Mobility equipment",
    "h1": "Mobility Equipment for Sale in Canada",
    "p1": "Compare seat width, folded dimensions and weight. Ask about battery age and service history for powered models.",
    "metaTitle": "Mobility Equipment for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare mobility equipment for sale in Canada, including wheelchairs and mobility scooters. Browse local deals on HitAds.ca.",
    "primaryKeyword": "mobility equipment for sale in Canada",
    "relatedKeywords": [
      "wheelchairs",
      "mobility scooters"
    ],
    "path": "/buy-and-sell/mobility-equipment",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Mobility%20equipment",
    "localKeywordExample": "wheelchairs in Edmonton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Medical supplies",
    "h1": "Medical Supplies for Sale in Canada",
    "p1": "Check quantities, packaging condition and expiry dates. Confirm the exact product reference before pickup.",
    "metaTitle": "Medical Supplies for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse medical supplies for sale in Canada, including sealed dressings and medical storage supplies. Browse local deals on HitAds.ca.",
    "primaryKeyword": "medical supplies for sale in Canada",
    "relatedKeywords": [
      "sealed dressings",
      "medical storage supplies"
    ],
    "path": "/buy-and-sell/medical-supplies",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Medical%20supplies",
    "localKeywordExample": "sealed dressings in Brampton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Signs & Print Advertising",
    "h1": "Signs & Printing Services in Canada",
    "p1": "Share the artwork size, quantity and deadline. Ask about proofs, outdoor materials and installation.",
    "metaTitle": "Signs & Printing Services in Canada | HitAds.ca",
    "metaDescription": "Explore signs & printing services in Canada, including custom banners and business signs. Browse local deals on HitAds.ca.",
    "primaryKeyword": "signs & printing services in Canada",
    "relatedKeywords": [
      "custom banners",
      "business signs"
    ],
    "path": "/buy-and-sell/signs-print-advertising",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Signs%20%26%20Print%20Advertising",
    "localKeywordExample": "custom banners in Ottawa"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Arts & Crafts",
    "h1": "Arts & Crafts Supplies in Canada",
    "p1": "Compare individual materials with project kits and ask how much yarn, paint or paper is left.",
    "metaTitle": "Arts & Crafts Supplies in Canada | HitAds.ca",
    "metaDescription": "Find arts & crafts supplies in Canada, including craft kits and art supplies. Browse local deals on HitAds.ca.",
    "primaryKeyword": "arts & crafts supplies in Canada",
    "relatedKeywords": [
      "craft kits",
      "art supplies"
    ],
    "path": "/buy-and-sell/arts-crafts",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Arts%20%26%20Crafts",
    "localKeywordExample": "craft kits in Mississauga"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Antiques",
    "h1": "Antiques for Sale in Canada",
    "p1": "Look for maker’s marks and restoration details. Ask for close-ups of joints, finishes and any repairs.",
    "metaTitle": "Antiques for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare antiques for sale in Canada, including antique furniture and vintage ceramics. Browse local deals on HitAds.ca.",
    "primaryKeyword": "antiques for sale in Canada",
    "relatedKeywords": [
      "antique furniture",
      "vintage ceramics"
    ],
    "path": "/buy-and-sell/antiques",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Antiques",
    "localKeywordExample": "antique furniture in Winnipeg"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Books, Music & Movies",
    "h1": "Used Books, Music & Movies in Canada",
    "p1": "Check editions and pressing details. Find out whether the seller will split a collection into smaller lots.",
    "metaTitle": "Used Books, Music & Movies in Canada | HitAds.ca",
    "metaDescription": "Browse used books, music & movies in Canada, including used books and vinyl records. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used books, music & movies in Canada",
    "relatedKeywords": [
      "used books",
      "vinyl records"
    ],
    "path": "/buy-and-sell/books-music-movies",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Books%2C%20Music%20%26%20Movies",
    "localKeywordExample": "used books in Halifax"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "CDs / DVDs / Blu-ray",
    "h1": "Used CDs, DVDs & Blu-rays in Canada",
    "p1": "Confirm the disc region, language and condition. Check whether box sets contain all discs and booklets.",
    "metaTitle": "Used CDs, DVDs & Blu-rays in Canada | HitAds.ca",
    "metaDescription": "Explore used CDs, DVDs & Blu-rays in Canada, including music CDs and Blu-ray movies. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used CDs, DVDs & Blu-rays in Canada",
    "relatedKeywords": [
      "music CDs",
      "Blu-ray movies"
    ],
    "path": "/buy-and-sell/cds-dvds-blu-ray",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=CDs%20%2F%20DVDs%20%2F%20Blu-ray",
    "localKeywordExample": "music CDs in Hamilton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Toys & Games",
    "h1": "Used Toys & Games in Canada",
    "p1": "Check the recommended age and ask whether instructions, playing pieces and accessories are complete.",
    "metaTitle": "Used Toys & Games in Canada | HitAds.ca",
    "metaDescription": "Find used toys & games in Canada, including board games and building sets. Browse local deals on HitAds.ca.",
    "primaryKeyword": "used toys & games in Canada",
    "relatedKeywords": [
      "board games",
      "building sets"
    ],
    "path": "/buy-and-sell/toys-games",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Toys%20%26%20Games",
    "localKeywordExample": "board games in Toronto"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Free Stuff",
    "h1": "Free Stuff in Canada",
    "p1": "See what neighbours are giving away. Confirm pickup times and bring help for larger pieces.",
    "metaTitle": "Free Stuff in Canada | HitAds.ca",
    "metaDescription": "Find free stuff in Canada, including free furniture and free household items. Browse local deals on HitAds.ca.",
    "primaryKeyword": "free stuff in Canada",
    "relatedKeywords": [
      "free furniture",
      "free household items"
    ],
    "path": "/buy-and-sell/free-stuff",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Free%20Stuff",
    "localKeywordExample": "free furniture in Vancouver"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Tickets",
    "h1": "Resale Tickets in Canada",
    "p1": "Confirm the event date and seat details with the seller. Check how the tickets can be transferred.",
    "metaTitle": "Resale Tickets in Canada | HitAds.ca",
    "metaDescription": "Browse resale tickets in Canada, including spare tickets and ticket transfers. Browse local deals on HitAds.ca.",
    "primaryKeyword": "resale tickets in Canada",
    "relatedKeywords": [
      "spare tickets",
      "ticket transfers"
    ],
    "path": "/buy-and-sell/tickets",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Tickets",
    "localKeywordExample": "spare tickets in Calgary"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Garage Sale & Yard Sale",
    "h1": "Garage & Yard Sales in Canada",
    "p1": "Plan your route using sale dates and start times. Check whether the seller has posted a rain date.",
    "metaTitle": "Garage & Yard Sales in Canada | HitAds.ca",
    "metaDescription": "Explore garage & yard sales in Canada, including neighbourhood sales and weekend yard sales. Browse local deals on HitAds.ca.",
    "primaryKeyword": "garage & yard sales in Canada",
    "relatedKeywords": [
      "neighbourhood sales",
      "weekend yard sales"
    ],
    "path": "/buy-and-sell/garage-sale-yard-sale",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Garage%20Sale%20%26%20Yard%20Sale",
    "localKeywordExample": "neighbourhood sales in Edmonton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Estate Sale",
    "h1": "Estate Sales in Canada",
    "p1": "Check viewing hours and pickup deadlines. Ask whether items are individually priced or sold in lots.",
    "metaTitle": "Estate Sales in Canada | HitAds.ca",
    "metaDescription": "Find estate sales in Canada, including estate auctions and household clearances. Browse local deals on HitAds.ca.",
    "primaryKeyword": "estate sales in Canada",
    "relatedKeywords": [
      "estate auctions",
      "household clearances"
    ],
    "path": "/buy-and-sell/estate-sale",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Estate%20Sale",
    "localKeywordExample": "estate auctions in Brampton"
  },
  {
    "category": "Buy & Sell",
    "parentSubcategory": null,
    "subcategory": "Miscellaneous",
    "h1": "Miscellaneous Items for Sale in Canada",
    "p1": "Browse unusual finds and mixed bundles. Ask for an itemized list if the photos leave anything unclear.",
    "metaTitle": "Miscellaneous Items for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare miscellaneous items for sale in Canada, including mixed lots and assorted household goods. Browse local deals on HitAds.ca.",
    "primaryKeyword": "miscellaneous items for sale in Canada",
    "relatedKeywords": [
      "mixed lots",
      "assorted household goods"
    ],
    "path": "/buy-and-sell/miscellaneous",
    "parentCategoryPath": "/buy-and-sell",
    "legacyMenuPath": "/search?cat=Buy%20%26%20Sell&sub=Miscellaneous",
    "localKeywordExample": "mixed lots in Ottawa"
  },
  {
    "category": "Business & Industrial",
    "parentSubcategory": null,
    "subcategory": "Industrial Machinery",
    "h1": "Used Industrial Machinery in Canada",
    "p1": "Review operating hours, power needs and maintenance records. Ask about rigging and removal arrangements.",
    "metaTitle": "Used Industrial Machinery in Canada | HitAds.ca",
    "metaDescription": "Browse used industrial machinery in Canada, including industrial presses and production machinery. Connect with suppliers on HitAds.ca.",
    "primaryKeyword": "used industrial machinery in Canada",
    "relatedKeywords": [
      "industrial presses",
      "production machinery"
    ],
    "path": "/business-industrial/industrial-machinery",
    "parentCategoryPath": "/business-industrial",
    "legacyMenuPath": "/search?cat=Business%20%26%20Industrial&sub=Industrial%20Machinery",
    "localKeywordExample": "industrial presses in Mississauga"
  },
  {
    "category": "Business & Industrial",
    "parentSubcategory": null,
    "subcategory": "Farm & Agricultural Equipment",
    "h1": "Used Farm Equipment in Canada",
    "p1": "Match attachments to your tractor and check operating hours, wear and parts availability.",
    "metaTitle": "Used Farm Equipment in Canada | HitAds.ca",
    "metaDescription": "Explore used farm equipment in Canada, including farm tractors and harvesting equipment. Connect with suppliers on HitAds.ca.",
    "primaryKeyword": "used farm equipment in Canada",
    "relatedKeywords": [
      "farm tractors",
      "harvesting equipment"
    ],
    "path": "/business-industrial/farm-agricultural-equipment",
    "parentCategoryPath": "/business-industrial",
    "legacyMenuPath": "/search?cat=Business%20%26%20Industrial&sub=Farm%20%26%20Agricultural%20Equipment",
    "localKeywordExample": "farm tractors in Winnipeg"
  },
  {
    "category": "Business & Industrial",
    "parentSubcategory": null,
    "subcategory": "Printing & Packaging Equipment",
    "h1": "Printing & Packaging Equipment in Canada",
    "p1": "Compare production speed and material sizes. Request a sample made with your preferred stock.",
    "metaTitle": "Printing & Packaging Equipment in Canada | HitAds.ca",
    "metaDescription": "Find printing & packaging equipment in Canada, including commercial printers and packaging machines. Connect with suppliers on HitAds.ca.",
    "primaryKeyword": "printing & packaging equipment in Canada",
    "relatedKeywords": [
      "commercial printers",
      "packaging machines"
    ],
    "path": "/business-industrial/printing-packaging-equipment",
    "parentCategoryPath": "/business-industrial",
    "legacyMenuPath": "/search?cat=Business%20%26%20Industrial&sub=Printing%20%26%20Packaging%20Equipment",
    "localKeywordExample": "commercial printers in Halifax"
  },
  {
    "category": "Business & Industrial",
    "parentSubcategory": null,
    "subcategory": "Food & Beverage Business Supplies",
    "h1": "Food & Beverage Business Supplies in Canada",
    "p1": "Check equipment dimensions and order quantities against your kitchen layout and storage capacity.",
    "metaTitle": "Food & Beverage Business Supplies in Canada | HitAds.ca",
    "metaDescription": "Compare food & beverage business supplies in Canada, including restaurant supplies and café equipment. Connect with suppliers on HitAds.ca.",
    "primaryKeyword": "food & beverage business supplies in Canada",
    "relatedKeywords": [
      "restaurant supplies",
      "café equipment"
    ],
    "path": "/business-industrial/food-beverage-business-supplies",
    "parentCategoryPath": "/business-industrial",
    "legacyMenuPath": "/search?cat=Business%20%26%20Industrial&sub=Food%20%26%20Beverage%20Business%20Supplies",
    "localKeywordExample": "restaurant supplies in Hamilton"
  },
  {
    "category": "Business & Industrial",
    "parentSubcategory": null,
    "subcategory": "Safety & Security Equipment",
    "h1": "Safety & Security Equipment in Canada",
    "p1": "Compare model specifications and installation requirements. Check what mounting hardware and documentation are supplied.",
    "metaTitle": "Safety & Security Equipment in Canada | HitAds.ca",
    "metaDescription": "Browse safety & security equipment in Canada, including workplace signage and access control systems. Connect with suppliers on HitAds.ca.",
    "primaryKeyword": "safety & security equipment in Canada",
    "relatedKeywords": [
      "workplace signage",
      "access control systems"
    ],
    "path": "/business-industrial/safety-security-equipment",
    "parentCategoryPath": "/business-industrial",
    "legacyMenuPath": "/search?cat=Business%20%26%20Industrial&sub=Safety%20%26%20Security%20Equipment",
    "localKeywordExample": "workplace signage in Toronto"
  },
  {
    "category": "Business & Industrial",
    "parentSubcategory": null,
    "subcategory": "Liquidation & Wholesale Lots",
    "h1": "Wholesale & Liquidation Lots in Canada",
    "p1": "Request a manifest and condition breakdown. Include freight and storage when comparing cost per unit.",
    "metaTitle": "Wholesale & Liquidation Lots in Canada | HitAds.ca",
    "metaDescription": "Explore wholesale & liquidation lots in Canada, including surplus inventory and wholesale pallets. Connect with suppliers on HitAds.ca.",
    "primaryKeyword": "wholesale & liquidation lots in Canada",
    "relatedKeywords": [
      "surplus inventory",
      "wholesale pallets"
    ],
    "path": "/business-industrial/liquidation-wholesale-lots",
    "parentCategoryPath": "/business-industrial",
    "legacyMenuPath": "/search?cat=Business%20%26%20Industrial&sub=Liquidation%20%26%20Wholesale%20Lots",
    "localKeywordExample": "surplus inventory in Vancouver"
  },
  {
    "category": "Business & Industrial",
    "parentSubcategory": null,
    "subcategory": "Other Business & Industrial",
    "h1": "Business Equipment & Supplies in Canada",
    "p1": "Setting up a shop? Check which drawers, stands and accessories come with each piece of equipment.",
    "metaTitle": "Business Equipment & Supplies in Canada | HitAds.ca",
    "metaDescription": "Find business equipment & supplies in Canada, including used cash registers and shop fixtures. Connect with suppliers on HitAds.ca.",
    "primaryKeyword": "business equipment & supplies in Canada",
    "relatedKeywords": [
      "used cash registers",
      "shop fixtures"
    ],
    "path": "/business-industrial/other-business-industrial",
    "parentCategoryPath": "/business-industrial",
    "legacyMenuPath": "/search?cat=Business%20%26%20Industrial&sub=Other%20Business%20%26%20Industrial",
    "localKeywordExample": "used cash registers in Calgary"
  },
  {
    "category": "Community",
    "parentSubcategory": null,
    "subcategory": "Events",
    "h1": "Local Community Events in Canada",
    "p1": "Find out what is happening close to home. Check meeting points, start times and registration details.",
    "metaTitle": "Local Community Events in Canada | HitAds.ca",
    "metaDescription": "Compare local community events in Canada, including neighbourhood gatherings and community fairs. Connect with your community on HitAds.ca.",
    "primaryKeyword": "local community events in Canada",
    "relatedKeywords": [
      "neighbourhood gatherings",
      "community fairs"
    ],
    "path": "/community/events",
    "parentCategoryPath": "/community",
    "legacyMenuPath": "/search?cat=Community&sub=Events",
    "localKeywordExample": "neighbourhood gatherings in Edmonton"
  },
  {
    "category": "Community",
    "parentSubcategory": null,
    "subcategory": "Volunteers",
    "h1": "Volunteer Opportunities in Canada",
    "p1": "Choose a cause and a schedule you can maintain. Ask about training and the time commitment.",
    "metaTitle": "Volunteer Opportunities in Canada | HitAds.ca",
    "metaDescription": "Browse volunteer opportunities in Canada, including community volunteering and volunteer shifts. Connect with your community on HitAds.ca.",
    "primaryKeyword": "volunteer opportunities in Canada",
    "relatedKeywords": [
      "community volunteering",
      "volunteer shifts"
    ],
    "path": "/community/volunteers",
    "parentCategoryPath": "/community",
    "legacyMenuPath": "/search?cat=Community&sub=Volunteers",
    "localKeywordExample": "community volunteering in Brampton"
  },
  {
    "category": "Community",
    "parentSubcategory": null,
    "subcategory": "Lost & Found",
    "h1": "Lost & Found Listings in Canada",
    "p1": "Search by neighbourhood and date. Keep one identifying detail private so an owner can confirm a match.",
    "metaTitle": "Lost & Found Listings in Canada | HitAds.ca",
    "metaDescription": "Explore lost & found listings in Canada, including lost items and found keys. Connect with your community on HitAds.ca.",
    "primaryKeyword": "lost & found listings in Canada",
    "relatedKeywords": [
      "lost items",
      "found keys"
    ],
    "path": "/community/lost-found",
    "parentCategoryPath": "/community",
    "legacyMenuPath": "/search?cat=Community&sub=Lost%20%26%20Found",
    "localKeywordExample": "lost items in Ottawa"
  },
  {
    "category": "Community",
    "parentSubcategory": null,
    "subcategory": "Local News",
    "h1": "Local News & Notices in Canada",
    "p1": "Look for recent announcements in your area and check the date and source of each notice.",
    "metaTitle": "Local News & Notices in Canada | HitAds.ca",
    "metaDescription": "Find local news & notices in Canada, including community announcements and neighbourhood updates. Connect with your community on HitAds.ca.",
    "primaryKeyword": "local news & notices in Canada",
    "relatedKeywords": [
      "community announcements",
      "neighbourhood updates"
    ],
    "path": "/community/local-news",
    "parentCategoryPath": "/community",
    "legacyMenuPath": "/search?cat=Community&sub=Local%20News",
    "localKeywordExample": "community announcements in Mississauga"
  },
  {
    "category": "Community",
    "parentSubcategory": null,
    "subcategory": "Networking",
    "h1": "Local Networking Groups in Canada",
    "p1": "Compare industries, meeting formats and membership requirements before introducing yourself.",
    "metaTitle": "Local Networking Groups in Canada | HitAds.ca",
    "metaDescription": "Compare local networking groups in Canada, including professional meetups and business networking. Connect with your community on HitAds.ca.",
    "primaryKeyword": "local networking groups in Canada",
    "relatedKeywords": [
      "professional meetups",
      "business networking"
    ],
    "path": "/community/networking",
    "parentCategoryPath": "/community",
    "legacyMenuPath": "/search?cat=Community&sub=Networking",
    "localKeywordExample": "professional meetups in Winnipeg"
  },
  {
    "category": "Community",
    "parentSubcategory": null,
    "subcategory": "Artists",
    "h1": "Local Artists in Canada",
    "p1": "Browse portfolios to find a style you like. Share the size, medium and deadline for a commission.",
    "metaTitle": "Local Artists in Canada | HitAds.ca",
    "metaDescription": "Browse local artists in Canada, including portrait artists and art commissions. Connect with your community on HitAds.ca.",
    "primaryKeyword": "local artists in Canada",
    "relatedKeywords": [
      "portrait artists",
      "art commissions"
    ],
    "path": "/community/artists",
    "parentCategoryPath": "/community",
    "legacyMenuPath": "/search?cat=Community&sub=Artists",
    "localKeywordExample": "portrait artists in Halifax"
  },
  {
    "category": "Community",
    "parentSubcategory": null,
    "subcategory": "Musicians",
    "h1": "Local Musicians in Canada",
    "p1": "Match genres and instruments with rehearsal schedules. Share a recording when contacting a potential bandmate.",
    "metaTitle": "Local Musicians in Canada | HitAds.ca",
    "metaDescription": "Explore local musicians in Canada, including band members wanted and session musicians. Connect with your community on HitAds.ca.",
    "primaryKeyword": "local musicians in Canada",
    "relatedKeywords": [
      "band members wanted",
      "session musicians"
    ],
    "path": "/community/musicians",
    "parentCategoryPath": "/community",
    "legacyMenuPath": "/search?cat=Community&sub=Musicians",
    "localKeywordExample": "band members wanted in Hamilton"
  },
  {
    "category": "Community",
    "parentSubcategory": null,
    "subcategory": "Activity Partners",
    "h1": "Activity Partners in Canada",
    "p1": "Find someone who shares your interests and pace. Agree on a public meeting place and a regular time.",
    "metaTitle": "Activity Partners in Canada | HitAds.ca",
    "metaDescription": "Find activity partners in Canada, including hiking partners and sports buddies. Connect with your community on HitAds.ca.",
    "primaryKeyword": "activity partners in Canada",
    "relatedKeywords": [
      "hiking partners",
      "sports buddies"
    ],
    "path": "/community/activity-partners",
    "parentCategoryPath": "/community",
    "legacyMenuPath": "/search?cat=Community&sub=Activity%20Partners",
    "localKeywordExample": "hiking partners in Toronto"
  },
  {
    "category": "Pets",
    "parentSubcategory": null,
    "subcategory": "Dogs & Puppies",
    "h1": "Dogs & Puppies for Sale in Canada",
    "p1": "Ask about temperament, exercise needs and health records. Arrange a meeting to learn how the dog responds to people.",
    "metaTitle": "Dogs & Puppies for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare dogs & puppies for sale in Canada, including puppies for sale and adult dogs. Explore local listings on HitAds.ca.",
    "primaryKeyword": "dogs & puppies for sale in Canada",
    "relatedKeywords": [
      "puppies for sale",
      "adult dogs"
    ],
    "path": "/pets/dogs-puppies",
    "parentCategoryPath": "/pets",
    "legacyMenuPath": "/search?cat=Pets&sub=Dogs%20%26%20Puppies",
    "localKeywordExample": "puppies for sale in Vancouver"
  },
  {
    "category": "Pets",
    "parentSubcategory": null,
    "subcategory": "Cats & Kittens",
    "h1": "Cats & Kittens for Sale in Canada",
    "p1": "Check age, social habits and experience with other pets. Ask about veterinary records and daily routines.",
    "metaTitle": "Cats & Kittens for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse cats & kittens for sale in Canada, including kittens for sale and adult cats. Explore local listings on HitAds.ca.",
    "primaryKeyword": "cats & kittens for sale in Canada",
    "relatedKeywords": [
      "kittens for sale",
      "adult cats"
    ],
    "path": "/pets/cats-kittens",
    "parentCategoryPath": "/pets",
    "legacyMenuPath": "/search?cat=Pets&sub=Cats%20%26%20Kittens",
    "localKeywordExample": "kittens for sale in Calgary"
  },
  {
    "category": "Pets",
    "parentSubcategory": null,
    "subcategory": "Fish",
    "h1": "Aquarium Fish for Sale in Canada",
    "p1": "Check adult size and water conditions against your aquarium. Ask what the fish currently eat.",
    "metaTitle": "Aquarium Fish for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore aquarium fish for sale in Canada, including freshwater fish and tropical fish. Explore local listings on HitAds.ca.",
    "primaryKeyword": "aquarium fish for sale in Canada",
    "relatedKeywords": [
      "freshwater fish",
      "tropical fish"
    ],
    "path": "/pets/fish",
    "parentCategoryPath": "/pets",
    "legacyMenuPath": "/search?cat=Pets&sub=Fish",
    "localKeywordExample": "freshwater fish in Edmonton"
  },
  {
    "category": "Pets",
    "parentSubcategory": null,
    "subcategory": "Birds",
    "h1": "Pet Birds for Sale in Canada",
    "p1": "Consider space, noise and daily interaction. Ask about the bird’s age and handling experience.",
    "metaTitle": "Pet Birds for Sale in Canada | HitAds.ca",
    "metaDescription": "Find pet birds for sale in Canada, including budgies and cockatiels. Explore local listings on HitAds.ca.",
    "primaryKeyword": "pet birds for sale in Canada",
    "relatedKeywords": [
      "budgies",
      "cockatiels"
    ],
    "path": "/pets/birds",
    "parentCategoryPath": "/pets",
    "legacyMenuPath": "/search?cat=Pets&sub=Birds",
    "localKeywordExample": "budgies in Brampton"
  },
  {
    "category": "Pets",
    "parentSubcategory": null,
    "subcategory": "Pet Services",
    "h1": "Pet Care Services in Canada",
    "p1": "Share your pet’s routine and temperament. Ask about appointment length and pickup arrangements.",
    "metaTitle": "Pet Care Services in Canada | HitAds.ca",
    "metaDescription": "Compare pet care services in Canada, including dog walking and pet grooming. Explore local listings on HitAds.ca.",
    "primaryKeyword": "pet care services in Canada",
    "relatedKeywords": [
      "dog walking",
      "pet grooming"
    ],
    "path": "/pets/pet-services",
    "parentCategoryPath": "/pets",
    "legacyMenuPath": "/search?cat=Pets&sub=Pet%20Services",
    "localKeywordExample": "dog walking in Ottawa"
  },
  {
    "category": "Pets",
    "parentSubcategory": null,
    "subcategory": "Pet Accessories",
    "h1": "Pet Accessories for Sale in Canada",
    "p1": "Compare measurements with your pet’s size and available space. Ask about cleaning and assembly.",
    "metaTitle": "Pet Accessories for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse pet accessories for sale in Canada, including dog crates and cat trees. Explore local listings on HitAds.ca.",
    "primaryKeyword": "pet accessories for sale in Canada",
    "relatedKeywords": [
      "dog crates",
      "cat trees"
    ],
    "path": "/pets/pet-accessories",
    "parentCategoryPath": "/pets",
    "legacyMenuPath": "/search?cat=Pets&sub=Pet%20Accessories",
    "localKeywordExample": "dog crates in Mississauga"
  },
  {
    "category": "Pets",
    "parentSubcategory": null,
    "subcategory": "Pet Adoption",
    "h1": "Pet Adoption in Canada",
    "p1": "Learn about each animal’s background and the home it needs. Ask the rescue or owner about introductions and adoption steps.",
    "metaTitle": "Pet Adoption in Canada | HitAds.ca",
    "metaDescription": "Explore pet adoption in Canada, including rescue dogs and cats for adoption. Explore local listings on HitAds.ca.",
    "primaryKeyword": "pet adoption in Canada",
    "relatedKeywords": [
      "rescue dogs",
      "cats for adoption"
    ],
    "path": "/pets/pet-adoption",
    "parentCategoryPath": "/pets",
    "legacyMenuPath": "/search?cat=Pets&sub=Pet%20Adoption",
    "localKeywordExample": "rescue dogs in Winnipeg"
  },
  {
    "category": "Home & Garden",
    "parentSubcategory": null,
    "subcategory": "Furniture",
    "h1": "Living Room & Bedroom Furniture in Canada",
    "p1": "Plan the room around your largest piece. Compare bed sizes, sofa depths and storage options before choosing a set.",
    "metaTitle": "Living Room & Bedroom Furniture in Canada | HitAds.ca",
    "metaDescription": "Find living room & bedroom furniture in Canada, including bedroom sets and living room furniture. See local listings on HitAds.ca.",
    "primaryKeyword": "living room & bedroom furniture in Canada",
    "relatedKeywords": [
      "bedroom sets",
      "living room furniture"
    ],
    "path": "/home-garden/furniture",
    "parentCategoryPath": "/home-garden",
    "legacyMenuPath": "/search?cat=Home%20%26%20Garden&sub=Furniture",
    "localKeywordExample": "bedroom sets in Halifax"
  },
  {
    "category": "Home & Garden",
    "parentSubcategory": null,
    "subcategory": "Gardening",
    "h1": "Gardening Supplies in Canada",
    "p1": "Match planters and tools to the size of your garden, whether you have a balcony or a full backyard.",
    "metaTitle": "Gardening Supplies in Canada | HitAds.ca",
    "metaDescription": "Compare gardening supplies in Canada, including garden tools and plant pots. See local listings on HitAds.ca.",
    "primaryKeyword": "gardening supplies in Canada",
    "relatedKeywords": [
      "garden tools",
      "plant pots"
    ],
    "path": "/home-garden/gardening",
    "parentCategoryPath": "/home-garden",
    "legacyMenuPath": "/search?cat=Home%20%26%20Garden&sub=Gardening",
    "localKeywordExample": "garden tools in Hamilton"
  },
  {
    "category": "Home & Garden",
    "parentSubcategory": null,
    "subcategory": "Kitchen",
    "h1": "Kitchenware & Cookware in Canada",
    "p1": "Check pan sizes and cooktop compatibility. Ask which lids and utensils are part of the set.",
    "metaTitle": "Kitchenware & Cookware in Canada | HitAds.ca",
    "metaDescription": "Browse kitchenware & cookware in Canada, including pots and pans and kitchen utensils. See local listings on HitAds.ca.",
    "primaryKeyword": "kitchenware & cookware in Canada",
    "relatedKeywords": [
      "pots and pans",
      "kitchen utensils"
    ],
    "path": "/home-garden/kitchen",
    "parentCategoryPath": "/home-garden",
    "legacyMenuPath": "/search?cat=Home%20%26%20Garden&sub=Kitchen",
    "localKeywordExample": "pots and pans in Toronto"
  },
  {
    "category": "Home & Garden",
    "parentSubcategory": null,
    "subcategory": "Lighting",
    "h1": "Home Lighting in Canada",
    "p1": "Compare fixture dimensions, cord length and bulb type. Check whether shades and mounting parts are included.",
    "metaTitle": "Home Lighting in Canada | HitAds.ca",
    "metaDescription": "Explore home lighting in Canada, including pendant lights and floor lamps. See local listings on HitAds.ca.",
    "primaryKeyword": "home lighting in Canada",
    "relatedKeywords": [
      "pendant lights",
      "floor lamps"
    ],
    "path": "/home-garden/lighting",
    "parentCategoryPath": "/home-garden",
    "legacyMenuPath": "/search?cat=Home%20%26%20Garden&sub=Lighting",
    "localKeywordExample": "pendant lights in Vancouver"
  },
  {
    "category": "Home & Garden",
    "parentSubcategory": null,
    "subcategory": "Outdoor",
    "h1": "Outdoor & Patio Furniture in Canada",
    "p1": "Measure your deck and leave room to move chairs. Ask how the furniture was stored over winter.",
    "metaTitle": "Outdoor & Patio Furniture in Canada | HitAds.ca",
    "metaDescription": "Find outdoor & patio furniture in Canada, including patio sets and outdoor seating. See local listings on HitAds.ca.",
    "primaryKeyword": "outdoor & patio furniture in Canada",
    "relatedKeywords": [
      "patio sets",
      "outdoor seating"
    ],
    "path": "/home-garden/outdoor",
    "parentCategoryPath": "/home-garden",
    "legacyMenuPath": "/search?cat=Home%20%26%20Garden&sub=Outdoor",
    "localKeywordExample": "patio sets in Calgary"
  },
  {
    "category": "Home & Garden",
    "parentSubcategory": null,
    "subcategory": "Renovation Materials",
    "h1": "Renovation Materials in Canada",
    "p1": "Calculate the area you need to cover and check that the available boxes share a colour and batch number.",
    "metaTitle": "Renovation Materials in Canada | HitAds.ca",
    "metaDescription": "Compare renovation materials in Canada, including surplus flooring and leftover tiles. See local listings on HitAds.ca.",
    "primaryKeyword": "renovation materials in Canada",
    "relatedKeywords": [
      "surplus flooring",
      "leftover tiles"
    ],
    "path": "/home-garden/renovation-materials",
    "parentCategoryPath": "/home-garden",
    "legacyMenuPath": "/search?cat=Home%20%26%20Garden&sub=Renovation%20Materials",
    "localKeywordExample": "surplus flooring in Edmonton"
  },
  {
    "category": "Home & Garden",
    "parentSubcategory": null,
    "subcategory": "Home Improvement",
    "h1": "Home Improvement Supplies in Canada",
    "p1": "Bring your measurements when comparing fittings. Confirm the spacing of mounting holes and available quantities.",
    "metaTitle": "Home Improvement Supplies in Canada | HitAds.ca",
    "metaDescription": "Browse home improvement supplies in Canada, including cabinet hardware and shelving kits. See local listings on HitAds.ca.",
    "primaryKeyword": "home improvement supplies in Canada",
    "relatedKeywords": [
      "cabinet hardware",
      "shelving kits"
    ],
    "path": "/home-garden/home-improvement",
    "parentCategoryPath": "/home-garden",
    "legacyMenuPath": "/search?cat=Home%20%26%20Garden&sub=Home%20Improvement",
    "localKeywordExample": "cabinet hardware in Brampton"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Laptops",
    "h1": "Used Laptops for Sale in Canada",
    "p1": "Compare processor generation, memory and battery cycles. Check the ports you need for an external display.",
    "metaTitle": "Used Laptops for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore used laptops for sale in Canada, including used MacBooks and business laptops. Compare models on HitAds.ca.",
    "primaryKeyword": "used laptops for sale in Canada",
    "relatedKeywords": [
      "used MacBooks",
      "business laptops"
    ],
    "path": "/electronics-computers/laptops",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Laptops",
    "localKeywordExample": "used MacBooks in Ottawa"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Desktop Computers",
    "h1": "Used Desktop Computers in Canada",
    "p1": "Choose between a compact desktop and an expandable tower. Check memory slots and drive capacity.",
    "metaTitle": "Used Desktop Computers in Canada | HitAds.ca",
    "metaDescription": "Find used desktop computers in Canada, including office PCs and all-in-one computers. Compare models on HitAds.ca.",
    "primaryKeyword": "used desktop computers in Canada",
    "relatedKeywords": [
      "office PCs",
      "all-in-one computers"
    ],
    "path": "/electronics-computers/desktop-computers",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Desktop%20Computers",
    "localKeywordExample": "office PCs in Mississauga"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Gaming PCs",
    "h1": "Gaming PCs for Sale in Canada",
    "p1": "Compare the exact graphics card and CPU against the games you play. Ask about cooling and power supply capacity.",
    "metaTitle": "Gaming PCs for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare gaming PCs for sale in Canada, including custom gaming rigs and prebuilt gaming PCs. Compare models on HitAds.ca.",
    "primaryKeyword": "gaming PCs for sale in Canada",
    "relatedKeywords": [
      "custom gaming rigs",
      "prebuilt gaming PCs"
    ],
    "path": "/electronics-computers/gaming-pcs",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Gaming%20PCs",
    "localKeywordExample": "custom gaming rigs in Winnipeg"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Tablets",
    "h1": "Used Tablets for Sale in Canada",
    "p1": "Compare screen size and storage. Check whether the model supports cellular data or your preferred stylus.",
    "metaTitle": "Used Tablets for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse used tablets for sale in Canada, including used iPads and Android tablets. Compare models on HitAds.ca.",
    "primaryKeyword": "used tablets for sale in Canada",
    "relatedKeywords": [
      "used iPads",
      "Android tablets"
    ],
    "path": "/electronics-computers/tablets",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Tablets",
    "localKeywordExample": "used iPads in Halifax"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Mobile Phones",
    "h1": "Used Mobile Phones for Sale in Canada",
    "p1": "Confirm the model, storage and carrier compatibility. Ask to test the screen, cameras and charging port.",
    "metaTitle": "Used Mobile Phones for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore used mobile phones for sale in Canada, including unlocked iPhones and used Samsung phones. Compare models on HitAds.ca.",
    "primaryKeyword": "used mobile phones for sale in Canada",
    "relatedKeywords": [
      "unlocked iPhones",
      "used Samsung phones"
    ],
    "path": "/electronics-computers/mobile-phones",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Mobile%20Phones",
    "localKeywordExample": "unlocked iPhones in Hamilton"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "TVs",
    "h1": "Smart TVs for Sale in Canada",
    "p1": "Match screen size to viewing distance and check HDMI inputs, refresh rate and app support.",
    "metaTitle": "Smart TVs for Sale in Canada | HitAds.ca",
    "metaDescription": "Find smart TVs for sale in Canada, including 4K TVs and OLED televisions. Compare models on HitAds.ca.",
    "primaryKeyword": "smart TVs for sale in Canada",
    "relatedKeywords": [
      "4K TVs",
      "OLED televisions"
    ],
    "path": "/electronics-computers/tvs",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=TVs",
    "localKeywordExample": "4K TVs in Toronto"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Audio Systems",
    "h1": "Home Audio Systems in Canada",
    "p1": "Match the inputs to your audio source. Ask to hear both channels and check what speaker cables are included.",
    "metaTitle": "Home Audio Systems in Canada | HitAds.ca",
    "metaDescription": "Compare home audio systems in Canada, including Bluetooth speakers and stereo receivers. Compare models on HitAds.ca.",
    "primaryKeyword": "home audio systems in Canada",
    "relatedKeywords": [
      "Bluetooth speakers",
      "stereo receivers"
    ],
    "path": "/electronics-computers/audio-systems",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Audio%20Systems",
    "localKeywordExample": "Bluetooth speakers in Vancouver"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Gaming Consoles",
    "h1": "Used Gaming Consoles in Canada",
    "p1": "Check the console generation and disc support. Test each controller and confirm the included games.",
    "metaTitle": "Used Gaming Consoles in Canada | HitAds.ca",
    "metaDescription": "Browse used gaming consoles in Canada, including used PlayStation consoles and Xbox consoles. Compare models on HitAds.ca.",
    "primaryKeyword": "used gaming consoles in Canada",
    "relatedKeywords": [
      "used PlayStation consoles",
      "Xbox consoles"
    ],
    "path": "/electronics-computers/gaming-consoles",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Gaming%20Consoles",
    "localKeywordExample": "used PlayStation consoles in Calgary"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Smart Watches",
    "h1": "Used Smartwatches in Canada",
    "p1": "Check phone compatibility, case size and battery condition. Confirm the watch can pair with your device.",
    "metaTitle": "Used Smartwatches in Canada | HitAds.ca",
    "metaDescription": "Explore used smartwatches in Canada, including used Apple Watches and fitness watches. Compare models on HitAds.ca.",
    "primaryKeyword": "used smartwatches in Canada",
    "relatedKeywords": [
      "used Apple Watches",
      "fitness watches"
    ],
    "path": "/electronics-computers/smart-watches",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Smart%20Watches",
    "localKeywordExample": "used Apple Watches in Edmonton"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Drones",
    "h1": "Drones for Sale in Canada",
    "p1": "Compare flight time and camera features. Ask about previous repairs and the condition of spare batteries.",
    "metaTitle": "Drones for Sale in Canada | HitAds.ca",
    "metaDescription": "Find drones for sale in Canada, including camera drones and mini drones. Compare models on HitAds.ca.",
    "primaryKeyword": "drones for sale in Canada",
    "relatedKeywords": [
      "camera drones",
      "mini drones"
    ],
    "path": "/electronics-computers/drones",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Drones",
    "localKeywordExample": "camera drones in Brampton"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Cameras & Camcorders",
    "h1": "Used Cameras & Camcorders in Canada",
    "p1": "Check lens mount, shutter count and recording formats. Ask for a recent sample photo or video.",
    "metaTitle": "Used Cameras & Camcorders in Canada | HitAds.ca",
    "metaDescription": "Compare used cameras & camcorders in Canada, including mirrorless cameras and video cameras. Compare models on HitAds.ca.",
    "primaryKeyword": "used cameras & camcorders in Canada",
    "relatedKeywords": [
      "mirrorless cameras",
      "video cameras"
    ],
    "path": "/electronics-computers/cameras-camcorders",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Cameras%20%26%20Camcorders",
    "localKeywordExample": "mirrorless cameras in Ottawa"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Computer Parts & Accessories",
    "h1": "Computer Parts & Accessories in Canada",
    "p1": "Verify socket, connector and case compatibility before buying components for an upgrade.",
    "metaTitle": "Computer Parts & Accessories in Canada | HitAds.ca",
    "metaDescription": "Browse computer parts & accessories in Canada, including graphics cards and computer monitors. Compare models on HitAds.ca.",
    "primaryKeyword": "computer parts & accessories in Canada",
    "relatedKeywords": [
      "graphics cards",
      "computer monitors"
    ],
    "path": "/electronics-computers/computer-parts-accessories",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Computer%20Parts%20%26%20Accessories",
    "localKeywordExample": "graphics cards in Mississauga"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Printers & Scanners",
    "h1": "Printers & Scanners for Sale in Canada",
    "p1": "Compare page counts and replacement cartridge costs. Request a test print or scan to check output quality.",
    "metaTitle": "Printers & Scanners for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore printers & scanners for sale in Canada, including laser printers and document scanners. Compare models on HitAds.ca.",
    "primaryKeyword": "printers & scanners for sale in Canada",
    "relatedKeywords": [
      "laser printers",
      "document scanners"
    ],
    "path": "/electronics-computers/printers-scanners",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Printers%20%26%20Scanners",
    "localKeywordExample": "laser printers in Winnipeg"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Networking Equipment",
    "h1": "Networking Equipment in Canada",
    "p1": "Plan coverage and count wired devices. Compare port speeds and support for your internet connection.",
    "metaTitle": "Networking Equipment in Canada | HitAds.ca",
    "metaDescription": "Find networking equipment in Canada, including Wi-Fi routers and network switches. Compare models on HitAds.ca.",
    "primaryKeyword": "networking equipment in Canada",
    "relatedKeywords": [
      "Wi-Fi routers",
      "network switches"
    ],
    "path": "/electronics-computers/networking-equipment",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Networking%20Equipment",
    "localKeywordExample": "Wi-Fi routers in Halifax"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Smart Home Devices",
    "h1": "Smart Home Devices in Canada",
    "p1": "Check whether the device works with your home platform and requires a separate hub.",
    "metaTitle": "Smart Home Devices in Canada | HitAds.ca",
    "metaDescription": "Compare smart home devices in Canada, including smart thermostats and smart lighting. Compare models on HitAds.ca.",
    "primaryKeyword": "smart home devices in Canada",
    "relatedKeywords": [
      "smart thermostats",
      "smart lighting"
    ],
    "path": "/electronics-computers/smart-home-devices",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Smart%20Home%20Devices",
    "localKeywordExample": "smart thermostats in Hamilton"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Video Games",
    "h1": "Used Video Games in Canada",
    "p1": "Match the game edition to your console. Ask whether any advertised extras require a one-time download code.",
    "metaTitle": "Used Video Games in Canada | HitAds.ca",
    "metaDescription": "Browse used video games in Canada, including console games and retro games. Compare models on HitAds.ca.",
    "primaryKeyword": "used video games in Canada",
    "relatedKeywords": [
      "console games",
      "retro games"
    ],
    "path": "/electronics-computers/video-games",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Video%20Games",
    "localKeywordExample": "console games in Toronto"
  },
  {
    "category": "Electronics & Computers",
    "parentSubcategory": null,
    "subcategory": "Miscellaneous Electronics",
    "h1": "Electronic Parts & Gadgets in Canada",
    "p1": "Look for model numbers and clear photos of connectors. Compare the specifications with the device you own.",
    "metaTitle": "Electronic Parts & Gadgets in Canada | HitAds.ca",
    "metaDescription": "Explore electronic parts & gadgets in Canada, including power adapters and electronic components. Compare models on HitAds.ca.",
    "primaryKeyword": "electronic parts & gadgets in Canada",
    "relatedKeywords": [
      "power adapters",
      "electronic components"
    ],
    "path": "/electronics-computers/miscellaneous-electronics",
    "parentCategoryPath": "/electronics-computers",
    "legacyMenuPath": "/search?cat=Electronics%20%26%20Computers&sub=Miscellaneous%20Electronics",
    "localKeywordExample": "power adapters in Vancouver"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Men’s Clothing",
    "h1": "Second-Hand Men’s Clothing in Canada",
    "p1": "Compare shoulder width, sleeve length and inseam with something you already wear. Ask about tailoring.",
    "metaTitle": "Second-Hand Men’s Clothing in Canada | HitAds.ca",
    "metaDescription": "Find second-hand men’s clothing in Canada, including men’s jackets and used menswear. Discover local listings on HitAds.ca.",
    "primaryKeyword": "second-hand men’s clothing in Canada",
    "relatedKeywords": [
      "men’s jackets",
      "used menswear"
    ],
    "path": "/fashion-beauty/mens-clothing",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Men%E2%80%99s%20Clothing",
    "localKeywordExample": "men’s jackets in Calgary"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Women’s Clothing",
    "h1": "Second-Hand Women’s Clothing in Canada",
    "p1": "Check garment measurements and fabric details. Ask for photos of the lining and any alterations.",
    "metaTitle": "Second-Hand Women’s Clothing in Canada | HitAds.ca",
    "metaDescription": "Compare second-hand women’s clothing in Canada, including pre-owned dresses and women’s coats. Discover local listings on HitAds.ca.",
    "primaryKeyword": "second-hand women’s clothing in Canada",
    "relatedKeywords": [
      "pre-owned dresses",
      "women’s coats"
    ],
    "path": "/fashion-beauty/womens-clothing",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Women%E2%80%99s%20Clothing",
    "localKeywordExample": "pre-owned dresses in Edmonton"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Kids Clothing",
    "h1": "Second-Hand Kids’ Clothing in Canada",
    "p1": "Compare sizes across brands and seasons. Check cuffs, knees and zippers for wear.",
    "metaTitle": "Second-Hand Kids’ Clothing in Canada | HitAds.ca",
    "metaDescription": "Browse second-hand kids’ clothing in Canada, including children’s clothing bundles and kids’ winter coats. Discover local listings on HitAds.ca.",
    "primaryKeyword": "second-hand kids’ clothing in Canada",
    "relatedKeywords": [
      "children’s clothing bundles",
      "kids’ winter coats"
    ],
    "path": "/fashion-beauty/kids-clothing",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Kids%20Clothing",
    "localKeywordExample": "children’s clothing bundles in Brampton"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Shoes & Footwear",
    "h1": "Shoes & Footwear for Sale in Canada",
    "p1": "Check the sizing system and insole length. Ask for photos of the tread and heels.",
    "metaTitle": "Shoes & Footwear for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore shoes & footwear for sale in Canada, including used sneakers and winter boots. Discover local listings on HitAds.ca.",
    "primaryKeyword": "shoes & footwear for sale in Canada",
    "relatedKeywords": [
      "used sneakers",
      "winter boots"
    ],
    "path": "/fashion-beauty/shoes-footwear",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Shoes%20%26%20Footwear",
    "localKeywordExample": "used sneakers in Ottawa"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Bags & Wallets",
    "h1": "Bags & Wallets for Sale in Canada",
    "p1": "Check strap length, lining and pocket dimensions. Ask for close-ups of corners and closures.",
    "metaTitle": "Bags & Wallets for Sale in Canada | HitAds.ca",
    "metaDescription": "Find bags & wallets for sale in Canada, including pre-owned handbags and leather wallets. Discover local listings on HitAds.ca.",
    "primaryKeyword": "bags & wallets for sale in Canada",
    "relatedKeywords": [
      "pre-owned handbags",
      "leather wallets"
    ],
    "path": "/fashion-beauty/bags-wallets",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Bags%20%26%20Wallets",
    "localKeywordExample": "pre-owned handbags in Mississauga"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Jewelry",
    "h1": "Jewellery for Sale in Canada",
    "p1": "Compare ring sizes and chain lengths. Ask for clear photos of hallmarks and clasp condition.",
    "metaTitle": "Jewellery for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare jewellery for sale in Canada, including rings and necklaces. Discover local listings on HitAds.ca.",
    "primaryKeyword": "jewellery for sale in Canada",
    "relatedKeywords": [
      "rings",
      "necklaces"
    ],
    "path": "/fashion-beauty/jewelry",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Jewelry",
    "localKeywordExample": "rings in Winnipeg"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Watches",
    "h1": "Watches for Sale in Canada",
    "p1": "Check the reference number, case diameter and service history. Ask about spare links and original paperwork.",
    "metaTitle": "Watches for Sale in Canada | HitAds.ca",
    "metaDescription": "Browse watches for sale in Canada, including vintage watches and mechanical watches. Discover local listings on HitAds.ca.",
    "primaryKeyword": "watches for sale in Canada",
    "relatedKeywords": [
      "vintage watches",
      "mechanical watches"
    ],
    "path": "/fashion-beauty/watches",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Watches",
    "localKeywordExample": "vintage watches in Halifax"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Sunglasses",
    "h1": "Sunglasses for Sale in Canada",
    "p1": "Match bridge and temple measurements to a comfortable pair. Inspect lens photos for scratches.",
    "metaTitle": "Sunglasses for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore sunglasses for sale in Canada, including designer sunglasses and polarized sunglasses. Discover local listings on HitAds.ca.",
    "primaryKeyword": "sunglasses for sale in Canada",
    "relatedKeywords": [
      "designer sunglasses",
      "polarized sunglasses"
    ],
    "path": "/fashion-beauty/sunglasses",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Sunglasses",
    "localKeywordExample": "designer sunglasses in Hamilton"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Fashion Accessories",
    "h1": "Fashion Accessories in Canada",
    "p1": "Choose a colour and material that suit your wardrobe. Check belt measurements and scarf dimensions.",
    "metaTitle": "Fashion Accessories in Canada | HitAds.ca",
    "metaDescription": "Find fashion accessories in Canada, including silk scarves and leather belts. Discover local listings on HitAds.ca.",
    "primaryKeyword": "fashion accessories in Canada",
    "relatedKeywords": [
      "silk scarves",
      "leather belts"
    ],
    "path": "/fashion-beauty/fashion-accessories",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Fashion%20Accessories",
    "localKeywordExample": "silk scarves in Toronto"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Beauty Products",
    "h1": "Beauty Products for Sale in Canada",
    "p1": "Review the contents of each set and check seals and product dates before arranging pickup.",
    "metaTitle": "Beauty Products for Sale in Canada | HitAds.ca",
    "metaDescription": "Compare beauty products for sale in Canada, including beauty tools and sealed beauty sets. Discover local listings on HitAds.ca.",
    "primaryKeyword": "beauty products for sale in Canada",
    "relatedKeywords": [
      "beauty tools",
      "sealed beauty sets"
    ],
    "path": "/fashion-beauty/beauty-products",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Beauty%20Products",
    "localKeywordExample": "beauty tools in Vancouver"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Skincare & Cosmetics",
    "h1": "Skincare & Cosmetics in Canada",
    "p1": "Check the exact shade, product size and ingredient label. Ask for photos of unopened packaging.",
    "metaTitle": "Skincare & Cosmetics in Canada | HitAds.ca",
    "metaDescription": "Browse skincare & cosmetics in Canada, including sealed skincare and unused makeup. Discover local listings on HitAds.ca.",
    "primaryKeyword": "skincare & cosmetics in Canada",
    "relatedKeywords": [
      "sealed skincare",
      "unused makeup"
    ],
    "path": "/fashion-beauty/skincare-cosmetics",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Skincare%20%26%20Cosmetics",
    "localKeywordExample": "sealed skincare in Calgary"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Hair Products",
    "h1": "Hair Care Products in Canada",
    "p1": "Compare product formulas and bottle sizes. Check the packaging and whether sets include all items.",
    "metaTitle": "Hair Care Products in Canada | HitAds.ca",
    "metaDescription": "Explore hair care products in Canada, including hair styling products and hair care sets. Discover local listings on HitAds.ca.",
    "primaryKeyword": "hair care products in Canada",
    "relatedKeywords": [
      "hair styling products",
      "hair care sets"
    ],
    "path": "/fashion-beauty/hair-products",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Hair%20Products",
    "localKeywordExample": "hair styling products in Edmonton"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Perfumes & Fragrances",
    "h1": "Perfumes & Fragrances in Canada",
    "p1": "Compare concentration and bottle size. Ask about packaging and how the fragrance has been stored.",
    "metaTitle": "Perfumes & Fragrances in Canada | HitAds.ca",
    "metaDescription": "Find perfumes & fragrances in Canada, including eau de parfum and fragrance gift sets. Discover local listings on HitAds.ca.",
    "primaryKeyword": "perfumes & fragrances in Canada",
    "relatedKeywords": [
      "eau de parfum",
      "fragrance gift sets"
    ],
    "path": "/fashion-beauty/perfumes-fragrances",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Perfumes%20%26%20Fragrances",
    "localKeywordExample": "eau de parfum in Brampton"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Salon Services",
    "h1": "Hair Salon Services in Canada",
    "p1": "Share your current length and a reference photo. Ask whether the quoted price includes styling.",
    "metaTitle": "Hair Salon Services in Canada | HitAds.ca",
    "metaDescription": "Compare hair salon services in Canada, including hair colouring and haircuts. Discover local listings on HitAds.ca.",
    "primaryKeyword": "hair salon services in Canada",
    "relatedKeywords": [
      "hair colouring",
      "haircuts"
    ],
    "path": "/fashion-beauty/salon-services",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Salon%20Services",
    "localKeywordExample": "hair colouring in Ottawa"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Barber Services",
    "h1": "Barber Services in Canada",
    "p1": "Look at recent cuts and ask about appointment times, walk-ins and combined haircut and beard services.",
    "metaTitle": "Barber Services in Canada | HitAds.ca",
    "metaDescription": "Browse barber services in Canada, including beard trims and fade haircuts. Discover local listings on HitAds.ca.",
    "primaryKeyword": "barber services in Canada",
    "relatedKeywords": [
      "beard trims",
      "fade haircuts"
    ],
    "path": "/fashion-beauty/barber-services",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Barber%20Services",
    "localKeywordExample": "beard trims in Mississauga"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Nail Services",
    "h1": "Nail Services in Canada",
    "p1": "Choose a finish and design. Ask whether removal and nail art are included in the appointment time.",
    "metaTitle": "Nail Services in Canada | HitAds.ca",
    "metaDescription": "Explore nail services in Canada, including manicures and gel nails. Discover local listings on HitAds.ca.",
    "primaryKeyword": "nail services in Canada",
    "relatedKeywords": [
      "manicures",
      "gel nails"
    ],
    "path": "/fashion-beauty/nail-services",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Nail%20Services",
    "localKeywordExample": "manicures in Winnipeg"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Makeup Artists",
    "h1": "Makeup Artists in Canada",
    "p1": "Review portfolios for looks similar to yours. Check trial availability, travel fees and booking times.",
    "metaTitle": "Makeup Artists in Canada | HitAds.ca",
    "metaDescription": "Find makeup artists in Canada, including bridal makeup and event makeup. Discover local listings on HitAds.ca.",
    "primaryKeyword": "makeup artists in Canada",
    "relatedKeywords": [
      "bridal makeup",
      "event makeup"
    ],
    "path": "/fashion-beauty/makeup-artists",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Makeup%20Artists",
    "localKeywordExample": "bridal makeup in Halifax"
  },
  {
    "category": "Fashion & Beauty",
    "parentSubcategory": null,
    "subcategory": "Spa Services",
    "h1": "Spa Services in Canada",
    "p1": "Compare treatment lengths and package inclusions. Check arrival times and cancellation terms.",
    "metaTitle": "Spa Services in Canada | HitAds.ca",
    "metaDescription": "Compare spa services in Canada, including facials and day spa packages. Discover local listings on HitAds.ca.",
    "primaryKeyword": "spa services in Canada",
    "relatedKeywords": [
      "facials",
      "day spa packages"
    ],
    "path": "/fashion-beauty/spa-services",
    "parentCategoryPath": "/fashion-beauty",
    "legacyMenuPath": "/search?cat=Fashion%20%26%20Beauty&sub=Spa%20Services",
    "localKeywordExample": "facials in Hamilton"
  },
  {
    "category": "Events & Entertainment",
    "parentSubcategory": null,
    "subcategory": "Concerts",
    "h1": "Upcoming Concerts in Canada",
    "p1": "Find performances by artist or venue. Check door times, support acts and age restrictions before making plans.",
    "metaTitle": "Upcoming Concerts in Canada | HitAds.ca",
    "metaDescription": "Browse upcoming concerts in Canada, including live music shows and concert dates. Check availability on HitAds.ca.",
    "primaryKeyword": "upcoming concerts in Canada",
    "relatedKeywords": [
      "live music shows",
      "concert dates"
    ],
    "path": "/events-entertainment/concerts",
    "parentCategoryPath": "/events-entertainment",
    "legacyMenuPath": "/search?cat=Events%20%26%20Entertainment&sub=Concerts",
    "localKeywordExample": "live music shows in Toronto"
  },
  {
    "category": "Events & Entertainment",
    "parentSubcategory": null,
    "subcategory": "Business Events",
    "h1": "Business Events in Canada",
    "p1": "Review the agenda and speakers. Check whether registration covers workshops and networking sessions.",
    "metaTitle": "Business Events in Canada | HitAds.ca",
    "metaDescription": "Explore business events in Canada, including industry conferences and business workshops. Check availability on HitAds.ca.",
    "primaryKeyword": "business events in Canada",
    "relatedKeywords": [
      "industry conferences",
      "business workshops"
    ],
    "path": "/events-entertainment/business-events",
    "parentCategoryPath": "/events-entertainment",
    "legacyMenuPath": "/search?cat=Events%20%26%20Entertainment&sub=Business%20Events",
    "localKeywordExample": "industry conferences in Vancouver"
  },
  {
    "category": "Events & Entertainment",
    "parentSubcategory": null,
    "subcategory": "Wedding Services",
    "h1": "Wedding Services in Canada",
    "p1": "Start with your date, venue and guest count. Compare packages by hours of coverage and deliverables.",
    "metaTitle": "Wedding Services in Canada | HitAds.ca",
    "metaDescription": "Find wedding services in Canada, including wedding photographers and wedding planners. Check availability on HitAds.ca.",
    "primaryKeyword": "wedding services in Canada",
    "relatedKeywords": [
      "wedding photographers",
      "wedding planners"
    ],
    "path": "/events-entertainment/wedding-services",
    "parentCategoryPath": "/events-entertainment",
    "legacyMenuPath": "/search?cat=Events%20%26%20Entertainment&sub=Wedding%20Services",
    "localKeywordExample": "wedding photographers in Calgary"
  },
  {
    "category": "Events & Entertainment",
    "parentSubcategory": null,
    "subcategory": "DJs",
    "h1": "DJs for Hire in Canada",
    "p1": "Share your preferred genres and event schedule. Check whether sound equipment, lighting and setup are included.",
    "metaTitle": "DJs for Hire in Canada | HitAds.ca",
    "metaDescription": "Compare DJs for hire in Canada, including wedding DJs and party DJs. Check availability on HitAds.ca.",
    "primaryKeyword": "DJs for hire in Canada",
    "relatedKeywords": [
      "wedding DJs",
      "party DJs"
    ],
    "path": "/events-entertainment/djs",
    "parentCategoryPath": "/events-entertainment",
    "legacyMenuPath": "/search?cat=Events%20%26%20Entertainment&sub=DJs",
    "localKeywordExample": "wedding DJs in Edmonton"
  },
  {
    "category": "Events & Entertainment",
    "parentSubcategory": null,
    "subcategory": "Party Rentals",
    "h1": "Party Rentals in Canada",
    "p1": "Match rental quantities to your guest list. Confirm delivery windows, setup and collection times.",
    "metaTitle": "Party Rentals in Canada | HitAds.ca",
    "metaDescription": "Browse party rentals in Canada, including tent rentals and tables and chairs. Check availability on HitAds.ca.",
    "primaryKeyword": "party rentals in Canada",
    "relatedKeywords": [
      "tent rentals",
      "tables and chairs"
    ],
    "path": "/events-entertainment/party-rentals",
    "parentCategoryPath": "/events-entertainment",
    "legacyMenuPath": "/search?cat=Events%20%26%20Entertainment&sub=Party%20Rentals",
    "localKeywordExample": "tent rentals in Brampton"
  },
  {
    "category": "Events & Entertainment",
    "parentSubcategory": null,
    "subcategory": "Tickets",
    "h1": "Event Tickets for Sale in Canada",
    "p1": "Compare sections and seat numbers for the same performance. Check the venue, date and transfer method.",
    "metaTitle": "Event Tickets for Sale in Canada | HitAds.ca",
    "metaDescription": "Explore event tickets for sale in Canada, including concert tickets and sports tickets. Check availability on HitAds.ca.",
    "primaryKeyword": "event tickets for sale in Canada",
    "relatedKeywords": [
      "concert tickets",
      "sports tickets"
    ],
    "path": "/events-entertainment/tickets",
    "parentCategoryPath": "/events-entertainment",
    "legacyMenuPath": "/search?cat=Events%20%26%20Entertainment&sub=Tickets",
    "localKeywordExample": "concert tickets in Ottawa"
  },
  {
    "category": "Events & Entertainment",
    "parentSubcategory": null,
    "subcategory": "Catering",
    "h1": "Event Catering Services in Canada",
    "p1": "Compare menus by price per guest. Discuss dietary requests, service staff and delivery with the caterer.",
    "metaTitle": "Event Catering Services in Canada | HitAds.ca",
    "metaDescription": "Find event catering services in Canada, including wedding catering and corporate catering. Check availability on HitAds.ca.",
    "primaryKeyword": "event catering services in Canada",
    "relatedKeywords": [
      "wedding catering",
      "corporate catering"
    ],
    "path": "/events-entertainment/catering",
    "parentCategoryPath": "/events-entertainment",
    "legacyMenuPath": "/search?cat=Events%20%26%20Entertainment&sub=Catering",
    "localKeywordExample": "wedding catering in Mississauga"
  }
];

/**
 * Normalizes category/subcategory names for accent-, apostrophe-, and case-insensitive matching
 * (e.g. "Home Décor" <-> "Home Decor", "Men’s Clothing" <-> "Men's Clothing").
 */
export function normalizeCategoryLabel(raw: string | null | undefined): string {
  if (!raw) return '';
  return String(raw)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘`´]/g, "'")
    .replace(/\s*&\s*/g, ' & ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

const PATH_INDEX = new Map<string, SubcategorySeoEntry>();
const HIERARCHY_INDEX = new Map<string, SubcategorySeoEntry>();
const LEAF_INDEX = new Map<string, SubcategorySeoEntry>();

for (const entry of SUBCATEGORY_SEO_LIST) {
  PATH_INDEX.set(entry.path.toLowerCase(), entry);

  const normCat = normalizeCategoryLabel(entry.category);
  const normSub = normalizeCategoryLabel(entry.subcategory);

  if (entry.parentSubcategory) {
    const normParent = normalizeCategoryLabel(entry.parentSubcategory);
    HIERARCHY_INDEX.set(`${normCat}|${normParent}|${normSub}`, entry);
  } else {
    HIERARCHY_INDEX.set(`${normCat}|${normSub}`, entry);
  }

  const leafKey = `${normCat}|${normSub}`;
  if (!LEAF_INDEX.has(leafKey)) {
    LEAF_INDEX.set(leafKey, entry);
  }
}

export function findSubcategorySeoByPath(rawPath: string): SubcategorySeoEntry | null {
  if (!rawPath) return null;
  const cleaned = ('/' + rawPath.replace(/^\/+|\/+$/g, '')).toLowerCase();
  return PATH_INDEX.get(cleaned) || null;
}

export function findSubcategorySeoBySegments(rawSegments: string[]): SubcategorySeoEntry | null {
  if (!Array.isArray(rawSegments) || rawSegments.length < 2 || rawSegments.length > 3) {
    return null;
  }
  const decoded = rawSegments.map((seg) => {
    try {
      return decodeURIComponent(seg).trim();
    } catch {
      return seg.trim();
    }
  });
  if (decoded.some((s) => !s)) return null;
  return findSubcategorySeoByPath('/' + decoded.join('/'));
}

export function getSubcategorySeoHref(
  category: string,
  sub: string,
  subsub?: string | null
): string {
  const normCat = normalizeCategoryLabel(category);
  const normSub = normalizeCategoryLabel(sub);

  if (subsub) {
    const normSubSub = normalizeCategoryLabel(subsub);
    const exact3 = HIERARCHY_INDEX.get(`${normCat}|${normSub}|${normSubSub}`);
    if (exact3) return exact3.path;
    const leafMatch = LEAF_INDEX.get(`${normCat}|${normSubSub}`);
    if (leafMatch) return leafMatch.path;
    return `/search?cat=${encodeURIComponent(category)}&sub=${encodeURIComponent(sub)}&subsub=${encodeURIComponent(subsub)}`;
  }

  const exact2 = HIERARCHY_INDEX.get(`${normCat}|${normSub}`);
  if (exact2) return exact2.path;
  const leafMatch = LEAF_INDEX.get(`${normCat}|${normSub}`);
  if (leafMatch) return leafMatch.path;
  return `/search?cat=${encodeURIComponent(category)}&sub=${encodeURIComponent(sub)}`;
}

export function getTopLevelSubcategoriesForCategory(category: string): SubcategorySeoEntry[] {
  const normCat = normalizeCategoryLabel(category);
  return SUBCATEGORY_SEO_LIST.filter(
    (entry) => normalizeCategoryLabel(entry.category) === normCat && !entry.parentSubcategory
  );
}

export function getAllSubcategoriesForCategory(category: string): SubcategorySeoEntry[] {
  const normCat = normalizeCategoryLabel(category);
  return SUBCATEGORY_SEO_LIST.filter(
    (entry) => normalizeCategoryLabel(entry.category) === normCat
  );
}

export function getChildSubcategories(
  category: string,
  parentSubcategory: string
): SubcategorySeoEntry[] {
  const normCat = normalizeCategoryLabel(category);
  const normParent = normalizeCategoryLabel(parentSubcategory);
  return SUBCATEGORY_SEO_LIST.filter(
    (entry) =>
      normalizeCategoryLabel(entry.category) === normCat &&
      entry.parentSubcategory !== null &&
      normalizeCategoryLabel(entry.parentSubcategory) === normParent
  );
}
