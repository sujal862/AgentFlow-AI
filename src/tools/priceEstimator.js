const generatePriceEstimate = (item, quantity) => {
  // example logic for pricing of items
  const basePricePerUnit = {
    cement: 10,
    steel: 50,
    bricks: 0.5,
  };

  const itemKey = item.toLowerCase();
  let price = basePricePerUnit[itemKey] || 15; // default 15
  let total = price * quantity;

  return {
    item: item,
    quantity: quantity,
    unit_price: price,
    total_cost_estimate: total,
    currency: "USD",
  };
};

// tool definition for OpenAI function calling
const priceEstimatorToolDef = {
  type: "function",
  function: {
    name: "generatePriceEstimate",
    description: "Estimates the price for a user's business order query, specifically when they ask for pricing or cost estimates.",
    parameters: {
      type: "object",
      properties: {
        item: {
          type: "string",
          description: "The name of the item or material being purchased, e.g., 'cement', 'steel'",
        },
        quantity: {
          type: "number",
          description: "The quantity of the item requested",
        },
      },
      required: ["item", "quantity"],
    },
  },
};

module.exports = { generatePriceEstimate, priceEstimatorToolDef };
