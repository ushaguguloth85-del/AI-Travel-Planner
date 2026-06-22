const generateTripPlan = async (
  destination,
  days,
  budget,
  interests
) => {
  return `
Day 1:
- Visit famous attractions in ${destination}
- Try local food

Day 2:
- Explore culture and museums
- Shopping and nightlife

Budget:
Flights: $400
Accommodation: $300
Food: $150
Activities: $100

Hotels:
- Hotel Sakura
- Grand Palace Hotel
- Budget Inn
`;
};

module.exports = {
  generateTripPlan,
};