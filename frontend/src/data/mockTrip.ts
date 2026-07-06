import type { TripView } from '../types/trip';

/**
 * The Sicily demo dataset, ported 1:1 from the mockup's data.js.
 * Used as the offline/demo data source while the backend HTTP layer
 * (src/interface/http) is still unimplemented — see services/tripsService.ts.
 */
export const MOCK_TRIP: TripView = {
  trip: {
    id: 'demo-sicily',
    origin: 'London',
    originCode: 'LON',
    dest: 'Sicily, Italy',
    start: 'Sep 14',
    end: 'Sep 21',
    year: 2026,
    nights: 7,
    travelers: 2,
    budget: 2400,
    currency: '$',
    style: ['Food & wine', 'Coast & swims', 'History'],
    pace: 'Balanced',
  },

  budget: {
    total: 2400,
    spent: 2188,
    lines: [
      { key: 'Flights', value: 412, color: 'var(--sea-500)', icon: 'plane' },
      { key: 'Stays', value: 868, color: 'var(--terra-500)', icon: 'bed' },
      { key: 'Food', value: 430, color: 'var(--gold-500)', icon: 'utensils' },
      { key: 'Transport', value: 268, color: 'var(--olive-500)', icon: 'bus' },
      { key: 'Experiences', value: 210, color: 'var(--sea-700)', icon: 'ticket' },
    ],
  },

  flights: [
    {
      id: 'f1', airline: 'Ryanair', code: 'FR', tag: 'Best value', tagClass: 'tag-terra',
      from: 'LON STN', to: 'PMO', fromTime: '07:25', toTime: '11:30',
      stops: 0, stopLabel: 'Direct', dur: '3h 05m', price: 103, perPerson: true,
      bag: 'Cabin bag incl. · checked +$28', note: 'Lands Palermo · best for a west-coast start',
      legs: ['London Stansted → Palermo'],
    },
    {
      id: 'f2', airline: 'easyJet', code: 'U2', tag: 'Cheapest', tagClass: 'tag-gold',
      from: 'LON LGW', to: 'CTA', fromTime: '06:10', toTime: '10:35',
      stops: 0, stopLabel: 'Direct', dur: '3h 25m', price: 89, perPerson: true,
      bag: 'Cabin bag only', note: 'Lands Catania · closer to Etna & the east',
      legs: ['London Gatwick → Catania'],
    },
    {
      id: 'f3', airline: 'ITA Airways', code: 'AZ', tag: 'Flexible', tagClass: 'tag-sea',
      from: 'LON LHR', to: 'CTA', fromTime: '09:40', toTime: '15:55',
      stops: 1, stopLabel: '1 stop · Rome', dur: '6h 15m', price: 174, perPerson: true,
      bag: '23kg checked incl.', note: 'Free changes · via Rome Fiumicino',
      legs: ['London Heathrow → Rome', 'Rome → Catania'],
    },
  ],

  stays: [
    {
      id: 's1', city: 'Palermo', area: 'Kalsa / old town', nights: 2,
      name: 'Palazzo Ai Cipressi', type: 'Boutique B&B', rating: 9.1, reviews: 612,
      perNight: 96, tag: 'Walk to markets', tagClass: 'tag-terra', photo: 'terra',
      perks: ['Rooftop breakfast', 'Free cancellation', 'AC'],
    },
    {
      id: 's2', city: 'Taormina', area: 'Centro, near Corso Umberto', nights: 2,
      name: 'Casa Turchino', type: 'Sea-view apartment', rating: 9.4, reviews: 388,
      perNight: 142, tag: 'Etna views', tagClass: 'tag-olive', photo: 'olive',
      perks: ['Terrace', 'Kitchenette', '10 min to cable car'],
    },
    {
      id: 's3', city: 'Ortigia (Syracuse)', area: 'On the island, by the duomo', nights: 3,
      name: 'Maredolce Ortigia', type: 'Design guesthouse', rating: 9.2, reviews: 504,
      perNight: 118, tag: 'Steps from the sea', tagClass: 'tag-sea', photo: 'sea',
      perks: ['Sea swims at dawn', 'Bikes included', 'Breakfast'],
    },
  ],

  itinerary: [
    {
      day: 1, date: 'Sun · Sep 14', city: 'Palermo', base: 'Palazzo Ai Cipressi',
      photo: 'terra', caption: 'palermo · ballarò market',
      summary: "Land, drop bags, dive straight into Palermo's street-food markets.",
      spend: 64,
      items: [
        { time: '11:30', icon: 'plane', title: 'Land at Palermo (PMO)', note: 'Prestia e Comandè bus to centre · €6.30 · 50 min', cost: 7, tag: 'Arrival', tagClass: 'tag-sand' },
        { time: '14:00', icon: 'utensils', title: 'Street food at Ballarò market', note: 'Pane ca\' meusa, panelle, arancine · cash helps', cost: 18, tag: 'Food', tagClass: 'tag-gold' },
        { time: '16:30', icon: 'landmark', title: 'Cattedrale + Quattro Canti stroll', note: 'Free to wander · rooftop ticket €7', cost: 7, tag: 'History', tagClass: 'tag-sea' },
        { time: '20:30', icon: 'wine', title: 'Dinner in the Kalsa', note: 'Pasta con le sarde · book Trattoria Ai Vecchietti', cost: 32, tag: 'Food', tagClass: 'tag-gold' },
      ],
    },
    {
      day: 2, date: 'Mon · Sep 15', city: 'Cefalù day trip', base: 'Palazzo Ai Cipressi',
      photo: 'sea', caption: 'cefalù · beach & cathedral',
      summary: 'Regional train up the coast to Cefalù for a beach + Norman cathedral combo.',
      spend: 41,
      items: [
        { time: '08:50', icon: 'train', title: 'Train Palermo → Cefalù', note: 'Trenitalia regionale · 46 min · €6.30', cost: 7, tag: 'Transit', tagClass: 'tag-olive' },
        { time: '10:00', icon: 'landmark', title: 'Cefalù Cathedral + La Rocca viewpoint', note: 'La Rocca climb €5 · go before the heat', cost: 5, tag: 'History', tagClass: 'tag-sea' },
        { time: '13:00', icon: 'umbrella', title: 'Swim at Lungomare beach', note: 'Free public stretch east of old town', cost: 0, tag: 'Coast', tagClass: 'tag-terra' },
        { time: '19:30', icon: 'train', title: 'Back to Palermo for dinner', note: "Last easy train 20:48 · don't miss it", cost: 7, tag: 'Transit', tagClass: 'tag-olive' },
      ],
    },
    {
      day: 3, date: 'Tue · Sep 16', city: 'Palermo → Taormina', base: 'Casa Turchino',
      photo: 'olive', caption: 'taormina · greek theatre',
      summary: 'Cross the island east. Settle into Taormina with an Etna-view sunset.',
      spend: 58,
      items: [
        { time: '09:15', icon: 'train', title: 'Train Palermo → Taormina-Giardini', note: 'Coastal line · 4h 40m · €23 · scenic', cost: 23, tag: 'Transit', tagClass: 'tag-olive' },
        { time: '14:30', icon: 'bus', title: 'Interbus shuttle up to Taormina', note: 'Station is downhill · bus €1.90 · 15 min', cost: 2, tag: 'Transit', tagClass: 'tag-olive' },
        { time: '16:00', icon: 'landmark', title: 'Teatro Antico di Taormina', note: 'Greek theatre with Etna backdrop · €14', cost: 14, tag: 'History', tagClass: 'tag-sea' },
        { time: '19:30', icon: 'wine', title: 'Aperitivo on Corso Umberto', note: 'Granita + Etna rosato at golden hour', cost: 16, tag: 'Food', tagClass: 'tag-gold' },
      ],
    },
    {
      day: 4, date: 'Wed · Sep 17', city: 'Mount Etna', base: 'Casa Turchino',
      photo: 'olive', caption: 'etna · lava fields',
      summary: "The big one — up Europe's most active volcano, craters and black sand.",
      spend: 92,
      items: [
        { time: '08:00', icon: 'car', title: 'Pickup for Etna craters tour', note: '4x4 + guide to 2900m · book ahead €68', cost: 68, tag: 'Experience', tagClass: 'tag-terra' },
        { time: '12:30', icon: 'mountain', title: 'Walk the Silvestri craters', note: 'Free area at 1900m if you go solo', cost: 0, tag: 'Trail', tagClass: 'tag-olive' },
        { time: '15:00', icon: 'wine', title: 'Etna winery lunch', note: 'Nerello Mascalese tasting on the slopes', cost: 24, tag: 'Food', tagClass: 'tag-gold' },
      ],
    },
    {
      day: 5, date: 'Thu · Sep 18', city: 'Taormina → Ortigia', base: 'Maredolce Ortigia',
      photo: 'sea', caption: 'ortigia · duomo square',
      summary: "Drop south to Syracuse. Sunset wander through Ortigia's baroque lanes.",
      spend: 47,
      items: [
        { time: '10:20', icon: 'train', title: 'Train to Siracusa', note: 'Regional · 1h 50m · €9.60', cost: 10, tag: 'Transit', tagClass: 'tag-olive' },
        { time: '13:00', icon: 'utensils', title: 'Lunch at Ortigia market', note: 'Caseificio Borderi panini — worth the queue', cost: 14, tag: 'Food', tagClass: 'tag-gold' },
        { time: '18:30', icon: 'landmark', title: 'Piazza Duomo at golden hour', note: 'Free · best light on the baroque facade', cost: 0, tag: 'History', tagClass: 'tag-sea' },
        { time: '20:30', icon: 'umbrella', title: 'Evening swim off the rocks', note: 'Forte Vigliena ladders into clear water', cost: 0, tag: 'Coast', tagClass: 'tag-terra' },
      ],
    },
    {
      day: 6, date: 'Fri · Sep 19', city: 'Noto + Vendicari', base: 'Maredolce Ortigia',
      photo: 'gold', caption: 'noto · baroque corso',
      summary: 'Baroque Noto in the morning, wild Vendicari beaches in the afternoon.',
      spend: 53,
      items: [
        { time: '09:30', icon: 'bus', title: 'Bus to Noto', note: 'AST line · 55 min · €3.80 each way', cost: 4, tag: 'Transit', tagClass: 'tag-olive' },
        { time: '10:30', icon: 'landmark', title: 'Corso Vittorio Emanuele + cathedral', note: 'UNESCO baroque · climb San Carlo tower €4', cost: 4, tag: 'History', tagClass: 'tag-sea' },
        { time: '14:00', icon: 'umbrella', title: 'Vendicari nature reserve beaches', note: 'Calamosche cove · 20 min walk in · €4', cost: 4, tag: 'Coast', tagClass: 'tag-terra' },
      ],
    },
    {
      day: 7, date: 'Sat · Sep 20', city: 'Ortigia slow day', base: 'Maredolce Ortigia',
      photo: 'sea', caption: 'ortigia · morning swim',
      summary: 'No transfers. Markets, a boat to the sea caves, last Sicilian dinner.',
      spend: 71,
      items: [
        { time: '10:00', icon: 'ship', title: 'Sea-cave boat tour', note: 'Small group around Ortigia · €25', cost: 25, tag: 'Experience', tagClass: 'tag-terra' },
        { time: '13:30', icon: 'utensils', title: 'Long lunch · pasta alla Norma', note: "The island's signature aubergine pasta", cost: 22, tag: 'Food', tagClass: 'tag-gold' },
        { time: '20:00', icon: 'wine', title: 'Farewell dinner · Sicilian tasting', note: 'Book Moon · waterfront sunset table', cost: 24, tag: 'Food', tagClass: 'tag-gold' },
      ],
    },
  ],

  routes: {
    primary: {
      from: 'Catania Airport (CTA)', to: 'Taormina', dist: '52 km',
      best: { dur: '1h 25m', price: '€8.30', label: 'Cheapest' },
      options: [
        {
          id: 'r1', label: 'Bus (recommended)', badge: 'Cheapest', badgeClass: 'tag-terra',
          total: '1h 25m', price: '€8.30', co2: '1.2 kg CO₂',
          segments: [
            { mode: 'walk', line: 'Walk', from: 'Terminal Arrivals', to: 'Bus bay 4', dur: '4 min', detail: 'Exit right past the taxi rank' },
            { mode: 'bus', line: 'Etna Trasporti', from: 'Catania Airport', to: 'Taormina town', dur: '1h 15m', detail: 'Direct coach · runs ~9×/day · buy onboard or app' },
            { mode: 'walk', line: 'Walk', from: 'Taormina bus terminal', to: 'Corso Umberto', dur: '6 min', detail: 'Uphill — or local minibus €1.90' },
          ],
        },
        {
          id: 'r2', label: 'Train + shuttle', badge: 'Scenic', badgeClass: 'tag-sea',
          total: '1h 50m', price: '€5.60', co2: '0.9 kg CO₂',
          segments: [
            { mode: 'bus', line: 'Alibus', from: 'Airport', to: 'Catania Centrale', dur: '20 min', detail: 'Airport shuttle · €4 · every 25 min' },
            { mode: 'train', line: 'Trenitalia regionale', from: 'Catania C.le', to: 'Taormina-Giardini', dur: '50 min', detail: 'Coastal line · €5.60 · sit on the left' },
            { mode: 'bus', line: 'Interbus', from: 'Giardini station', to: 'Taormina centre', dur: '15 min', detail: 'Shuttle up the hill · €1.90' },
          ],
        },
        {
          id: 'r3', label: 'Taxi / transfer', badge: 'Fastest', badgeClass: 'tag-gold',
          total: '50 min', price: '€75', co2: '8.4 kg CO₂',
          segments: [
            { mode: 'car', line: 'Private transfer', from: 'Catania Airport', to: 'Your hotel door', dur: '50 min', detail: 'Fixed price · pre-book via app, splits well for 2' },
          ],
        },
      ],
    },
    tricky: {
      from: 'Taormina', to: 'Mount Etna craters (Rifugio Sapienza)', dist: '65 km',
      why: 'Public transport here is thin and seasonal — most planners just say "no routes found." Medola stitches the real local options together.',
      options: [
        {
          id: 't1', label: 'The hack locals use', badge: 'Medola pick', badgeClass: 'tag-terra',
          total: '2h 10m', price: '€13.40', co2: '2.1 kg CO₂',
          segments: [
            { mode: 'train', line: 'Regionale', from: 'Taormina-Giardini', to: 'Catania Centrale', dur: '50 min', detail: '€5.60 · hourly' },
            { mode: 'bus', line: 'AST Etna bus', from: 'Catania (Via Caronda)', to: 'Rifugio Sapienza', dur: '2h', detail: "ONE departure daily · 08:15 · back at 16:30. Miss it and you're stuck — book a shared 4x4 instead." },
          ],
        },
        {
          id: 't2', label: 'Shared 4x4 from Taormina', badge: 'Easiest', badgeClass: 'tag-sea',
          total: '1h 30m', price: '€55', co2: '5.0 kg CO₂',
          segments: [
            { mode: 'car', line: 'Etna Experience pickup', from: 'Taormina hotels', to: 'Etna craters 1900m', dur: '1h 30m', detail: 'Door pickup · book in-app the night before' },
          ],
        },
      ],
    },
  },

  apps: [
    {
      cat: 'Mobility & transit', icon: 'bus', tone: 'olive',
      blurb: 'What actually works on the ground in Sicily.',
      items: [
        { name: 'Moovit', note: 'Most reliable for Palermo & Catania city buses — Google Maps misses live times here.', best: 'Cities', star: true },
        { name: 'Trenitalia', note: 'Buy regional train tickets; remember to validate or use the digital ticket.', best: 'Trains' },
        { name: 'AST / Interbus', note: "Intercity coaches the big apps don't index. Screenshot timetables — rural lines run 1–2×/day.", best: 'Rural', star: true },
        { name: 'FREE NOW', note: 'Licensed taxis in Catania & Palermo. No Uber on the island.', best: 'Taxis' },
      ],
    },
    {
      cat: 'Food & delivery', icon: 'utensils', tone: 'gold',
      blurb: 'Eat like you live there.',
      items: [
        { name: 'Glovo', note: 'The delivery app with real coverage in Sicilian towns — groceries & pharmacy too.', best: 'Delivery', star: true },
        { name: 'TheFork', note: 'Book trattorie that fill up; sometimes 20–30% off early sittings.', best: 'Booking' },
        { name: 'Too Good To Go', note: 'Cheap surplus cannoli & bakery boxes near closing time.', best: 'Cheap eats' },
      ],
    },
    {
      cat: 'Trails & outdoors', icon: 'mountain', tone: 'terra',
      blurb: 'For Etna, the Nebrodi and coastal paths.',
      items: [
        { name: 'Komoot', note: 'Best offline trail maps for Etna & the Zingaro coast reserve.', best: 'Hiking', star: true },
        { name: 'AllTrails', note: 'Reviews + recent conditions for the Silvestri craters loop.', best: 'Reviews' },
        { name: 'Windy', note: 'Etna summit access closes on wind/ash — check before you commit.', best: 'Weather' },
      ],
    },
    {
      cat: 'Essentials', icon: 'ticket', tone: 'sea',
      blurb: 'The boring-but-vital ones.',
      items: [
        { name: 'Revolut', note: 'Skip dynamic-currency fees; pay in euros everywhere.', best: 'Money' },
        { name: 'Google Translate', note: 'Download Italian offline — menus & rural signage.', best: 'Language' },
        { name: 'WhatsApp', note: 'How B&Bs, drivers & tour guides actually reach you here.', best: 'Contact' },
      ],
    },
  ],

  warnings: [],
};
