// Content for the chairlift page. Checked Dec 11, 2026 (Airbnb totals include Airbnb fees, not tax).
// Order is by drive time from Atlanta, closest first.
window.TRIP = (() => {
  const plans = {
    sun: { label: 'Leave Sunday', short: 'Sun', dates: 'Jan 3 to 7', nights: 4, skiDays: 3, skiNames: 'Mon, Tue and Wed', food: 5, checkIn: '2027-01-03' },
    mon: { label: 'Leave Monday', short: 'Mon', dates: 'Jan 4 to 7', nights: 3, skiDays: 2, skiNames: 'Tue and Wed', food: 4, checkIn: '2027-01-04' },
  };
  // ski: lift + rental per person for the plan. rent: the rental part of that. skiAt: where that price comes from, if not obvious.
  const resorts = [
    {
      id: 'highcountry', name: 'NC High Country', place: 'Boone and Banner Elk, NC', drive: '5h 15m', rt: 540,
      rating: { overall: 3.5, terrain: 3.0, variety: 4.5, quality: 3.0, beginner: 3.0, why: { terrain: "Sugar: 1,200 ft, 125 acres", variety: "50 runs over 3 hills, 6 parks", quality: "3 fast lifts at Sugar, mixed reviews", beginner: "28% easy runs" } },
      line: 'Three hills 20 minutes apart. Shortest drive by far.',
      stats: { vertical: '1,200 ft', trails: '20 at Sugar', lifts: '7 at Sugar', night: 'All 3 hills', snowmaking: '100%', snowfall: '50 in' },
      highlights: [
        'Sugar has 1,200 ft of vertical, Beech tops out at 5,506 ft',
        'App Ski Mountain lights every slope and runs 4 terrain parks',
        'Boone is a college town, so there is stuff to do at night',
      ],
      deal: 'App Ski Mountain student rate: $46 lift, bought online ahead. Bring your student ID and class schedule. Rental from $32 a day for skis; snowboards cost more. Sugar is about $65 a weekday for adults; Beech hasn\'t posted 2027 prices',
      skiAt: 'at App Ski Mountain, student rate',
      dealUrl: 'https://appskimtn.com/ski-tickets',
      ski: { sun: 234, mon: 156 }, rent: { sun: 96, mon: 64 },
      first: { text: 'App Ski Mountain does a 1-hour beginner group lesson for $37. It stays on the learning area, so you still get the rest of the day.', url: 'https://appskimtn.com/lessons' },
      photos: [
        { f: "highcountry-1.webp", cap: "Sugar Mountain from a drone", author: "Dave Malkoff", license: "CC BY-NC-SA 2.0", page: "https://www.flickr.com/photos/malkoff/50777414996" },
        { f: "highcountry-2.webp", cap: "Sugar on a bluebird day", author: "Henry de Saussure Copeland", license: "CC BY-NC 2.0", page: "https://www.flickr.com/photos/hdescopeland/4297356728" },
      ],
      gear: { shop: "On-mountain shops at each hill. App needs an online reservation; Sugar is walk-up only", quality: "Sugar reviews mention slow lines and tired gear", tip: "Pick up the night before, or rent from Ski Country Sports near Sugar" },
      trailMaps: [{ hill: "Sugar", url: "https://skisugar.com/trailmap/" }, { hill: "Beech", url: "https://www.beechmountainresort.com/mountain/winter-trail-map/" }, { hill: "App", url: "https://appskimtn.com/trail-map" }],
      // Cheapest Monday total first.
      stays: [
        { id: '921888816877689370', name: 'Cozy Boone cabin', area: 'Boone, 9 min to town', sleeps: 6, beds: '2 bedrooms, fireplace', price: { mon: 469, sun: 500 }, note: 'The cheapest one here', rating: 4.88, reviews: 95, badge: "Guest favorite", rooms: "King, queen + 2 singles, queen in the living room. 1 bath", amenities: ["Fireplace", "Full kitchen", "Backyard"], headsUp: "One bath for 6. About 4,200 ft up, and the listing says AWD or 4WD from Nov to Apr. Farther from the ski hills than most" },
        { id: '45275040', name: 'SugarTop condo', area: 'On top of Sugar Mountain', sleeps: 6, beds: '2 bedrooms + sofa bed', price: { mon: 515, sun: null }, note: 'Ski from the building', rating: 4.89, reviews: 175, badge: "Guest favorite", rooms: "King, queen, sofa bed. 2 baths", amenities: ["Indoor pool, hot tub and sauna in the building", "Balcony with Blue Ridge views", "Full kitchen, washer, elevator"], headsUp: "Host says bring chains or AWD. No carbon monoxide alarm listed. One review called it musty" },
        { id: '1688634709721172759', name: 'Mill Ridge cabin', area: 'Between Boone and Banner Elk', sleeps: 8, beds: '3 bedrooms, 3 baths', price: { mon: 595, sun: 792 }, note: 'Central to all three hills', rating: 5.0, reviews: 19, badge: "Guest favorite", rooms: "Queen, queen, single + bunk + futon. 3 baths", amenities: ["Fire pit and deck with heaters", "Full kitchen, washer and dryer", "Electric fireplace, Apple TV"], headsUp: "Only 19 reviews so far" },
        { id: '51868615', name: 'Banner Elk ridge condo', area: 'Banner Elk, 10 to 15 min to Sugar and Beech', sleeps: 6, beds: '3 bedrooms, shared hot tub', price: { mon: 688, sun: 877 }, note: 'Top floor with views, good value for 5 or 6', rating: 4.96, reviews: 144, badge: "Guest favorite", rooms: "King, queen, 2 singles. 2 baths", amenities: ["Shared hot tub", "Top floor with mountain views", "Full kitchen"], headsUp: "Steep road up: host says AWD, 4x4 or chains if icy. Neighbors below, so keep it quiet" },
        { id: '1511951705802711562', name: 'SugarTop loft condo', area: 'SugarTop, on Sugar Mountain', sleeps: 4, beds: '2 bedrooms, hot tub', price: { mon: 690, sun: null }, note: 'On the mountain, well reviewed', rating: 4.96, reviews: 47, badge: "Guest favorite", rooms: "King, 2 singles. 2 baths", amenities: ["Free shuttle to the lifts on weekends", "Hot tub", "Full kitchen"], headsUp: "The shuttle only runs weekends, holidays and peak days, so it is not a walk to the lift. No carbon monoxide alarm listed" },
        { id: '43535661', name: 'Beech Mountain fireplace condo', area: 'Beech Mountain, minutes to the slopes', sleeps: 6, beds: '2 bedrooms, indoor pool and hot tub', price: { mon: 718, sun: 923 }, note: 'Fireplace, walk to dinner', age: 'Booker must be 21 or older, no booking for someone else', rating: 4.94, reviews: 121, badge: "Guest favorite", rooms: "King, queen, sofa bed. 2 baths", amenities: ["Shared indoor pool, hot tub and sauna", "Fireplace", "Full kitchen"], headsUp: "Not slopeside, so a short drive or shuttle. Listing recommends 4WD, AWD or chains in snow" },
        { id: '816658641610486973', name: 'Boone Blue Ridge cottage', area: 'Between Boone and Blowing Rock', sleeps: 8, beds: '3 bedrooms, fire table', price: { mon: 784, sun: 994 }, note: 'Room for 8, with a fire table', rating: 4.97, reviews: 177, badge: "Guest favorite", rooms: "Queen, 2 singles, queen + sofa bed. 2 baths", amenities: ["Fire table", "Fast wifi", "Full kitchen"], headsUp: "Host says 4x4 or AWD when roads are icy. No hot tub. Farther from Sugar and Beech" },
        { id: '34124873', name: 'Seven Devils arcade chalet', area: 'Seven Devils, 15 min to Sugar and Beech', sleeps: 10, beds: '3 bedrooms, arcade', price: { mon: 832, sun: 1009 }, note: 'Arcade and games, 833 reviews', age: 'Booker must be 21 or older', rating: 4.95, reviews: 833, badge: "Guest favorite", rooms: "King, queen, double + 2 singles, air mattress. 2 baths", amenities: ["Arcade and games", "Mountain views", "Full kitchen"], headsUp: "The last two roads are very steep and lightly plowed: AWD or 4WD in snow, and the Seven Devils chain law applies" },
        { id: '1229888690874308143', name: 'Slopeside Sugar house', area: 'Ski-in/ski-out on Sugar Mountain', sleeps: 6, beds: '2 bedrooms, shared hot tub', price: { mon: 929, sun: 1160 }, note: 'Steps from a lift, resort pool next door', rating: 4.98, reviews: 40, badge: "Guest favorite", rooms: "King, 2 singles, sofa bed. 2 baths", amenities: ["Ski-in/ski-out by the Oma's Meadow lift", "Shared hot tub, resort pool next door", "Full kitchen"], headsUp: "Only 2 bedrooms, so with 5 or 6 someone gets the sofa bed. Only 40 reviews" },
        { id: '1781166843051375000', name: 'Beech Mountain house', area: '8 min to Beech', sleeps: 13, beds: '5 bedrooms, hot tub, game room', price: { mon: 1357, sun: 1682 }, note: 'The splurge', rating: 5.0, reviews: 8, badge: "Guest favorite", rooms: "3 kings, queen, 2 bunks, sofa bed. 4 baths", amenities: ["Private hot tub with views", "Game room with pool table", "Fire pit, grill, washer and dryer"], headsUp: "Only 8 reviews. AWD strongly recommended" },
      ],
    },
    {
      id: 'winterplace', name: 'Winterplace', place: 'Ghent, WV', drive: '6h 55m', rt: 900,
      rating: { overall: 2.5, terrain: 1.5, variety: 2.0, quality: 2.0, beginner: 3.5, why: { terrain: "603 ft, 90 acres", variety: "28 runs, 2 parks", quality: "No fast lifts, average reviews", beginner: "40% easy runs" } },
      line: 'Small and easygoing, right off I-77.',
      stats: { vertical: '603 ft', trails: '28', lifts: '9', night: 'Mon only', snowmaking: '100%', snowfall: '38 in' },
      highlights: [
        'Small and gentle, good if anyone is new',
        'Biggest snow tubing park in West Virginia',
        'Lift tickets are $60 on Tuesday and Wednesday',
      ],
      deal: 'No student deal. Tickets $89 Monday, $60 Tuesday and Wednesday. Rental $42 a day, $75 for 2 days or $105 for 3 days',
      dealUrl: 'https://winterplace.com/tickets-passes/lift-tickets',
      ski: { sun: 314, mon: 195 }, rent: { sun: 105, mon: 75 },
      first: { text: 'There\'s a 90-minute first-timer group lesson at 10am, noon, 2pm and 4pm. Book online at least a day ahead.', url: 'https://winterplace.com/learn-to/take-a-lesson' },
      photos: [
        { f: "winterplace-1.webp", cap: "Winterplace from above", author: "Skiwinterplace", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Winterplace_Ski_Resort_from_above.jpg" },
        { f: "winterplace-2.webp", cap: "Tubing runs lit up at night", author: "HalfGig", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Winterplace_snow_tubing_runs.jpg" },
      ],
      gear: { shop: "On-mountain shop, opens at 8am. Helmet $10 extra", quality: "Few reviews of the gear itself", tip: "Fill out the waiver online first to skip part of the line" },
      trailMaps: [{ hill: "Winterplace", url: "https://winterplace.com/mountain/trail-map" }],
      stays: [
        { id: '1803756222154895581', name: 'The Ghent Getaway', area: '5 min to the lifts', sleeps: 4, beds: '2 bedrooms, 1 bath', price: { mon: 460, sun: 580 }, note: 'Closest to the slopes', rating: null, reviews: 1, badge: "New listing", rooms: "King, double. 1 bath", amenities: ["Full kitchen, washer and dryer", "Covered porch with grill", "Free parking"], headsUp: "Too new to judge. Smoking allowed outside" },
        { id: '1247799598993121547', name: 'Mellow Yellow', area: 'Beckley, about 20 min', sleeps: 8, beds: '3 bedrooms, 2 baths', price: { mon: 606, sun: 808 }, note: '70s themed, with a piano and board games', rating: 5.0, reviews: 285, badge: "Guest favorite", rooms: "2 queens, 2 sets of bunks. 2 baths", amenities: ["Enclosed porch with board games and a piano", "Full kitchen, washer and dryer", "65-inch TV, fenced yard"], headsUp: "Parking is shared with the Airbnb next door" },
        { id: '1761655671295700988', name: 'The Basecamp', area: 'About 7 min to the lifts', sleeps: 12, beds: '5 bedrooms', price: { mon: 1043, sun: 1359 }, note: 'Farmhouse on 4 acres', rating: null, reviews: 2, badge: "Superhost", rooms: "King, 4 queens, couch. 2 baths", amenities: ["Farmhouse on 4 acres with views", "Sunroom and 75-inch TV", "Washer, dryer, big backyard"], headsUp: "Only 2 reviews. 2 baths for 12" },
      ],
    },
    {
      id: 'wintergreen', name: 'Wintergreen', place: 'Blue Ridge, VA', drive: '8h 10m', rt: 980,
      rating: { overall: 2.5, terrain: 3.0, variety: 2.0, quality: 2.5, beginner: 1.5, why: { terrain: "1,003 ft, 129 acres", variety: "27 runs, 1 park", quality: "2 fast six-packs, little natural snow", beginner: "Only 23% easy, 42% advanced" } },
      line: 'Steep, fast lifts, and the best student deal we found.',
      stats: { vertical: '1,003 ft', trails: '27', lifts: '5', night: 'From 4pm', snowmaking: '100%', snowfall: '20 in' },
      highlights: [
        'Student Daze: lift and rental for $59 a day with any student ID',
        'Two high-speed six-person chairs',
        '42% of the trails are advanced',
      ],
      deal: 'Student Daze: $59 a day for lift + rental, or $39 lift only, Mon to Thu from Jan 4. Join the free e-Club a day ahead, then buy at the window with your student ID',
      dealUrl: 'https://www.wintergreenresort.com/activity/special-offers/',
      ski: { sun: 177, mon: 118 }, rent: { sun: 60, mon: 40 },
      first: { text: 'Student Daze takes 25% off the Never Ever group lesson if you rent. The lesson price itself isn\'t posted.', url: 'https://www.wintergreenresort.com/lessons/' },
      photos: [
        { f: "wintergreen-1.webp", cap: "A February weekend at Wintergreen", author: "Kyle T.", license: "CC BY 2.0", page: "https://www.flickr.com/photos/wackyland/383039520/" },
      ],
      gear: { shop: "Resort shop in the Skyline Pavilion. Rossignol skis, new HEAD boots", quality: "Few reviews, but the boots were just replaced", tip: "Student Daze is window-only, so get there when it opens" },
      trailMaps: [{ hill: "Wintergreen", url: "https://www.wintergreenresort.com/wp-content/uploads/2023/07/wintergreen-trail-map.pdf" }],
      stays: [
        { id: '839413183299289038', name: 'Slopeside chalet', area: '2 min to the lifts', sleeps: 8, beds: '3 bedrooms, wood stove, fire pit', price: { mon: 516, sun: 607 }, note: 'Wood stove, fire pit, dogs OK', age: 'Under 25: message the host before booking', rating: 4.94, reviews: 66, badge: "Superhost", rooms: "Queen, 2 singles, double, sofa bed. 3 baths", amenities: ["Wood-burning fireplace and fire pit", "Full kitchen, washer and dryer", "Parking for 4 cars"], headsUp: "Lots of stairs. Jacuzzi jets are broken" },
        { id: '24848670', name: 'GreenHouseNelson', area: 'Nellysford, about 20 min', sleeps: 6, beds: '3 bedrooms, 1.5 baths', price: { mon: 507, sun: 638 }, note: 'Near the Route 151 breweries', rating: 4.88, reviews: 541, badge: "Guest favorite", rooms: "3 queens, sofa bed. 1.5 baths", amenities: ["Big mountain views, porch, fire pit", "Full kitchen, washer and dryer", "Single level"], headsUp: "Only 1.5 baths. Maps sends you to the wrong entrance" },
      ],
    },
    {
      id: 'massanutten', name: 'Massanutten', place: 'Shenandoah Valley, VA', drive: '8h 45m', rt: 1072,
      rating: { overall: 2.0, terrain: 2.5, variety: 1.5, quality: 2.5, beginner: 2.0, why: { terrain: "1,175 ft but only 83 acres", variety: "23 runs, 2 parks", quality: "Little natural snow, about 15 in a year", beginner: "27% easy, learning center at the base" } },
      line: 'A full resort with big rental houses inside the gates.',
      stats: { vertical: '1,175 ft', trails: '23', lifts: '7', night: 'Not posted yet', snowmaking: '100%', snowfall: '15 in' },
      highlights: [
        'Rental homes with hot tubs and saunas a few minutes from the lifts',
        'Indoor waterpark and night tubing if anyone wants a day off',
        'Mostly intermediate runs, all with snowmaking',
      ],
      deal: 'No student deal right now. About $67 a day Tue to Thu, $112 on Mon Jan 4 (holiday rate), rental $57',
      dealUrl: 'https://www.massresort.com/play/snow-sports/hours-rates/',
      ski: { sun: 417, mon: 248 }, rent: { sun: 171, mon: 114 },
      first: { text: 'Lessons need a lift ticket on top. The 2027 lesson prices aren\'t posted yet.', url: 'https://www.massresort.com/snow-sports/ski-lessons/' },
      photos: [
        { f: "massanutten-2.webp", cap: "The resort from the peak, in summer", author: "P199", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Massanutten_resort.JPG" },
      ],
      gear: { shop: "Big resort shop, about 1,800 ski sets. Powder Shack nearby is an off-mountain option", quality: "No recent reviews of the gear", tip: "Reserve rentals with your lift ticket so they do not sell out" },
      trailMaps: [{ hill: "Massanutten", url: "https://www.massresort.com/downloads/c5e8672d3eadd149b7bd93b63c69bca53f90504bedeb0719dbe54f0548497f02.pdf" }],
      stays: [
        { id: '1345250408770634049', name: 'Hot tub, sauna and theater house', area: '4 min to the lifts', sleeps: 14, beds: '5 bedrooms, 4 baths', price: { mon: 960, sun: 1293 }, note: 'Game room and arcade', rating: 4.96, reviews: 89, badge: "Superhost", rooms: "2 kings, 2 queens, bunks, full. 4 baths", amenities: ["Hot tub and infrared sauna", "Home theater and game room with arcade", "Fireplace and fire table"], headsUp: "Steep driveway, AWD in snow" },
        { id: '1696167780741857249', name: 'TheScribe&TheSeason', area: 'McGaheysville', sleeps: 9, beds: '3 bedrooms, sauna, cold plunge', price: { mon: 1006, sun: null }, note: 'Sauna, cold plunge and mini golf', rating: 5.0, reviews: 40, badge: "Guest favorite", rooms: "King, queen + single, full + 2 singles. 2.5 baths", amenities: ["Private hot tub and sauna", "Fire pit, mini golf, board games", "Full kitchen, washer and dryer"], headsUp: "Nothing notable in reviews" },
      ],
    },
    {
      id: 'snowshoe', name: 'Snowshoe', place: 'Pocahontas County, WV', drive: '9h 25m', rt: 1150,
      rating: { overall: 4.5, terrain: 5, variety: 5, quality: 4.5, beginner: 3.5, why: { terrain: "1,500 ft, 257 acres", variety: "61 runs, 4 parks", quality: "About 111 in of snow a year, 3 fast lifts", beginner: "40% easy runs" } },
      line: 'The big one. A village on top and 1,500 ft of skiing below it.',
      stats: { vertical: '1,500 ft', trails: '61', lifts: '14', night: 'Silver Creek', snowmaking: '100%', snowfall: '111 in' },
      highlights: [
        'Most vertical of the six, 1,500 ft',
        'Upside down: you start at the village up top and ski down',
      ],
      deal: 'No student deal we could find. About $90 a weekday for ages 13 to 22, or $100 if you\'re 23 or older (OnTheSnow\'s 2027 list). Rental $55 a day',
      dealUrl: 'https://www.snowshoemtn.com/plan-your-trip/lift-tickets-season-pass',
      ski: { sun: 435, mon: 290 }, rent: { sun: 165, mon: 110 },
      first: { text: 'Mountain Ready is a 1.5-hour first-timer lesson (13 and up) with cheaper add-on rental and a beginner-area lift ticket. Price not posted yet.', url: 'https://www.snowshoemtn.com/plan-your-trip/snowboard-ski-lessons' },
      photos: [
        { f: 'snowshoe-1.webp', cap: 'Top of the Western Territory', author: 'VermontPowderKing', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Top_of_Snowshoe_Western_Territory.jpg' },
        { f: 'snowshoe-2.webp', cap: 'The village at dusk', author: 'Marvin Kuo', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:The_Village_at_Snowshoe.jpg' },
      ],
      trailMaps: [{ hill: "Snowshoe", url: "https://www.snowshoemtn.com/mountain-info/maps" }],
      gear: { shop: "Four resort shops, pick up at the one nearest your run", quality: "No independent reviews of the gear found", tip: "Reserve online; Ski Barn in Slatyfork is an off-mountain option" },
      // Cheapest Monday total first.
      stays: [
        { id: '32758849', name: "Tacy's Cabin", area: 'Slaty Fork, 15 to 20 min out', sleeps: 4, beds: '2 bedrooms, fireplace', price: { mon: 689, sun: 890 }, note: 'The cheapest one here, on 142 acres by the national forest', rating: 4.79, reviews: 98, badge: "Superhost", rooms: "2 doubles + single, queen. 1 bath", amenities: ["Full kitchen, washer and dryer, fireplace", "Fire pit, backyard, free parking", "Wifi"], headsUp: "One bath for 4, and stairs. Country roads in; the drive time is our guess, the listing doesn't say" },
        { id: '53780955', name: 'Mountain Lodge condo', area: 'Slopeside by the Ballhooter lift, near the village', sleeps: 4, beds: '1 bedroom, shared hot tub and pool', price: { mon: 745, sun: 960 }, note: 'Cheapest slopeside stay for 4, newly renovated', rating: 4.76, reviews: 85, badge: "Superhost", rooms: "Queen, sofa bed. 1 bath", amenities: ["Ski-in/ski-out, ski storage for 4", "Kitchen, wifi, workspace", "Shared pool and hot tub, free parking"], headsUp: "One bedroom and one bath for 4. No carbon monoxide alarm listed. Usually booked" },
        { id: '22343574', name: 'Overlook Village townhouse', area: '10 to 15 min to the top', sleeps: 6, beds: '3 bedrooms, shared hot tub', price: { mon: 1005, sun: 1305 }, note: 'Usually booked, grab it early', rating: 4.82, reviews: 224, badge: "Guest favorite", rooms: "Queen, double, loft with queen + sofa bed. 1 bath", amenities: ["Shared outdoor hot tub", "Full kitchen, 2 TVs", "Parking at the door, plowed daily"], headsUp: "One bath for 6. A bit dated" },
        { id: '45517267', name: 'View at Jerk Ridge', area: 'Slaty Fork, 20 min to Snowshoe', sleeps: 13, beds: '5 bedrooms, game room', price: { mon: 1060, sun: 1391 }, note: 'Room for 13, with valley views and a game room', rating: 4.77, reviews: 102, badge: "Superhost", rooms: "4 queens, single + 2 bunks. 3 baths", amenities: ["Mountain and valley views, fire pit", "Game room with ping pong and foosball", "Full kitchen, Starlink wifi"], headsUp: "Host says 4WD is required in winter, and reviewers say the steep road is hard in bad weather. No cell service, wifi calling only" },
        { id: '47531491', name: 'Silver Creek condo 1703', area: 'Silver Creek, 2.5 road miles to the village', sleeps: 6, beds: '2 bedrooms, shared hot tub and pool', price: { mon: 1170, sun: 1700 }, note: 'Ski-in/ski-out, cheaper than 1207 in the same building', rating: 4.84, reviews: 62, badge: "Guest favorite", rooms: "King, second bedroom, queen sleeper sofa. 2 baths", amenities: ["Ski-in/ski-out, shared hot tub, heated pool, sauna", "Washer and dryer, full kitchen", "Free parking"], headsUp: "Take the free shuttle to the village. Quiet hours from 10 PM" },
        { id: '761532420069122585', name: 'Peaceful Mountain Cabin', area: 'About 8 miles out', sleeps: 8, beds: '3 bedrooms, fire pit, creek', price: { mon: 1216, sun: 1675 }, note: 'By a creek, with a fire pit', rating: 5.0, reviews: 73, badge: "Guest favorite", rooms: "3 queens, sofa bed. 1 bath", amenities: ["Gas fireplace, deck, fire pit", "Full kitchen, washer and dryer", "Quiet and private, fast wifi"], headsUp: "No cell service. One bath for 8" },
        { id: '15043391', name: 'Silver Creek condo 1207', area: 'Silver Creek, 2.5 road miles to the village', sleeps: 6, beds: '2 bedrooms, shared hot tub and pool', price: { mon: 1338, sun: 2047 }, note: 'Ski-in/ski-out at the night skiing and tubing side', rating: 4.86, reviews: 106, badge: "Superhost", rooms: "King, 2 singles. 2 baths", amenities: ["Ski-in/ski-out, shared hot tub and pool", "Washer, full kitchen, elevator", "Free parking"], headsUp: "Take the free on-call shuttle or drive to the village. The balcony door has no knob. Quiet hours 10 PM to 8 AM, $150 refundable deposit" },
        { id: '38076681', name: 'Slaty Fork log cabin', area: 'Slaty Fork, about 15 min out', sleeps: 10, beds: '4 bedrooms + loft, private hot tub', price: { mon: 1452, sun: 1848 }, note: 'Private hot tub and a game room', rating: 4.87, reviews: 77, badge: "Superhost", rooms: "4 queens, loft with 2 singles. 2 baths", amenities: ["Private hot tub, deck with mountain views", "Washer and dryer, full kitchen, fireplace", "Game room, free parking, wifi"], headsUp: "Host recommends 4WD in winter, so plan for chains. The drive time is our guess; the listing only says near Snowshoe" },
        { id: '1461645437873406476', name: 'Steps 2 Slope condo', area: 'Slopeside by the Soaring Eagle lift', sleeps: 7, beds: '2 bedrooms, ski-in/ski-out', price: { mon: 1851, sun: 2433 }, note: 'Ski-in/ski-out corner unit with a wraparound balcony', age: 'Booker must be 21 or older and stay the whole trip', rating: 5.0, reviews: 15, badge: "Guest favorite", rooms: "King + fold-out single chair, queen, full sleeper sofa. 2 baths", amenities: ["Ski-in/ski-out by Soaring Eagle, 2 ski lockers", "Washer and dryer, full kitchen, gas fireplace", "Underground parking, shared hot tubs and sauna"], headsUp: "Only 15 reviews, and the priciest here. Soaring Eagle is at the quiet far end, so take the free shuttle to the village" },
      ],
    },
    {
      id: 'canaan', name: 'Canaan Valley', place: 'Davis, WV', drive: '10h 10m', rt: 1170,
      rating: { overall: 3.0, terrain: 2.5, variety: 4.5, quality: 3.5, beginner: 1.5, why: { terrain: "Timberline next door has 1,000 ft", variety: "48 runs across the two hills", quality: "117+ in of snow a year (resort figure), good reviews", beginner: "Canaan only: 20% easy, with a beginner area at the base" } },
      line: 'Two small hills side by side in a high mountain valley.',
      stats: { vertical: '850 ft', trails: '26 + 22', lifts: '4', night: 'No', snowmaking: '100%', snowfall: '117 in' },
      highlights: [
        'Timberline is next door, with 1,000 ft, 22 more runs and a 2-mile run',
        'College Days: lift and rental for $70 a day',
        'Davis and Thomas are tiny, cute mountain towns',
      ],
      deal: 'College Days at Canaan: $55 lift only or $70 with rental, midweek, not on holidays. Call 304-866-4123 to check Jan 4 to 6. Timberline is a separate ticket, $114 a day',
      dealUrl: 'https://www.canaanresort.com/winter-activities/ski-deals-promotions',
      ski: { sun: 210, mon: 140 }, rent: { sun: 45, mon: 30 },
      first: { text: 'The Never Ever lesson is $25 with a beginner-area lift pass, weekdays at 1pm. Rental is extra.', url: 'https://www.canaanresort.com/winter-activities/lessons-programs' },
      photos: [
        { f: "canaan-1.webp", cap: "Riding the chair at Timberline", author: "Daimon Eklund", license: "CC BY-NC 2.0", page: "https://www.flickr.com/photos/slack13/2342230386/" },
        { f: "canaan-2.webp", cap: "A front rolling in", author: "Daimon Eklund", license: "CC BY-NC 2.0", page: "https://www.flickr.com/photos/slack13/2341398253/" },
      ],
      gear: { shop: "Canaan and Timberline each have a shop. Timberline includes a helmet", quality: "Thin reviews: one said Timberline gear looked new", tip: "Timberline lets you pick up the evening before" },
      trailMaps: [{ hill: "Canaan", url: "https://www.canaanresort.com/general-uploads/Files/2026-Canaan-Valley-Trail-Map-Final-2.pdf" }, { hill: "Timberline", url: "https://timberlinemountain.com/trail-map" }],
      stays: [
        { id: '1756206831244485496', name: 'Wild Mountain Chalet', area: 'Thomas, walk to town', sleeps: 8, beds: '3 bedrooms, 3.5 baths', price: { mon: 637, sun: 816 }, note: 'Gas fireplace, jetted tub', rating: 5.0, reviews: 5, badge: "Guest favorite", rooms: "2 kings, double + bunk. 3.5 baths", amenities: ["Fireplace and jetted tub", "Full kitchen, washer, garage parking", "Walk to downtown Thomas"], headsUp: "New, only 5 reviews" },
        { id: '1289465068308278594', name: 'Blackwater Basecamp', area: 'Davis', sleeps: 12, beds: '5 bedrooms', price: { mon: 683, sun: 854 }, note: 'Huge kitchen, walk to Blackwater Falls', rating: 4.89, reviews: 87, badge: "Guest favorite", rooms: "King, queen, 2 doubles, 2 bunks. 2 baths", amenities: ["Huge kitchen with double oven", "Fenced yard with fire pit and grill", "Walk to Davis and Blackwater Falls"], headsUp: "Steep stairs. 2 baths for 12" },
        { id: '1763907210673309104', name: 'Stag & Stone', area: 'Davis', sleeps: 8, beds: '3 bedrooms', price: { mon: 705, sun: 994 }, note: 'Brand new, walk to downtown Davis', rating: 5.0, reviews: 13, badge: "Guest favorite", rooms: "King, 2 singles, double + 2 singles. 2 baths", amenities: ["Brand new, full kitchen", "Fenced yard, fire pit, porches", "Walk to downtown Davis"], headsUp: "Icy stairs after snow" },
      ],
    },
  ];
  // One row per hill for the stats table at the bottom; resort is the trip id above. From each resort's site and OnTheSnow, Dec 2026.
  const hillStats = [
    { hill: 'Sugar Mountain', resort: 'highcountry', vertical_ft: '1,200', summit_ft: '5,300', acres: '125', runs: '20', split: '40 / 40 / 20', snowmaking: '100%', snowfall_in: '~50', lifts: '7 (3)', parks: 'n/a', night: 'Yes, 14 of 20 slopes', reviews: '2.5 (154)' },
    { hill: 'Beech Mountain', resort: 'highcountry', vertical_ft: '830', summit_ft: '5,506', acres: '95', runs: '17', split: '18 / 53 / 24 (+6 freestyle)', snowmaking: '100%', snowfall_in: '~43', lifts: '9 (0)', parks: '2', night: 'Yes, lifts to 9 pm Mon-Thu, 10 pm Fri-Sun', reviews: '2.6 (99)' },
    { hill: 'App Ski Mountain', resort: 'highcountry', vertical_ft: '365', summit_ft: '4,000', acres: '27', runs: '13', split: '25 / 50 / 25', snowmaking: '100%', snowfall_in: '28', lifts: '6 (0)', parks: '4', night: 'Yes, 100% of slopes; Nov 20 to Mar 13', reviews: '3.1 (49)' },
    { hill: 'Winterplace Ski Resort', resort: 'winterplace', vertical_ft: '603', summit_ft: '3,600', acres: '90+', runs: '28', split: '40 / 35 / 25', snowmaking: '100%', snowfall_in: '38', lifts: '9 (0)', parks: '2', night: 'Yes, 26 slopes; off Tue/Wed', reviews: '2.8 (58)' },
    { hill: 'Wintergreen Resort', resort: 'wintergreen', vertical_ft: '1,003', summit_ft: '3,515', acres: '129', runs: '27', split: '23 / 35 / 42', snowmaking: '100%', snowfall_in: '20', lifts: '5 (2)', parks: '1', night: 'Yes, 4pm to close; midweek Jan days n/a', reviews: '2.9 (79)' },
    { hill: 'Massanutten Resort', resort: 'massanutten', vertical_ft: '1,175', summit_ft: '2,922', acres: '83', runs: '23', split: '27 / 43 / 30', snowmaking: '100%', snowfall_in: '15', lifts: '7 (1)', parks: '2', night: 'Not posted yet', reviews: '3.2 (48)' },
    { hill: 'Snowshoe Mountain', resort: 'snowshoe', vertical_ft: '1,500', summit_ft: '4,848', acres: '257', runs: '61', split: '40 / 33 / 27', snowmaking: '100%', snowfall_in: '111', lifts: '14 (3)', parks: '4', night: 'Yes, Silver Creek, 12 trails, to 9pm', reviews: '3.2 (161)' },
    { hill: 'Canaan Valley Resort', resort: 'canaan', vertical_ft: '850', summit_ft: '4,280', acres: '95', runs: '26', split: '20 / 36 / 44', snowmaking: '100%', snowfall_in: '117+ (resort)', lifts: '4 (0)', parks: '1', night: 'No', reviews: '3.2 (36)' },
    { hill: 'Timberline Mountain', resort: 'canaan', vertical_ft: '1,000', summit_ft: '4,268', acres: '100', runs: '22', split: '50 / 30 / 20', snowmaking: '100%', snowfall_in: '79', lifts: '4 (1)', parks: '2', night: 'No regular midweek; unconfirmed', reviews: '3.0 (72)' },
  ];
  const awd = s => /AWD|4WD|chains/i.test(s.note + ' ' + s.headsUp);
  const link = (stay, plan, n) => `https://www.airbnb.com/rooms/${stay.id}?check_in=${plans[plan].checkIn}&check_out=2027-01-07&adults=${n}`;
  // Rough per-person cost: cheapest listed stay that fits the group (with 6, skip stays that need AWD unless nothing else fits), 12% tax, gas (Forester 26 mpg, plus a 32 mpg sedan for 6), lift + rental, $25/day food.
  const breakdown = (r, plan, n) => {
    const fits = r.stays.filter(s => s.sleeps >= n && s.price[plan]).sort((a, b) => (n === 6) * (awd(a) - awd(b)) || a.price[plan] - b.price[plan]);
    if (!fits.length) return null;
    const s = fits[0], gas = (r.rt / 26) * 3 + (n === 6 ? (r.rt / 32) * 3 : 0);
    const R = Math.round, parts = { stay: R(s.price[plan] * 1.12 / n), stayName: s.name, awd: n === 6 && awd(s), gas: R(gas / n), ski: r.ski[plan], rent: r.rent ? r.rent[plan] : null, food: 25 * plans[plan].food };
    parts.total = parts.stay + parts.gas + parts.ski + parts.food;
    return parts;
  };
  const estimate = (r, plan, n) => { const b = breakdown(r, plan, n); return b && b.total; };
  return {
    plans, resorts, hillStats, link, awd, estimate, breakdown, sizes: [3, 4, 5, 6], checked: 'Dec 11, 2026',
    cars: n => (n <= 5 ? 'Forester' : 'Forester + sedan'),
    group: 'Sized for one carload: 3 to 5 of us in the Forester, or 6 with a second car. If more people want in, say so in the chat and we will plan around it.',
    driving: 'Most of these drives are 8 to 10 hours, so we swap drivers at every gas stop, about every 2 hours.',
    ratingNote: 'Scores are 1 to 5, mostly from OnTheSnow numbers. Terrain: vertical and acres. Variety: runs and parks within about 20 minutes. Snow and lifts: natural snowfall, fast lifts, skier reviews. Beginner: share of easy runs. Overall is the average of the four, rounded to the nearest half point.',
    ratingLabels: { terrain: 'Terrain', variety: 'Variety', quality: 'Snow and lifts', beginner: 'Beginner friendly' },
    ratingShort: { terrain: 'Terrain', variety: 'Variety', quality: 'Snow', beginner: 'Beginner' },
    estimateNote: 'Rough per person: the cheapest stay listed here that fits the group plus about 12% tax on the stay, gas, lift and ski rental at student or youth rates, and about $25 a day for food. Boards cost more to rent at some hills, and ticket tax isn\'t included. Snowshoe\'s youth rate is ages 22 and under; add about $10 a day if you\'re older.',
    colorado: 'Colorado adds flights and a rental car on top of bigger lift prices, so it stays a someday trip.',
    next: [
      'Vote in the group chat on where to go',
      'One person books the place, and everyone Venmos them their share the same day',
      'Read the stay\'s cancellation policy before booking. If someone drops out after the free-cancellation date, they still owe their share',
      'Buy lift tickets online ahead where you can. Several of these resorts charge less in advance',
    ],
    pack: [
      'Waterproof ski pants and jacket. Jeans get soaked',
      'Waterproof gloves, plus a spare pair',
      'Goggles. Sunglasses only work on sunny days',
      'Base layers (not cotton), a fleece and wool socks',
      'A helmet, or rent one (Winterplace charges $10; Timberline includes one)',
      'Sunscreen and lip balm',
      'Groceries for breakfasts and dinners, since most of these stays have a full kitchen',
      'Chains or snow socks for the sedan if we pick a stay that says AWD',
    ],
    fine: [
      'Prices checked Dec 11 and they move. Airbnb totals include fees, not tax.',
      'Photos from Flickr and Wikimedia Commons, credited on each one.',
    ],
    ageRule: 'Checked Dec 11: none of these listings posts a minimum age in its house rules, except the Slopeside chalet (under 25, message the host first) and three where whoever books must be 21 or older: the Seven Devils arcade chalet, the Beech Mountain fireplace condo and the Steps 2 Slope condo. Hosts can still say no, so mention we are college students when we book.',
  };
})();
