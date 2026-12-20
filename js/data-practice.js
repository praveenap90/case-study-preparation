window.DATA = window.DATA || {};

DATA.estimation = [
 {
  "id": "tires",
  "q": "How many car tires are sold in the US each year?",
  "approach": "Stock and flow by vehicle group: tires in use / tire life, plus tires on new vehicles, then revenue by tire type.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Vehicles on the road",
    "330M x 0.85 per person",
    "~280M"
   ],
   [
    "Tires in use",
    "cars 140M x 4 + SUVs and light trucks 126M x 4 + commercial 14M x 8",
    "~1.2B"
   ],
   [
    "Replacement tires per year",
    "560M / 4 years + 504M / 3.5 years + 112M / 2 years",
    "~340M"
   ],
   [
    "Tires on new vehicles",
    "15M new vehicles x 4",
    "~60M"
   ],
   [
    "Tires sold per year",
    "340M + 60M",
    "~400M"
   ],
   [
    "Revenue per year",
    "340M x $141 average + 60M x $75 original equipment",
    "~$52B"
   ]
  ],
  "answer": "About 320 to 400 million tires per year, worth about $47B to $55B.",
  "sanity": "About 1.2 tires and about $160 per person per year. Tire life is the biggest driver, so ask for it first."
 },
 {
  "id": "coffee",
  "q": "How many cups of coffee are sold per day in Chicago (the city)?",
  "approach": "Top-down from Chicago's population: adults split by how often they buy coffee, plus commuters and tourists, then revenue by cup size.",
  "steps": [
   [
    "Chicago population",
    "",
    "2.7M"
   ],
   [
    "Adults",
    "2.7M x 80%",
    "~2.16M"
   ],
   [
    "Daily buyers: 12% of adults",
    "259K adults x 1.5 cups a day",
    "~389K"
   ],
   [
    "Some-day buyers: 28% of adults",
    "605K adults x 0.25 cups a day",
    "~151K"
   ],
   [
    "Rare or never: 60% of adults",
    "1,296K adults x 0.04 cups a day",
    "~52K"
   ],
   [
    "Add commuters and tourists (+15%)",
    "592K x 1.15",
    "~681K"
   ],
   [
    "Cups sold a day",
    "592K + 89K",
    "~681K"
   ],
   [
    "Revenue a day",
    "170K x $4.25 + 306K x $5.50 + 204K x $6.25",
    "~$3.68M"
   ],
   [
    "Per resident check",
    "681K / 2.7M and $3.68M / 2.7M",
    "0.25 cups and about $1.36 a day"
   ]
  ],
  "answer": "About 530,000 to 750,000 cups per day (best guess about 680,000), worth about $3.3M to $3.9M a day.",
  "sanity": "About 0.25 cups and about $1.36 per resident per day, roughly one cup for every four residents, which fits a dense city with many cafes. How often the daily buyers purchase is the biggest driver."
 },
 {
  "id": "smartphones",
  "q": "How many smartphones are sold in the US each year?",
  "approach": "Stock and flow by upgrade habit: users / years between upgrades, plus first-time buyers, then revenue by phone type.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Smartphone users",
    "330M x 85%",
    "~280M"
   ],
   [
    "Replacement phones: frequent upgraders",
    "70M users / 2 years",
    "~35M"
   ],
   [
    "Replacement phones: typical users",
    "140M users / 3 years",
    "~47M"
   ],
   [
    "Replacement phones: long keepers",
    "70M users / 5 years",
    "~14M"
   ],
   [
    "First-time buyers",
    "kids and new users",
    "~6M"
   ],
   [
    "Phones sold per year",
    "35M + 47M + 14M + 6M",
    "~102M"
   ],
   [
    "Revenue per year",
    "30.6M x $250 + 40.8M x $500 + 30.6M x $900",
    "~$55.6B"
   ]
  ],
  "answer": "About 85 to 105 million phones per year, worth about $50B to $62B.",
  "sanity": "About 0.3 phones and about $170 per person per year, consistent with one phone every three years per user. How long people keep a phone is the biggest driver."
 },
 {
  "id": "pizza",
  "q": "How many pizza orders (delivery and takeout) are placed in New York City each day?",
  "approach": "Top-down by households: households split by how often they order, plus office, student and tourist orders, then revenue by order type.",
  "steps": [
   [
    "NYC population",
    "",
    "~8.3M"
   ],
   [
    "Households",
    "8.3M / ~2.6 people",
    "~3.2M"
   ],
   [
    "Frequent households: 10%",
    "320K households x 5 orders a month",
    "~1.6M per month"
   ],
   [
    "Regular households: 40%",
    "1,280K households x 2 orders a month",
    "~2.56M per month"
   ],
   [
    "Rare or never: 50%",
    "1,600K households x 0.2 orders a month",
    "~0.32M per month"
   ],
   [
    "Orders per day from households",
    "(1.6M + 2.56M + 0.32M) / 30",
    "~149K"
   ],
   [
    "Add office, student and tourist orders (+30%)",
    "149K x 1.3",
    "~194K"
   ],
   [
    "Revenue per day",
    "58K x $10 + 87K x $25 + 49K x $50",
    "~$5.19M"
   ],
   [
    "Per resident check",
    "8.3M / 194K, and $5.19M / 8.3M",
    "1 order per 43 residents, about $0.63 a day"
   ]
  ],
  "answer": "About 150,000 to 250,000 orders per day (best guess about 194,000), worth about $4.3M to $6.7M a day.",
  "sanity": "About 1 order for every 43 residents and about $0.63 per resident per day. A cross-check from supply, 2,500 pizzerias x 80 orders, gives about 200K. How often the frequent and regular households order is the biggest driver."
 },
 {
  "id": "gas",
  "q": "How many gas stations are there in the US?",
  "approach": "Demand versus supply: total fill-ups a day from vehicle groups, divided by the fill-ups one station can serve.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Vehicles that use gas",
    "330M x 85%",
    "~280M"
   ],
   [
    "Frequent fillers",
    "70M vehicles / every 7 days",
    "~10M fill-ups a day"
   ],
   [
    "Typical drivers",
    "140M vehicles / every 10 days",
    "~14M fill-ups a day"
   ],
   [
    "Light drivers",
    "70M vehicles / every 20 days",
    "~3.5M fill-ups a day"
   ],
   [
    "Total fill-ups a day",
    "10M + 14M + 3.5M",
    "~27.5M"
   ],
   [
    "Fill-ups per station per day",
    "8 pumps x 25 fill-ups per pump",
    "~200"
   ],
   [
    "Number of stations",
    "27.5M / 200",
    "~138K"
   ]
  ],
  "answer": "About 130,000 to 150,000 stations, best guess about 138,000.",
  "sanity": "About one station per 2,400 people and about 36 fill-ups per vehicle per year, which feels right for a car-based country. Fill-ups per station per day is the biggest driver."
 },
 {
  "id": "cards",
  "q": "How many credit and debit card transactions happen in the US each day?",
  "approach": "Top-down: cardholders split by purchase habit, plus recurring payments, then dollars by purchase size.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Cardholders",
    "260M adults x 85%",
    "~220M"
   ],
   [
    "Purchases a day",
    "55M x 3 + 110M x 1.2 + 55M x 0.6 = 165M + 132M + 33M",
    "~330M"
   ],
   [
    "Recurring payments a day",
    "220M x 0.3",
    "~66M"
   ],
   [
    "Card transactions a day",
    "330M + 66M",
    "~396M"
   ],
   [
    "Spending a day",
    "396M x $46 average",
    "~$18.2B"
   ],
   [
    "Per person check",
    "396M / 220M cardholders",
    "~1.8 a day, ~145B a year"
   ]
  ],
  "answer": "About 400 million card transactions a day (roughly 350M to 430M), worth about $18B a day, or about 145 billion a year.",
  "sanity": "About 1.8 transactions and about $83 per cardholder a day (about $55 per person), which fits coffee, groceries, online and subscriptions. Purchases per cardholder per day are the biggest driver."
 },
 {
  "id": "piano",
  "q": "How many piano tuners are there in Chicago?",
  "approach": "Demand versus supply: tunings needed a year divided by tunings one tuner can do, then fees by type of owner.",
  "steps": [
   [
    "Households in Chicago",
    "2.7M people / 2.7 per home",
    "~1M"
   ],
   [
    "Pianos in homes",
    "1M x 5%",
    "~50K"
   ],
   [
    "Tunings: keen players",
    "10K pianos x 2 a year",
    "~20K"
   ],
   [
    "Tunings: typical owners",
    "20K pianos x 1 a year",
    "~20K"
   ],
   [
    "Tunings: rarely tuned",
    "20K pianos / 2 years",
    "~10K"
   ],
   [
    "Tunings one tuner can do",
    "4 a day x 220 days",
    "880 a year"
   ],
   [
    "Tuners needed",
    "50K / 880",
    "~57"
   ],
   [
    "Tuning fees per year",
    "20K x $100 + 20K x $120 + 10K x $160",
    "~$6.0M"
   ]
  ],
  "answer": "About 50 to 60 piano tuners (full-time equivalents), earning about $5M to $6.5M a year in tuning fees.",
  "sanity": "About 1 tuner per 47K people and about $2.20 in fees per person a year. Many tuners are part-time, so the real headcount is higher. The number of pianos and how often they are tuned are the biggest drivers."
 },
 {
  "id": "rides",
  "q": "How many ride-hail trips happen in the Chicago area each day?",
  "approach": "Top-down from the metro population: adults split by how often they ride, plus visitors and airport trips, then fares by trip type.",
  "steps": [
   [
    "Chicago metro population",
    "",
    "~9.5M"
   ],
   [
    "Adults",
    "9.5M x 78%",
    "~7.4M"
   ],
   [
    "Frequent riders: 4% of adults",
    "296K adults x 0.5 trips a day",
    "~148K"
   ],
   [
    "Occasional riders: 20% of adults",
    "1,480K adults x 0.05 trips a day",
    "~74K"
   ],
   [
    "Rare or never: 76% of adults",
    "5,624K adults x 0.004 trips a day",
    "~22K"
   ],
   [
    "Add visitors and airport trips (+10%)",
    "245K x 1.1",
    "~269K"
   ],
   [
    "Trips per day",
    "245K + 24K",
    "~269K"
   ],
   [
    "Revenue per day",
    "108K x $12 + 121K x $22 + 40K x $45",
    "~$5.77M"
   ],
   [
    "Per resident check",
    "9.5M / 269K, and $5.77M / 9.5M",
    "1 trip per 35 residents, about $0.61 a day"
   ]
  ],
  "answer": "About 235,000 to 300,000 trips per day (best guess about 270,000), worth about $4.9M to $6.7M a day in fares.",
  "sanity": "About 1 trip for every 35 residents and about $0.61 per resident per day. A second route from supply, 15K active drivers x 15 trips, gives about 225K, within 20% of the main answer. How often frequent riders ride is the biggest driver."
 },
 {
  "id": "manholes",
  "q": "Estimate the number of manholes in the US.",
  "approach": "Top-down by density: split the US population into urban, suburban and rural, apply people-per-manhole ratios, then price the upkeep by area.",
  "steps": [
   [
    "US population",
    "",
    "~330M"
   ],
   [
    "Segments",
    "Urban 60% / suburban 30% / rural 10%",
    "~198M / ~99M / ~33M"
   ],
   [
    "Urban manholes",
    "198M / 75 people per manhole",
    "~2.64M"
   ],
   [
    "Suburban manholes",
    "99M / 150 people per manhole",
    "~0.66M"
   ],
   [
    "Rural allowance",
    "33M / 330 people per manhole",
    "~0.10M"
   ],
   [
    "Total manholes",
    "2.64M + 0.66M + 0.10M",
    "~3.4M"
   ],
   [
    "Upkeep cost per year",
    "2.64M x $100 + 0.66M x $50 + 0.10M x $30",
    "~$300M"
   ]
  ],
  "answer": "About 3.4M on the base case; say roughly 3 to 5 million manholes, costing about $240M to $430M a year to maintain.",
  "sanity": "One manhole per about 80 people nationwide gives 330M / 80 = about 4.1M, inside the range (the base case is 1 per 97 people, and about $0.90 a person a year in upkeep). How many city people share one manhole is the biggest driver."
 },
 {
  "id": "tennis",
  "q": "How many tennis balls are sold in the US each year?",
  "approach": "Split tennis players by how often they play, count cans bought per group, multiply by 3 balls a can, then add up revenue by can price.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Tennis players",
    "330M x 5%",
    "~16.5M"
   ],
   [
    "Casual players: cans a year",
    "11.55M players x 1 can",
    "~11.6M cans"
   ],
   [
    "Recreational players: cans a year",
    "4.125M players x 12 cans",
    "~49.5M cans"
   ],
   [
    "Serious players: cans a year",
    "0.825M players x 26 cans",
    "~21.5M cans"
   ],
   [
    "Total cans a year",
    "11.55M + 49.5M + 21.45M",
    "~82.5M cans"
   ],
   [
    "Total balls a year",
    "82.5M cans x 3 balls",
    "~248M balls"
   ],
   [
    "Revenue a year",
    "24.75M x $3 + 41.25M x $4 + 16.5M x $6",
    "~$338M"
   ]
  ],
  "answer": "About 250 million tennis balls a year (about 82.5M cans), range 200M to 250M, worth about $300M to $380M.",
  "sanity": "About 0.75 balls and about $1 per person a year, or about 15 balls and about $20 per player. Recreational players drive 60% of balls, and the share of Americans who play is the biggest driver."
 },
 {
  "id": "bikes",
  "q": "How many bicycles are sold in the US each year?",
  "approach": "Stock and flow by bike type: bikes in use / years a bike lasts gives replacements, plus growth, then revenue by price tier.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Bikes in use",
    "330M x 0.4 bikes per person",
    "~132M"
   ],
   [
    "Kids bikes replaced a year",
    "26.4M bikes / 4 years",
    "~6.6M"
   ],
   [
    "Adult everyday bikes replaced a year",
    "85.8M bikes / 10 years",
    "~8.6M"
   ],
   [
    "Enthusiast and e-bikes replaced a year",
    "19.8M bikes / 8 years",
    "~2.5M"
   ],
   [
    "Growth in the number of bikes",
    "132M x 1%",
    "~1.3M"
   ],
   [
    "Bikes sold a year",
    "17.7M + 1.3M",
    "~19M"
   ],
   [
    "Revenue a year",
    "6.65M x $160 + 9.5M x $400 + 2.85M x $1,200",
    "~$8.3B"
   ]
  ],
  "answer": "About 19 million bicycles a year, range 14M to 20M in a normal year, worth about $7.5B to $10B.",
  "sanity": "About 0.06 bikes and about $25 per person a year, or one new bike for every 17 people. A households check (130M x 12% buy x 1.1 bikes = 17M) agrees. How long a bike lasts is the biggest driver."
 },
 {
  "id": "taxis",
  "q": "How many taxi and ride-hail trips happen per day in New York City?",
  "approach": "Supply side: licensed vehicles split by type, times the share active, times trips per active vehicle, then fares by trip length, with demand as a check.",
  "steps": [
   [
    "For-hire vehicles licensed",
    "yellow, green and app cars",
    "~100K"
   ],
   [
    "Yellow cabs: 15% of vehicles",
    "15K x 70% active = 10.5K, x 25 trips a day",
    "~262K trips"
   ],
   [
    "Green cabs: 5% of vehicles",
    "5K x 50% active = 2.5K, x 12 trips a day",
    "~30K trips"
   ],
   [
    "App cars: 80% of vehicles",
    "80K x 55% active = 44K, x 14 trips a day",
    "~616K trips"
   ],
   [
    "Active vehicles on a typical day",
    "10.5K + 2.5K + 44K",
    "~57K"
   ],
   [
    "Trips per day",
    "262.5K + 30K + 616K",
    "~909K"
   ],
   [
    "Fares per day",
    "454K x $12 + 318K x $25 + 136K x $55",
    "~$20.9M"
   ],
   [
    "Cross-check from demand",
    "8.3M residents x 10% x 1.2 trips each",
    "~996K"
   ],
   [
    "Per resident check",
    "8.3M / 909K, and $20.9M / 8.3M",
    "1 trip per 9 residents, about $2.52 a day"
   ]
  ],
  "answer": "About 820,000 to 1.06 million trips per day (best guess about 910,000), worth about $18M to $24M a day in fares.",
  "sanity": "About 1 trip for every 9 residents and about $2.52 per resident per day. The demand route, 8.3M residents x 10% x 1.2 trips, gives about 1.0M, within 10% of the main answer. How many app cars are on the road is the biggest driver."
 },
 {
  "id": "gyms",
  "q": "How many people in the US have a gym membership?",
  "approach": "Top-down: adults split by exercise habit, times the share of each group that pays for a gym, plus teen members, then annual fees by gym type.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Adults",
    "330M x 78%, rounded",
    "~260M"
   ],
   [
    "Active exercisers with a gym",
    "65M adults x 60%",
    "~39M"
   ],
   [
    "Casual exercisers with a gym",
    "78M adults x 35%",
    "~27.3M"
   ],
   [
    "Rare exercisers with a gym",
    "117M adults x 10%",
    "~11.7M"
   ],
   [
    "Teen members",
    "ages 14 to 17",
    "~2M"
   ],
   [
    "Gym members",
    "39M + 27.3M + 11.7M + 2M",
    "~80M"
   ],
   [
    "Fees a year",
    "32M x $180 + 32M x $480 + 16M x $1,200",
    "~$40.3B"
   ]
  ],
  "answer": "About 80 million gym members, range 65M to 85M, paying about $31B to $40B a year in fees.",
  "sanity": "About 1 in 4 people, and about $122 per person or $504 per member a year in fees. A supply check agrees: 55,000 gyms x about 1,450 members is about 80M. The share of casual exercisers who join is the biggest driver."
 },
 {
  "id": "bank-branches",
  "q": "How many ATM withdrawals happen per day in a city of 1 million people?",
  "approach": "Top-down by ATM habit: ATM users in three groups x withdrawals a month, converted to a day, plus visitors, then cash by withdrawal size.",
  "steps": [
   [
    "City population",
    "",
    "1M"
   ],
   [
    "ATM users",
    "1M x 80% adults x 75% use ATMs",
    "~600K"
   ],
   [
    "Withdrawals a month by three groups",
    "120K x 3 + 300K x 1.5 + 180K x 0.5",
    "~900K"
   ],
   [
    "Residents' withdrawals a day",
    "900K x 12 / 365",
    "~29.6K"
   ],
   [
    "Visitors and commuters",
    "10% x 29.6K",
    "~3.0K"
   ],
   [
    "Withdrawals a day",
    "29.6K + 3.0K",
    "~33K"
   ],
   [
    "Cash withdrawn a day",
    "30% x 33K x $40 + 50% x 33K x $100 + 20% x 33K x $200",
    "~$3.37M"
   ]
  ],
  "answer": "About 25,000 to 40,000 withdrawals per day (about 33K), worth about $2.6M to $4.2M of cash.",
  "sanity": "About 33 withdrawals per 1,000 people and about $3.37 of cash per person a day. Supply route: 1,200 ATMs x about 27 a day is about 33K. How many people use ATMs, and how often heavy users withdraw, is the biggest driver."
 },
 {
  "id": "streaming",
  "q": "How many hours of streaming video do people in the US watch per day?",
  "approach": "Top-down by viewing habit: US streamers in three groups x hours each, plus phone hours, then the share of hours by device.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "People who stream on a day",
    "330M x 75%",
    "~250M"
   ],
   [
    "Home-screen hours: light streamers",
    "100M x 0.75 hour",
    "75M"
   ],
   [
    "Home-screen hours: typical streamers",
    "100M x 2 hours",
    "200M"
   ],
   [
    "Home-screen hours: heavy streamers",
    "50M x 3 hours",
    "150M"
   ],
   [
    "Phone hours",
    "250M x 0.3 hour",
    "75M"
   ],
   [
    "Streaming hours a day",
    "75M + 200M + 150M + 75M",
    "~500M"
   ],
   [
    "Share by device",
    "TV 50%, laptop and tablet 35%, phone 15%",
    "250M, 175M, 75M"
   ]
  ],
  "answer": "About 400 to 650 million hours per day (about 500M), roughly half of it on TVs and big screens.",
  "sanity": "500M hours / 330M people is about 1.5 hours per person per day. Household route: 130M homes x about 4 hours is about 520M. Hours watched by heavy streamers are the biggest driver."
 },
 {
  "id": "cards-issued",
  "q": "How many new credit card applications are made per day in the US?",
  "approach": "Stock and flow: cards in use by holder group / card life gives new accounts, then divide by the approval rate to get applications.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Adults with a credit card",
    "~260M adults x 80%",
    "~208M"
   ],
   [
    "Light holders",
    "52M x 2 cards / 10 year life",
    "~10.4M new a year"
   ],
   [
    "Typical holders",
    "104M x 4 cards / 8 year life",
    "~52M new a year"
   ],
   [
    "Card collectors",
    "52M x 6 cards / 6 year life",
    "~52M new a year"
   ],
   [
    "New accounts per year",
    "10.4M + 52M + 52M",
    "~114.4M"
   ],
   [
    "Applications per year",
    "114.4M / 50% approval rate",
    "~228.8M"
   ],
   [
    "Applications per day",
    "228.8M / 365",
    "~627K"
   ],
   [
    "Per person check",
    "228.8M / 260M adults",
    "~0.9 a year"
   ]
  ],
  "answer": "About 500,000 to 800,000 applications per day, best guess about 627,000.",
  "sanity": "About 0.9 applications per adult per year, close to the other route of about a third of adults applying about 2.5 times (about 0.85 per adult). The approval rate and card life are the biggest drivers."
 },
 {
  "id": "coffeeshops",
  "q": "How many coffee shops are there in a mid-size city of 500,000 people?",
  "approach": "Demand vs supply by buying habit: cups bought in coffee shops / cups one shop sells per day, then sales by drink type.",
  "steps": [
   [
    "City population",
    "",
    "500K"
   ],
   [
    "Regulars: 10% of residents",
    "50K people x 0.6 cups a day",
    "30K cups"
   ],
   [
    "Occasional: 30% of residents",
    "150K people x 0.1 cups a day",
    "15K cups"
   ],
   [
    "Rare: 60% of residents",
    "300K people x 0.02 cups a day",
    "6K cups"
   ],
   [
    "Add visitors and commuters",
    "(30K + 15K + 6K) x 1.1",
    "56.1K cups a day"
   ],
   [
    "Number of shops",
    "56.1K cups / 350 cups per shop",
    "about 160"
   ],
   [
    "Sales per day",
    "56,100 cups x $4.35 average price",
    "about $244K"
   ],
   [
    "Sales per year",
    "$244,035 x 365",
    "about $89M"
   ]
  ],
  "answer": "About 110 to 190 coffee shops (best guess 160), selling about $80M to $96M a year.",
  "sanity": "About 1 shop per 3,100 people and about $178 of coffee-shop spending per resident a year. The US average is about 1 shop per 5,500 people, so a dense city a bit higher is fair. Cups sold per shop is the biggest driver."
 },
 {
  "id": "elevators",
  "q": "How many elevators are there in Manhattan?",
  "approach": "Bottom-up: buildings with an elevator by size x elevators per building, plus special buildings, then upkeep cost by building type.",
  "steps": [
   [
    "Buildings in Manhattan",
    "",
    "~40K"
   ],
   [
    "Buildings with an elevator",
    "40K x 35% (walk-ups and low rises have none)",
    "~14K"
   ],
   [
    "Elevators: small, mid-rise and towers",
    "8K x 1 + 5.5K x 2 + 0.5K x 18 = 8K + 11K + 9K",
    "~28K"
   ],
   [
    "Elevators per such building",
    "28K / 14K",
    "~2"
   ],
   [
    "Add hotels, hospitals and stations",
    "28K x 10%",
    "~2.8K"
   ],
   [
    "Elevators in Manhattan",
    "28K + 2.8K",
    "~31K"
   ],
   [
    "Upkeep cost per year",
    "8K x $5K + 11K x $8K + 9K x $15K + 2.8K x $12K",
    "~$297M"
   ]
  ],
  "answer": "About 25,000 to 40,000 elevators, costing about $240M to $340M a year to maintain.",
  "sanity": "Space route: ~400M sq ft of offices / ~20K sq ft per elevator = ~20K, plus ~1.3M residents / ~150 per elevator = ~8.7K, total ~29K. That is about 1 elevator per 52 residents and about $185 of upkeep per resident. Elevators per building is the biggest driver."
 },
 {
  "id": "laptops",
  "q": "How many laptops are sold in the US each year?",
  "approach": "Stock and flow by user type: laptop owners / years between replacements, plus first-time buyers, then revenue by price tier.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "People with a laptop",
    "330M x 70%",
    "~231M"
   ],
   [
    "Replacements: workers",
    "69.3M users / 3 years",
    "~23.1M"
   ],
   [
    "Replacements: home users",
    "115.5M users / 5 years",
    "~23.1M"
   ],
   [
    "Replacements: students",
    "46.2M users / 4 years",
    "~11.6M"
   ],
   [
    "First-time buyers",
    "kids and new users",
    "~3.2M"
   ],
   [
    "Laptops sold a year",
    "57.8M + 3.2M",
    "~61M"
   ],
   [
    "Revenue a year",
    "24.4M x $450 + 24.4M x $900 + 12.2M x $1,800",
    "~$54.9B"
   ]
  ],
  "answer": "About 61 million laptops a year, range 50M to 65M, worth about $50B to $63B.",
  "sanity": "About 0.18 laptops and about $166 per person a year, consistent with one laptop every four to five years per owner. How long people keep a laptop is the biggest driver."
 },
 {
  "id": "flights",
  "q": "How many flights are in the air over the US at 2 pm?",
  "approach": "Stock and flow by trip length: passengers / seats = flights, flights x hours = flight-hours, divided by active hours, then the share by flight type.",
  "steps": [
   [
    "US population",
    "",
    "330M"
   ],
   [
    "Airline passengers a day",
    "330M x about 0.75%",
    "about 2.5M"
   ],
   [
    "Short trips: 40%",
    "1.0M / 70 = 14.3K flights x 1 hour",
    "14.3K flight-hours"
   ],
   [
    "Medium trips: 40%",
    "1.0M / 120 = 8.3K flights x 2.5 hours",
    "20.8K flight-hours"
   ],
   [
    "Long trips: 20%",
    "0.5M / 180 = 2.8K flights x 4.5 hours",
    "12.5K flight-hours"
   ],
   [
    "Airline planes in the air at 2 pm",
    "47.6K / 16 active hours = 2,976, x 1.1 for the peak",
    "about 3,274"
   ],
   [
    "Add cargo, business jets, military",
    "3,274 x 30%",
    "about 982"
   ],
   [
    "Flights in the air at 2 pm",
    "3,274 + 982",
    "about 4,256"
   ]
  ],
  "answer": "About 3,000 to 5,500 flights in the air at 2 pm, best guess about 4,300 (77% airline, 12% cargo, 9% business jets, 2% military).",
  "sanity": "2.5M passengers a day is about 2.8 flights per person a year. A second route (45K flights a day x 1.8 hours / 17 hours) gives about 4.8K, matching the quoted 5,000 at peak. The hours planes are active is the biggest driver."
 },
 {
  "id": "data-center",
  "q": "How many servers does a video app with 10 million daily users need?",
  "approach": "Bottom-up from peak load: streaming bandwidth plus app requests, with spare capacity, then monthly server cost by server type.",
  "steps": [
   [
    "Watch hours per day",
    "4M x 0.5 + 4M x 1 + 2M x 2",
    "10M"
   ],
   [
    "Peak concurrent streams",
    "10% of daily hours in the busiest hour",
    "~1M"
   ],
   [
    "Peak bandwidth",
    "1M x 3 Mbps",
    "~3 Tbps"
   ],
   [
    "Streaming servers",
    "3,000 Gbps / 20 Gbps per server",
    "~150"
   ],
   [
    "App requests at peak",
    "10M x 50 per day / 86,400 s, x 3 for peak",
    "~17K a second"
   ],
   [
    "App servers",
    "17.4K / 1,000 per server, rounded up",
    "~18"
   ],
   [
    "Servers with 50% spare",
    "(150 + 18) x 1.5",
    "~252"
   ],
   [
    "Server cost a month",
    "150 x $1,500 + 18 x $500 + spare $117K",
    "~$351K"
   ]
  ],
  "answer": "About 200 to 400 servers (about 250), costing about $280K to $580K a month, not counting video encoding and storage.",
  "sanity": "About 1 server per 40,000 daily users and about 3.5 cents per user a month; light apps run 1 server per 10K to 50K users. Peak share of viewing and bandwidth per server are the biggest drivers."
 },
 {
  "id": "data-storage",
  "q": "How many photos does a social app with 50 million users store per year, and how much space is that?",
  "approach": "Bottom-up flow: users split by posting habit x photos each x size, then resized copies, replication and a monthly storage cost by tier.",
  "steps": [
   [
    "Registered users",
    "",
    "50M"
   ],
   [
    "Photos per year",
    "5M x 200 + 15M x 50 + 30M x 10",
    "~2.05B"
   ],
   [
    "Original data per year",
    "2.05B x 2 MB",
    "~4.1 PB"
   ],
   [
    "Resized copies",
    "50% x 4.1 PB",
    "~2.05 PB"
   ],
   [
    "Data per year",
    "4.1 PB + 2.05 PB",
    "~6.15 PB"
   ],
   [
    "Disk with 3 copies",
    "6.15 PB x 3",
    "~18.45 PB"
   ],
   [
    "Average price",
    "20% x $23 + 30% x $12 + 50% x $4 per TB a month",
    "$10.20"
   ],
   [
    "Storage cost a month",
    "18,450 TB x $10.20",
    "~$188K"
   ]
  ],
  "answer": "About 2 billion photos per year, around 6 PB of data (about 18 PB of disk with 3 copies), costing about $190K a month.",
  "sanity": "2.05B photos is about 65 a second, or 0.11 photos per user a day, a little below the 0.2 of big photo apps, and about 0.4 cents per user a month. Photo size and number of copies are the biggest drivers."
 },
 {
  "id": "fraud-alerts",
  "q": "A bank has 20 million card accounts. How many fraud alerts must it review per day?",
  "approach": "Top-down funnel: transactions by account type, then flagged, then minus the ones cleared by a text, then the review cost.",
  "steps": [
   [
    "Card accounts",
    "",
    "20M"
   ],
   [
    "Heavy users",
    "5M accounts x 1.6 a day",
    "~8M transactions"
   ],
   [
    "Typical users",
    "10M accounts x 1.0 a day",
    "~10M transactions"
   ],
   [
    "Light users",
    "5M accounts x 0.4 a day",
    "~2M transactions"
   ],
   [
    "Transactions per day",
    "8M + 10M + 2M",
    "~20M"
   ],
   [
    "Flagged by rules or a model",
    "20M x 0.2%",
    "~40K"
   ],
   [
    "Left for an analyst",
    "40K - 28K cleared by a text (70%)",
    "~12K"
   ],
   [
    "Analysts needed",
    "12K / 40 reviews each a day",
    "~300"
   ],
   [
    "Review cost per day",
    "12K x $9.90 average",
    "~$119K"
   ]
  ],
  "answer": "About 10,000 to 15,000 alerts a day need human review (best guess about 12,000), costing about $119K a day.",
  "sanity": "About 0.06% of accounts a day and about $2.17 per account per year. The fraud-rate route gives about 13K. The flag rate and the auto-clear share are the biggest drivers."
 },
 {
  "id": "support-calls",
  "q": "How many customer support calls does a bank with 10 million customers get per day?",
  "approach": "Top-down by customer type: customers x calls per year, split into weekday and weekend, then cost by call reason, with a staffing check.",
  "steps": [
   [
    "Customers",
    "",
    "10M"
   ],
   [
    "Frequent callers: 10%",
    "1M customers x 8 calls a year",
    "8M calls"
   ],
   [
    "Occasional callers: 40%",
    "4M customers x 3 calls a year",
    "12M calls"
   ],
   [
    "Rare callers: 50%",
    "5M customers x 1 call a year",
    "5M calls"
   ],
   [
    "Calls per year",
    "8M + 12M + 5M",
    "25M"
   ],
   [
    "Calls per weekday",
    "25M x 85% / 250 weekdays",
    "85K"
   ],
   [
    "Calls per day on average",
    "25M / 365",
    "about 68K"
   ],
   [
    "Cost per year",
    "25M x $6.75 average cost per call",
    "about $169M"
   ],
   [
    "Agents needed",
    "85K calls x 6 min = 8.5K hours / 5 hours each",
    "about 1,700"
   ]
  ],
  "answer": "About 55,000 to 85,000 calls a day averaged over the week (best guess 68,000), about 85,000 on a weekday, costing about $135M to $190M a year.",
  "sanity": "2.5 calls and about $17 per customer a year. Staffing gives about 1 agent per 5,900 customers, in line with contact centers. How often each customer calls is the biggest driver."
 },
 {
  "id": "window-washers",
  "q": "How many window cleaners are needed for a city skyline of about 300 high-rises?",
  "approach": "Bottom-up: windows x cleanings per year by tower type, divided by the windows one washer cleans per year, then cleaning cost by tower type.",
  "steps": [
   [
    "High-rises",
    "",
    "~300"
   ],
   [
    "Windows per tower",
    "40 floors x 100 windows",
    "~4,000"
   ],
   [
    "Windows in the skyline",
    "300 x 4,000",
    "~1.2M"
   ],
   [
    "Cleanings per year",
    "300K x 6 + 600K x 4 + 300K x 2 (prestige, standard, budget)",
    "~4.8M"
   ],
   [
    "Cleanings per washer per day",
    "20 an hour x 6 hours",
    "~120"
   ],
   [
    "Cleanings per washer per year",
    "120 x 200 working days (weather)",
    "~24K"
   ],
   [
    "Washers needed",
    "4.8M / 24K",
    "~200"
   ],
   [
    "Cleaning cost per year",
    "1.8M x $4 + 2.4M x $3 + 0.6M x $2",
    "~$15.6M"
   ]
  ],
  "answer": "About 150 to 300 window cleaners, costing about $14M to $17M a year.",
  "sanity": "Area route: 300 towers x ~150K sq ft of glass x 4 = ~180M sq ft a year. A washer does ~1,000 sq ft an hour x 6 x 200 = 1.2M, so ~150 washers. That is about 0.7 washers and about $52K of cleaning per tower. Cleanings per year and working days are the biggest drivers."
 },
 {
  "id": "cheaper-routing",
  "q": "What are the annual savings from moving part of a card segment to a cheaper payment route?",
  "approach": "Split by card group: volume x share that can move x saving per dollar for each group, add them, then set an approval guardrail per group.",
  "steps": [
   [
    "Card segment volume",
    "given (assumption)",
    "$5B a year"
   ],
   [
    "Domestic debit",
    "$2B x 50% moves x 0.12 points",
    "$1.20M"
   ],
   [
    "Domestic credit",
    "$2B x 40% moves x 0.08 points",
    "$0.64M"
   ],
   [
    "Cross-border",
    "$1B x 20% moves x 0.08 points",
    "$0.16M"
   ],
   [
    "Annual saving",
    "$1.20M + $0.64M + $0.16M",
    "$2.0M a year"
   ],
   [
    "Blended",
    "$2.0M / $2.0B moved of $5B",
    "0.10 points, 40% moved"
   ],
   [
    "Approval guardrail",
    "saving / 20% margin",
    "0.6 / 0.4 / 0.4 points"
   ]
  ],
  "answer": "About $2M a year, from $2.0B moved, with a range of $0.5M to $3M. Debit gives 60% of it.",
  "sanity": "$2M on $5B is 4 basis points. Approval is the guardrail: with a 20% margin (assumption) a drop of 0.4 to 0.6 points erases the saving in that group, so pilot each group first."
 },
 {
  "id": "chargeback-cost",
  "q": "What do chargebacks cost a merchant each month, and what is a cut in the rate worth?",
  "approach": "Split by channel: transactions x chargeback rate x $65 for each channel, add them, then price a cut by channel.",
  "steps": [
   [
    "Online (card not present)",
    "8M x 0.9% = 72,000 x $65",
    "$4.68M"
   ],
   [
    "In-app and subscriptions",
    "4M x 0.5% = 20,000 x $65",
    "$1.30M"
   ],
   [
    "In-store",
    "8M x 0.1% = 8,000 x $65",
    "$0.52M"
   ],
   [
    "Monthly cost",
    "72,000 + 20,000 + 8,000 = 100,000 x $65",
    "$6.5M (0.5% blended)"
   ],
   [
    "Cut to 0.3%",
    "online 0.5%, in-app 0.3%, in-store 0.1% = 60,000",
    "$3.9M"
   ],
   [
    "Monthly saving",
    "$6.5M - $3.9M",
    "$2.6M (about $31M a year)"
   ]
  ],
  "answer": "About $6.5M a month. Cutting the rate from 0.5% to 0.3% saves about $2.6M a month, most of it online.",
  "sanity": "$6.5M is 0.65% of $1B in monthly sales. Online is 40% of transactions but 72% of the cost, so a cut starts there. Check that a cut does not add false declines."
 },
 {
  "id": "false-declines",
  "q": "What do false declines cost a merchant each month?",
  "approach": "Split by customer type: attempts x false decline rate x share who never return x $80 for each group, then add them.",
  "steps": [
   [
    "New customers",
    "0.8M x 5% = 40,000 declined, 80% never return = 32,000 x $80",
    "$2.56M"
   ],
   [
    "Returning customers",
    "3.2M x 1.25% = 40,000 declined, 40% never return = 16,000 x $80",
    "$1.28M"
   ],
   [
    "Wrongly declined",
    "40,000 + 40,000",
    "80,000 (2%)"
   ],
   [
    "Attempted sales blocked",
    "80,000 x $80",
    "$6.4M"
   ],
   [
    "Lost shoppers",
    "32,000 + 16,000",
    "48,000 (60%)"
   ],
   [
    "Lost sales",
    "$2.56M + $1.28M",
    "about $3.8M a month (about $46M a year)"
   ]
  ],
  "answer": "About $3.8M of sales a month (80,000 wrongly declined, 48,000 lost for good), two thirds of it from new customers.",
  "sanity": "$3.8M is about 1.2% of $320M of legitimate monthly sales, and it is sales, not profit. New customers are 20% of attempts but 67% of the loss, so fix them first. Measure the share who never return."
 },
 {
  "id": "transaction-storage",
  "q": "How much storage does a year of payment transaction data need?",
  "approach": "Split by transaction type: transactions x record size for each type, add them, x 365, then count logs, derived tables and copies.",
  "steps": [
   [
    "Card payments",
    "38.5M x 1.8 KB = 69.3 GB a day",
    "25.3 TB a year"
   ],
   [
    "Wallet payments",
    "11M x 2.0 KB = 22.0 GB a day",
    "8.0 TB a year"
   ],
   [
    "Bank transfers",
    "5.5M x 3.4 KB = 18.7 GB a day",
    "6.8 TB a year"
   ],
   [
    "Data a day",
    "69.3 + 22.0 + 18.7",
    "110 GB"
   ],
   [
    "Data a year",
    "110 GB x 365",
    "about 40 TB"
   ],
   [
    "With logs and derived tables x3",
    "40 TB x 3",
    "about 120 TB"
   ],
   [
    "On disk with 3 copies",
    "120 TB x 3",
    "about 360 TB (about $8K a month at $23 per TB, an assumption)"
   ]
  ],
  "answer": "About 110 GB a day and about 40 TB a year of raw data, closer to 360 TB on disk with logs, derived tables and copies.",
  "sanity": "55M a day is about 640 a second, a small stream, so 40 TB is believable for raw events. Card payments are 70% of transactions but 63% of the data. Record size and the number of copies move the answer most."
 },
 {
  "id": "card-payments-day",
  "q": "How many card payments happen in the US each day? (quick version)",
  "approach": "Split adults by card habit: adults x payments a day for each group, add them, x 365, then view by debit and credit.",
  "steps": [
   [
    "Heavy users",
    "52M x 2.0 a day",
    "104M"
   ],
   [
    "Regular users",
    "130M x 1.0 a day",
    "130M"
   ],
   [
    "Light users",
    "78M x 0.35 a day",
    "27.3M"
   ],
   [
    "Card payments a day",
    "104M + 130M + 27.3M",
    "about 261M, say 260M"
   ],
   [
    "Card payments a year",
    "261M x 365",
    "about 95B"
   ],
   [
    "Debit (assumed 60%)",
    "261M x 60%",
    "about 157M a day, 57B a year"
   ],
   [
    "Credit (assumed 40%)",
    "261M x 40%",
    "about 105M a day, 38B a year"
   ]
  ],
  "answer": "About 260 million card payments a day, roughly 95 billion a year (range about 180M to 390M a day). The true figure may differ.",
  "sanity": "Heavy users are 20% of adults but 40% of payments. The weakest assumptions are payments per person per group, the debit vs credit split, and cash use. This is a quick first pass: the longer card-transactions example adds recurring payments and lands higher."
 },
 {
  "id": "peak-load",
  "q": "How many transactions a second should a payment system be provisioned for?",
  "approach": "Split by traffic type: average a second x peak multiplier for each type, add them, then add 2 x safety headroom.",
  "steps": [
   [
    "Average load",
    "55M / 86,400 (from G2)",
    "about 630 a second"
   ],
   [
    "Online shopping",
    "315 a second x 4 at peak",
    "1,260 a second"
   ],
   [
    "In-store",
    "252 a second x 2 at peak",
    "504 a second"
   ],
   [
    "Recurring and batch",
    "63 a second x 2 at peak",
    "126 a second"
   ],
   [
    "Peak load",
    "1,260 + 504 + 126",
    "about 1,900 a second (3 x blended)"
   ],
   [
    "Capacity to provision",
    "1,890 x 2 headroom = 3,780, rounded up",
    "about 4,000 a second"
   ],
   [
    "Servers (500 a second each, assumption)",
    "4,000 / 500",
    "8 servers"
   ]
  ],
  "answer": "Average about 630 a second, peak about 1,900, provision for about 4,000 a second.",
  "sanity": "Online is 50% of average load but 67% of the peak. At 4,000 the peak runs at about 50% of capacity. Too little capacity means outages when sales matter, too much means idle cost, so use auto-scaling. The peak multiplier moves the answer most."
 },
 {
  "id": "processor-revenue",
  "q": "What is the annual revenue of a payment processor? (hypothetical practice assumption, not about any company)",
  "approach": "Split volume by payment method, apply a net take rate to each, add the groups, then cross-check by merchant size.",
  "steps": [
   [
    "Volume processed",
    "hypothetical (assumption)",
    "$1 trillion a year"
   ],
   [
    "Cards (60%)",
    "$600B x 0.25%",
    "$1.50B"
   ],
   [
    "Wallets (30%)",
    "$300B x 0.15%",
    "$0.45B"
   ],
   [
    "Bank transfers (10%)",
    "$100B x 0.05%",
    "$0.05B"
   ],
   [
    "Revenue",
    "$1.50B + $0.45B + $0.05B",
    "$2.0 billion a year (0.20% blended)"
   ],
   [
    "Cross-check by merchant size",
    "$500B x 0.12% + $300B x 0.22% + $200B x 0.37%",
    "$0.60B + $0.66B + $0.74B = $2.0B"
   ]
  ],
  "answer": "About $2.0 billion a year (range about $1.7B to $2.4B). A practice assumption, not a statement about any company.",
  "sanity": "Cards earn 75% of revenue from 60% of volume, so the card take rate and the payment mix move the answer most. The real rate varies by region, payment method and merchant size, and only the net amount the processor keeps counts as revenue."
 },
 {
  "id": "retry-recovery",
  "q": "What is the value of retrying soft-declined payments?",
  "approach": "Split soft declines by reason, apply a recovery rate to each, add them up, then express the gain as authorization rate.",
  "steps": [
   [
    "Declined payments",
    "30M attempts x 10%",
    "3M a month"
   ],
   [
    "Soft declines (retry candidates)",
    "3M x 30%",
    "900,000"
   ],
   [
    "Insufficient funds",
    "400,000 x 10%",
    "40,000 recovered"
   ],
   [
    "Issuer or network unavailable",
    "300,000 x 20%",
    "60,000 recovered"
   ],
   [
    "Generic do not honor",
    "200,000 x 17.5%",
    "35,000 recovered"
   ],
   [
    "Recovered by retries",
    "40,000 + 60,000 + 35,000",
    "135,000 (15% of soft declines)"
   ],
   [
    "Recovered sales",
    "135,000 x $60",
    "$8.1M a month"
   ],
   [
    "Authorization rate gain",
    "135,000 / 30M attempts",
    "0.45 points"
   ]
  ],
  "answer": "About $8.1M of sales a month (135,000 recovered payments), about 0.45 points of authorization rate, roughly $97M a year. Range about $5.4M to $10.8M.",
  "sanity": "That is sales, not profit: at a 20% margin (assumption) it is about $1.6M a month. The recovery rate by decline type and the soft decline share are the weakest assumptions, so measure them from retry logs. Cap retries per payment so they do not annoy issuers and shoppers."
 }
];
