// Ціни магазину. p — ціна, o — стара (закреслена) ціна, необов'язково.
// puffs — кількість тяг (одноразки), ml — об'єм, nic — міцність (рідини).
window.PRICES = {
  // Одноразки
  "elf-bar-2000":          { p: 12, o: 14, puffs: 2000 },
  "hqd-5000":              { p: 12, o: 13, puffs: 5000 },
  "hqd-7000":              { p: 13, o: 14, puffs: 7000 },
  "elf-bar-bc10000-touch": { p: 25, o: 30, puffs: 10000 },
  "poco-bl10000":          { p: 20,        puffs: 10000 },
  "snoopy-smoke-15000":    { p: 17, o: 18, puffs: 15000 },
  "elf-bar-fs18000":       { p: 33, o: 35, puffs: 18000 },
  "elf-bar-gh23000":       { p: 25,        puffs: 23000 },
  "rifbar-turbo-x-25000":  { p: 30, o: 35, puffs: 25000 },
  "waka-36k-ice-blast":    { p: 33, o: 38, puffs: 36000 },
  "elf-bar-trio-40k":      { p: 35, o: 40, puffs: 40000 },
  "elf-bar-moonnight-40k": { p: 35, o: 40, puffs: 40000 },

  // Рідини
  "elfliq-30-ml":              { p: 10, o: 15, ml: 30 },
  "puffy-30-ml":               { p: 10, o: 15, ml: 30 },
  "puffy-strong-7-30-ml":      { p: 12, o: 18, ml: 30, nic: "7%" },
  "vozol-prime-30-ml":         { p: 10, o: 15, ml: 30 },
  "hqd-30-ml":                 { p: 12, o: 16, ml: 30, nic: "5%" },
  "hqd-limited-30-ml-6-5":     { p: 12, o: 16, ml: 30, nic: "6,5%" },
  "chaser-lux-30-ml-6-5":      { p: 14, o: 18, ml: 30, nic: "6,5%" },
  "chaser-30-ml-5":            { p: 12, o: 18, ml: 30, nic: "5%" },
  "chaser-lux-30-ml-5":        { p: 12, o: 18, ml: 30, nic: "5%" },
  "chaser-black-30-ml-5":      { p: 12, o: 18, ml: 30, nic: "5%" },
  "chaser-squid-game-30-ml-5": { p: 12, o: 18, ml: 30, nic: "5%" },
  "chaser-you-me-30-ml-5":     { p: 12, o: 18, ml: 30, nic: "5%" }
};

// Доставка, €
window.SHOP_FEES = { delivery: 4.99 };
