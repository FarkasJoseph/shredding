// Content for the chairlift page. Checked Dec 11, 2026 (Airbnb totals include Airbnb fees, not tax).
// Order is by drive time from Atlanta, closest first.
window.TRIP = (() => {
  const plans = {
    sun: { label: 'Leave Sunday', short: 'Sun', dates: 'Jan 3 to 7', nights: 4, skiDays: 3, food: 5, checkIn: '2027-01-03' },
    mon: { label: 'Leave Monday', short: 'Mon', dates: 'Jan 4 to 7', nights: 3, skiDays: 2, food: 4, checkIn: '2027-01-04' },
  };
  const C = (author, license, page) => ({ author, license, page });
  const resorts = [
    {
      id: 'highcountry', name: 'NC High Country', place: 'Boone and Banner Elk, NC', drive: '5h 15m', rt: 540,
      rating: { overall: 3.5, terrain: 3.0, variety: 4.5, quality: 3.0, beginner: 3.0, why: { terrain: "Sugar: 1,200 ft, 125 acres", variety: "46 runs over 3 hills, 5 parks", quality: "3 fast lifts at Sugar, mixed reviews", beginner: "35% easy runs" } },
      line: 'Three hills 20 minutes apart. Shortest drive by far.',
      stats: { vertical: '1,200 ft', trails: '20 at Sugar', lifts: '7 at Sugar', night: 'Yes, all three hills' , snowmaking: '100% at all 3 hills', snowfall: 'About 50 in at Sugar' },
      highlights: [
        'Sugar has 1,200 ft of vertical, Beech tops out at 5,506 ft',
        'App Ski Mountain lights every slope and runs 4 terrain parks',
        'Boone is a college town, so there is stuff to do at night',
      ],
      deal: 'App Ski Mountain student rate: $46 lift + $32 rental with a student ID and class schedule, bought online',
      ski: { sun: 234, mon: 156 },
      photos: [
        { f: "highcountry-1.webp", cap: "Sugar Mountain from a drone", author: "malkoff", license: "CC BY-NC-SA 2.0", page: "https://www.flickr.com/photos/malkoff/50777414996" },
        { f: "highcountry-2.webp", cap: "Sugar on a bluebird day", author: "hdescopeland", license: "CC BY-NC 2.0", page: "https://www.flickr.com/photos/hdescopeland/4297356728" },
      ],
      gear: { shop: "On-mountain shops at each hill. App needs an online reservation; Sugar is walk-up only", quality: "Sugar reviews mention slow lines and tired gear", tip: "Pick up the night before, or rent from Ski Country Sports near Sugar" },
      trailMaps: [{ hill: "Sugar", url: "https://skisugar.com/trailmap/" }, { hill: "Beech", url: "https://www.beechmountainresort.com/mountain/winter-trail-map/" }, { hill: "App", url: "https://appskimtn.com/trail-map" }],
      stays: [
        { id: '1688634709721172759', name: 'Mill Ridge cabin', area: 'Between Boone and Banner Elk', sleeps: 8, beds: '3 bedrooms, 3 baths', price: { mon: 595, sun: 792 }, note: 'Central to all three hills', rating: 5.0, reviews: 19, badge: "Guest favorite", rooms: "Queen, queen, single + bunk + futon. 3 baths", amenities: ["Fire pit and deck with heaters", "Full kitchen, washer and dryer", "Electric fireplace, Apple TV"], headsUp: "New listing, but every review is 5 stars" },
        { id: '45275040', name: 'SugarTop condo', area: 'On top of Sugar Mountain', sleeps: 6, beds: '2 bedrooms + sofa bed', price: { mon: 515, sun: null }, note: 'Ski from the building. Monday start only. Host suggests 4WD or chains', rating: 4.89, reviews: 175, badge: "Guest favorite", rooms: "King, queen, sofa bed. 2 baths", amenities: ["Indoor pool, hot tub and sauna in the building", "Balcony with Blue Ridge views", "Full kitchen, washer, elevator"], headsUp: "Bring chains or AWD. One review called it musty" },
        { id: '1781166843051375000', name: 'Beech Mountain house', area: '8 min to Beech', sleeps: 13, beds: '5 bedrooms, hot tub, game room', price: { mon: 1357, sun: 1682 }, note: 'The splurge', rating: 5.0, reviews: 8, badge: "Guest favorite", rooms: "3 kings, queen, 2 bunks, sofa bed. 4 baths", amenities: ["Private hot tub with views", "Game room with pool table", "Fire pit, grill, washer and dryer"], headsUp: "Only 8 reviews. AWD strongly recommended" },
      ],
    },
    {
      id: 'winterplace', name: 'Winterplace', place: 'Ghent, WV', drive: '6h 55m', rt: 900,
      rating: { overall: 2.0, terrain: 1.5, variety: 2.0, quality: 2.0, beginner: 3.5, why: { terrain: "603 ft, 90 acres", variety: "28 runs, 2 parks", quality: "No fast lifts, average reviews", beginner: "40% easy runs" } },
      line: 'Small and easygoing, right off I-77.',
      stats: { vertical: '603 ft', trails: '28', lifts: '9', night: 'Yes, but not Tue or Wed' , snowmaking: '100%', snowfall: 'About 38 in' },
      highlights: [
        'Easiest terrain of the bunch, good if anyone is new',
        'Biggest snow tubing park in West Virginia',
        'Lift tickets are $60 on Tuesday and Wednesday',
      ],
      deal: 'No student deal. Tue and Wed tickets $60, Mon and Thu $89, rental $42 a day',
      ski: { sun: 314, mon: 195 },
      photos: [
        { f: "winterplace-1.webp", cap: "Winterplace from above", author: "Skiwinterplace", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Winterplace_Ski_Resort_from_above.jpg" },
        { f: "winterplace-2.webp", cap: "Tubing runs lit up at night", author: "HalfGig", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Winterplace_snow_tubing_runs.jpg" },
      ],
      gear: { shop: "On-mountain shop, opens at 8am. Helmet $10 extra", quality: "Few reviews of the gear itself", tip: "Fill out the waiver online first to skip part of the line" },
      trailMaps: [{ hill: "Winterplace", url: "https://winterplace.com/mountain/trail-map" }],
      stays: [
        { id: '1803756222154895581', name: 'The Ghent Getaway', area: '5 min to the lifts', sleeps: 4, beds: '2 bedrooms, 1 bath', price: { mon: 460, sun: 580 }, note: 'Closest, fits 4', rating: null, reviews: 1, badge: "New listing", rooms: "King, double. 1 bath", amenities: ["Full kitchen, washer and dryer", "Covered porch with grill", "Free parking"], headsUp: "Too new to judge. Smoking allowed" },
        { id: '1247799598993121547', name: 'Mellow Yellow', area: 'Beckley, about 20 min', sleeps: 8, beds: '3 bedrooms, 2 baths', price: { mon: 606, sun: 808 }, note: '70s themed, guest favorite', rating: 5.0, reviews: 285, badge: "Guest favorite", rooms: "2 queens, 2 sets of bunks. 2 baths", amenities: ["Enclosed porch with board games and a piano", "Full kitchen, washer and dryer", "65-inch TV, fenced yard"], headsUp: "In Beckley, about 20 min from the slopes" },
        { id: '1761655671295700988', name: 'The Basecamp', area: 'About 7 min to the lifts', sleeps: 12, beds: '5 bedrooms', price: { mon: 1043, sun: 1359 }, note: 'Farmhouse on 4 acres', rating: null, reviews: 2, badge: "Superhost", rooms: "King, 4 queens, couch. 2 baths", amenities: ["Farmhouse on 4 acres with views", "Sunroom and 75-inch TV", "Washer, dryer, big backyard"], headsUp: "Only 2 reviews. 2 baths for 12" },
      ],
    },
    {
      id: 'wintergreen', name: 'Wintergreen', place: 'Blue Ridge, VA', drive: '8h 10m', rt: 980,
      rating: { overall: 2.0, terrain: 3.0, variety: 2.0, quality: 2.5, beginner: 1.5, why: { terrain: "1,003 ft, 129 acres", variety: "27 runs, 1 park", quality: "2 fast six-packs, little natural snow", beginner: "Only 23% easy, 42% advanced" } },
      line: 'Steep, fast lifts, and the best student deal we found.',
      stats: { vertical: '1,003 ft', trails: '27', lifts: '5', night: 'Yes, from 4pm' , snowmaking: '100%', snowfall: 'About 20 in' },
      highlights: [
        'Student Daze: lift and rental for $59 a day with any student ID',
        'Two high-speed six-person chairs, the only ones around',
        '42% of the trails are advanced',
      ],
      deal: 'Student Daze: $59 a day for lift + rental, Mon to Thu. Join the free e-Club a day ahead and buy at the window',
      ski: { sun: 177, mon: 118 },
      photos: [
        { f: "wintergreen-1.webp", cap: "Carving toward the Blue Ridge Express", author: "Kyle T.", license: "CC BY 2.0", page: "https://www.flickr.com/photos/wackyland/383039520/" },
        { f: "wintergreen-2.webp", cap: "Riding the quad", author: "Jason Coleman", license: "CC BY-NC-SA 2.0", page: "https://www.flickr.com/photos/jason_coleman/118304127/" },
      ],
      gear: { shop: "Resort shop in the Skyline Pavilion. Rossignol skis, new HEAD boots", quality: "Few reviews, but the boots were just replaced", tip: "Student Daze is window-only, so get there when it opens" },
      trailMaps: [{ hill: "Wintergreen", url: "https://www.wintergreenresort.com/wp-content/uploads/2023/07/wintergreen-trail-map.pdf" }],
      stays: [
        { id: '839413183299289038', name: 'Slopeside chalet', area: '2 min to the lifts', sleeps: 8, beds: '3 bedrooms, wood stove, fire pit', price: { mon: 516, sun: 607 }, note: 'Under 25? Message the host before booking', rating: 4.94, reviews: 66, badge: "Superhost", rooms: "Queen, 2 singles, double, sofa bed. 3 baths", amenities: ["Wood-burning fireplace and fire pit", "Full kitchen, washer and dryer", "Parking for 4 cars"], headsUp: "Lots of stairs. Jacuzzi jets are broken" },
        { id: '24848670', name: 'GreenHouseNelson', area: 'Nellysford, about 20 min', sleeps: 6, beds: '3 bedrooms, 1.5 baths', price: { mon: 507, sun: 638 }, note: '541 reviews, near breweries', rating: 4.88, reviews: 541, badge: "Guest favorite", rooms: "3 queens, sofa bed. 1.5 baths", amenities: ["Big mountain views, porch, fire pit", "Full kitchen, washer and dryer", "Single level, near breweries on Route 151"], headsUp: "Only 1.5 baths. Maps sends you to the wrong entrance" },
      ],
    },
    {
      id: 'massanutten', name: 'Massanutten', place: 'Shenandoah Valley, VA', drive: '8h 45m', rt: 1072,
      rating: { overall: 2.0, terrain: 2.5, variety: 1.5, quality: 2.5, beginner: 2.0, why: { terrain: "1,175 ft but only 82 acres", variety: "23 runs, 2 parks", quality: "Best reviews of the group, little natural snow", beginner: "27% easy, learning center at the base" } },
      line: 'A full resort with big rental houses inside the gates.',
      stats: { vertical: '1,175 ft', trails: '23', lifts: '7', night: 'Yes, check which nights' , snowmaking: '100%', snowfall: 'About 15 in' },
      highlights: [
        'Rental homes with hot tubs and saunas a few minutes from the lifts',
        'Indoor waterpark and night tubing if anyone wants a day off',
        'Mostly intermediate runs, all with snowmaking',
      ],
      deal: 'No student deal right now. About $67 a day Tue to Thu, $112 on Mon Jan 4, rental $57',
      ski: { sun: 417, mon: 248 },
      photos: [
        { f: "massanutten-1.webp", cap: "Snow guns going over the slopes", author: "Courtlyn McHale", license: "CC BY-NC-SA 2.0", page: "https://www.flickr.com/photos/72139243@N00/6844664993" },
        { f: "massanutten-2.webp", cap: "The resort from the peak, in summer", author: "P199", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Massanutten_resort.JPG" },
      ],
      gear: { shop: "Big resort shop, about 1,800 ski sets. Powder Shack nearby is an off-mountain option", quality: "No recent reviews of the gear", tip: "Reserve rentals with your lift ticket so they do not sell out" },
      trailMaps: [{ hill: "Massanutten", url: "https://massresort.com/play/beginners-snow-sports-guide/trail-map" }],
      stays: [
        { id: '1345250408770634049', name: 'Hot tub, sauna and theater house', area: '4 min to the lifts', sleeps: 14, beds: '5 bedrooms, 4 baths', price: { mon: 960, sun: 1293 }, note: 'Game room and arcade. Steep driveway', rating: 4.96, reviews: 89, badge: "Superhost", rooms: "2 kings, 2 queens, bunks, full. 4 baths", amenities: ["Hot tub and infrared sauna", "Home theater and game room with arcade", "Fireplace and fire table"], headsUp: "Steep driveway, AWD in snow" },
        { id: '1696167780741857249', name: 'TheScribe&TheSeason', area: 'McGaheysville', sleeps: 9, beds: '3 bedrooms, sauna, cold plunge', price: { mon: 1006, sun: null }, note: 'Guest favorite. Monday start only', rating: 5.0, reviews: 40, badge: "Guest favorite", rooms: "King, queen + single, full + 2 singles. 2.5 baths", amenities: ["Private hot tub and sauna", "Fire pit, mini golf, board games", "Full kitchen, washer and dryer"], headsUp: "Nothing notable in reviews" },
      ],
    },
    {
      id: 'snowshoe', name: 'Snowshoe', place: 'Pocahontas County, WV', drive: '9h 25m', rt: 1150,
      rating: { overall: 4.5, terrain: 5, variety: 5, quality: 4.5, beginner: 3.5, why: { terrain: "1,500 ft, 257 acres", variety: "61 runs, 4 parks", quality: "About 111 in of snow a year, 3 fast lifts", beginner: "40% easy runs" } },
      line: 'The big one. A village on top and 1,500 ft of skiing below it.',
      stats: { vertical: '1,500 ft', trails: '61', lifts: '14', night: 'At Silver Creek, till 9pm' , snowmaking: 'Full coverage', snowfall: 'About 111 in' },
      highlights: [
        'Most vertical in the Southeast and Mid-Atlantic',
        'Upside down: you start at the village up top and ski down',
        'Ages 13 to 22 get 3 of 4 days for $195',
      ],
      deal: 'Ages 13 to 22: $195 for any 3 of 4 days from Jan 4. Rental $55 a day',
      ski: { sun: 360, mon: 243 },
      photos: [
        { f: 'snowshoe-1.webp', cap: 'Top of the Western Territory', author: 'VermontPowderKing', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Top_of_Snowshoe_Western_Territory.jpg' },
        { f: 'snowshoe-2.webp', cap: 'The village at dusk', author: 'Marvin Kuo', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:The_Village_at_Snowshoe.jpg' },
      ],
      trailMaps: [{ hill: "Snowshoe", url: "https://www.snowshoemtn.com/mountain-info/maps" }],
      gear: { shop: "Four resort shops, pick up at the one nearest your run", quality: "No independent reviews of the gear found", tip: "Reserve online; Ski Barn in Slatyfork is an off-mountain option" },
      stays: [
        { id: '22343574', name: 'Overlook Village townhouse', area: '10 to 15 min to the top', sleeps: 6, beds: '3 bedrooms, shared hot tub', price: { mon: 1005, sun: 1305 }, note: 'Superhost, usually booked', rating: 4.82, reviews: 224, badge: "Guest favorite", rooms: "Queen, double, loft with queen + sofa bed. 1 bath", amenities: ["Shared outdoor hot tub", "Full kitchen, 2 TVs", "Parking at the door, plowed daily"], headsUp: "One bath for 6. A bit dated" },
        { id: '761532420069122585', name: 'Peaceful Mountain Cabin', area: 'About 8 miles out', sleeps: 8, beds: '3 bedrooms, fire pit, creek', price: { mon: 1216, sun: 1675 }, note: '5.0 from 73 reviews. No cell service', rating: 5.0, reviews: 73, badge: "Guest favorite", rooms: "3 queens, sofa bed. 1 bath", amenities: ["Gas fireplace, deck, fire pit", "Full kitchen, washer and dryer", "Quiet and private, fast wifi"], headsUp: "No cell service. One bath" },
      ],
    },
    {
      id: 'canaan', name: 'Canaan Valley', place: 'Davis, WV', drive: '10h 10m', rt: 1170,
      rating: { overall: 3.5, terrain: 2.5, variety: 4.5, quality: 3.5, beginner: 3.5, why: { terrain: "Timberline next door has 1,000 ft", variety: "46 runs across the two hills", quality: "About 80 in of snow a year, good reviews", beginner: "37% easy, beginner area at the base" } },
      line: 'Two small hills side by side in a high mountain valley.',
      stats: { vertical: '850 ft', trails: '26 + 20 at Timberline', lifts: '3 chairs', night: 'Fri and Sat, worth checking' , snowmaking: '79% (Timberline 100%)', snowfall: 'About 80 in' },
      highlights: [
        'Timberline is next door, with 1,000 ft and a 2-mile run',
        'College Days: lift and rental for $70 a day',
        'Davis and Thomas are tiny, cute mountain towns',
      ],
      deal: 'College Days: $70 a day for lift + rental, midweek, not on holidays. Call 304-866-4123 to check Jan 4 to 6',
      ski: { sun: 210, mon: 140 },
      photos: [
        { f: "canaan-1.webp", cap: "Riding the chair at Timberline", author: "Daimon Eklund", license: "CC BY-NC 2.0", page: "https://www.flickr.com/photos/slack13/2342230386/" },
        { f: "canaan-2.webp", cap: "Timberline as a front rolls in", author: "Daimon Eklund", license: "CC BY-NC 2.0", page: "https://www.flickr.com/photos/slack13/2341398253/" },
      ],
      gear: { shop: "Canaan and Timberline each have a shop. Timberline includes a helmet", quality: "Thin reviews: one said Timberline gear looked new", tip: "Timberline lets you pick up the evening before" },
      trailMaps: [{ hill: "Canaan", url: "https://www.canaanresort.com/ski-winter-activities/skiing-snowboarding/mountain-map-rules-stats" }, { hill: "Timberline", url: "https://timberlinemountain.com/trail-map" }],
      stays: [
        { id: '1756206831244485496', name: 'Wild Mountain Chalet', area: 'Thomas, walk to town', sleeps: 8, beds: '3 bedrooms, 3.5 baths', price: { mon: 637, sun: 816 }, note: 'Gas fireplace, jetted tub', rating: 5.0, reviews: 5, badge: "Guest favorite", rooms: "2 kings, double + bunk. 3.5 baths", amenities: ["Fireplace and jetted tub", "Full kitchen, washer, garage parking", "Walk to downtown Thomas"], headsUp: "New, only 5 reviews" },
        { id: '1289465068308278594', name: 'Blackwater Basecamp', area: 'Davis', sleeps: 12, beds: '5 bedrooms', price: { mon: 683, sun: 854 }, note: 'Fits a big group, 87 reviews', rating: 4.89, reviews: 87, badge: "Guest favorite", rooms: "King, queen, 2 doubles, 2 bunks. 2 baths", amenities: ["Huge kitchen with double oven", "Fenced yard with fire pit and grill", "Walk to Davis and Blackwater Falls"], headsUp: "Steep stairs. 2 baths for 12" },
        { id: '1763907210673309104', name: 'Stag & Stone', area: 'Davis', sleeps: 8, beds: '3 bedrooms', price: { mon: 705, sun: 994 }, note: 'Top guest favorite', rating: 5.0, reviews: 13, badge: "Guest favorite", rooms: "King, 2 singles, double + 2 singles. 2 baths", amenities: ["Brand new, full kitchen", "Fenced yard, fire pit, porches", "Walk to downtown Davis"], headsUp: "Icy stairs after snow" },
      ],
    },
  ];
  const link = (stay, plan, n) => `https://www.airbnb.com/rooms/${stay.id}?check_in=${plans[plan].checkIn}&check_out=2027-01-07&adults=${n}`;
  // Rough per-person total: cheapest listed stay that fits the group, 12% tax, gas (Forester 26 mpg, plus a 32 mpg sedan for 6), lift + rental, $25/day food.
  const estimate = (r, plan, n) => {
    const fits = r.stays.filter(s => s.sleeps >= n && s.price[plan]).sort((a, b) => a.price[plan] - b.price[plan]);
    if (!fits.length) return null;
    const gas = (r.rt / 26) * 3 + (n === 6 ? (r.rt / 32) * 3 : 0);
    return Math.round((fits[0].price[plan] * 1.12 + gas) / n + r.ski[plan] + 25 * plans[plan].food);
  };
  return {
    plans, resorts, link, estimate, sizes: [3, 4, 5, 6], checked: 'Dec 11, 2026',
    cars: n => (n <= 5 ? 'Forester' : 'Forester + sedan'),
    ratingNote: 'Scores are 1 to 5, built from OnTheSnow numbers. Terrain: vertical and acres. Variety: runs and parks within about 20 minutes. Snow and lifts: natural snowfall, fast lifts, skier reviews. Beginner: share of easy runs.',
    ratingLabels: { terrain: 'Terrain', variety: 'Variety', quality: 'Snow and lifts', beginner: 'Beginner friendly' },
    estimateNote: 'Rough per person: cheapest stay listed here that fits the group, gas, lift + rental, and about $25 a day for food.',
    colorado: 'Colorado runs about $1,200 to $1,400 each with flights, so it stays a someday trip.',
    fine: [
      'Prices checked Dec 11 and they move. Airbnb totals include fees, not tax.',
      'Lots of Airbnbs have 21+ or 25+ rules. Read the house rules before booking.',
      'Photos from Wikimedia Commons, credited on each one.',
    ],
  };
})();
