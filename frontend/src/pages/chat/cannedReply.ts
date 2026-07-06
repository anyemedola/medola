export function cannedReply(t: string): string {
  const s = t.toLowerCase();
  if (s.includes('cheap') || s.includes('budget'))
    return "Done — I swapped the Catania flight for the $89 easyJet fare, moved one Taormina night to a guesthouse, and leaned the food plan toward markets. New total: $1,994 for two. Want me to apply it?";
  if (s.includes('coast') || s.includes('beach') || s.includes('swim'))
    return "Love it. I added a Vendicari beach afternoon and a sea-cave boat in Ortigia, and kept Cefalù's free public stretch. That's four swim stops now without touching the budget.";
  if (s.includes('drive') || s.includes('car') || s.includes("don't drive"))
    return 'No problem — Sicily by train and bus is very doable. I\'ve already routed every transfer on public transport, including the once-a-day Etna bus. I\'ll flag the spots where a shared 4x4 beats waiting.';
  if (s.includes('hik') || s.includes('trail') || s.includes('walk'))
    return "Added a half-day on Etna's Silvestri craters and saved the Zingaro coastal trail as an option. I'll put Komoot's offline map for both in your local-apps list.";
  return "Got it — I've folded that into the plan. You'll see it reflected in the itinerary and the running budget. Anything else before I build it out?";
}
