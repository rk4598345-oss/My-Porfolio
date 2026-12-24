export const categories = ["Advertising", "AI Stories", "Cartoons", "Facts & Info", "History"] as const;

export type Project = {
  id: string;
  title: string;
  category: (typeof categories)[number];
  portrait: boolean;
};

// IDs point to public Drive files. Each project has a matching local poster.
export const projects: Project[] = [
  { id: "1lJ18oFgXR-nl6I0C9UUF0hUEK80AmGFH", title: "Fox Stories · Part 3", category: categories[3], portrait: true },
  { id: "1zkjHtcytS14kQA_AEb8LejOAOBoO_dSh", title: "Chhath", category: categories[1], portrait: false },
  { id: "17gmtthfXJbdnyfTPx54wN4B1oh6vuSkH", title: "Navratri Special", category: categories[0], portrait: true },
  { id: "1-a11FUVGUsoybZ0XBt8rW3XePYW1ZukG", title: "Captain Claire", category: categories[1], portrait: false },
  { id: "191Cp63fNQ_c3mTm69FTztN1m22eD-FK5", title: "Fox Stories · Part 2", category: categories[3], portrait: true },
  { id: "1qq_lHf7xtskKh3Y7Cd0D9UPWMIOXC1aL", title: "Aandhi Mai Ke Intzar", category: categories[1], portrait: false },
  { id: "1IWyI0TUtSI3Syd5MACXXCi2mJhff5aXW", title: "Bikharam Chandmal", category: categories[0], portrait: true },
  { id: "1KJNPdxRSb6-DbyQ0L9i9AM9-229ASCtq", title: "The Honest Eggplant", category: categories[2], portrait: false },
  { id: "1nawYRZwet7KUP4BDuljQIki45aDg4FSH", title: "The God of Music", category: categories[4], portrait: true },
  { id: "1p35EXTnAtuF2-SBvP5_knvO65TN1OHbq", title: "Fox Stories · Part 7", category: categories[3], portrait: true },
  { id: "1lpDEWg1yJJntT26Ye_lIhF1swD4IlsuJ", title: "Bikharam Chandmal · Bhujiya", category: categories[0], portrait: false },
  { id: "1ebUOECW3clHZf9I6kC_svnhGbuMfM1uB", title: "The Invention of the Train", category: categories[4], portrait: true },
  { id: "1JDmAggieHyNHZeyKiy3bCm63Je0EOPig", title: "Fox Stories · Part 1", category: categories[3], portrait: true },
  { id: "1gxZq4aNRFtWvvTONn5JK5iGWxXOmEben", title: "IPS Ration", category: categories[1], portrait: false },
  { id: "1OCsez8oapGbw77QGrEtyXZTcbppyoaKP", title: "IPS Mattar", category: categories[2], portrait: false },
  { id: "1OrkSfsq1LJDaotduKljee5Mxk1oXTsIT", title: "Bikharam Chandmal · Cookies", category: categories[0], portrait: true },
  { id: "1NPkQcJd0hdvw8blPMiPExG97_zs4WELp", title: "The Queen of Belgium", category: categories[4], portrait: true },
  { id: "1JGhEffMjcjXiF4XFdJTCxbSW7jgl3KcQ", title: "Fox Stories · Part 4", category: categories[3], portrait: true },
  { id: "1v_GRPFR3XSp1caQj-We3ZDj5pZiGfkeg", title: "Chhath Special", category: categories[0], portrait: false },
  { id: "1E6tMDZ30Y0MNzPM0j25sdgCj3aWhtqFG", title: "Chhathi Maiya II", category: categories[1], portrait: false },
  { id: "1F3YSs4xrjpgeYSB-8gfM1wty97QEw5hw", title: "Fox Stories · Part 5", category: categories[3], portrait: true },
  { id: "1MWkTHrSR2tIv2pDz3UzvMIyl-M8R7uFD", title: "Chhath Special II", category: categories[0], portrait: true },
  { id: "1J8F_o3Yq83kvmCymfEVYxHLiz_U0vxtZ", title: "A Glimpse of History", category: categories[4], portrait: true },
  { id: "1YWlKI7LxHzUKV_z8B6vSg6BRcWZuoG_3", title: "Fox Stories · Part 6", category: categories[3], portrait: true },
  { id: "1jfYm0tovn0zNY_wvnLUUSiftCW58OO-C", title: "Diwali Special", category: categories[0], portrait: false },
  { id: "17Pp74J6F4Y6B0Hw7q7oYMDVZGbF8Xzzy", title: "India’s Top 5 Commandos", category: categories[4], portrait: true },
  { id: "1Q8QOTs9AejQt27N1bcQiG4iiLd-dHZsf", title: "The Story of Pink Salt", category: categories[4], portrait: true },
  { id: "1RJV61k7-z2jLFnG7zbHO352F-iQBY57Q", title: "The Invention of L’Écran Magique", category: categories[4], portrait: true },
  { id: "17cFFwelZ8C46d36I0hrvbmREEn9q3NaG", title: "10 Things Once Illegal", category: categories[4], portrait: true },
  { id: "1cS3Xm1qA4qEqoDHXZzlS2j1zYyZiCDZD", title: "Dubai’s Top 8 Dealers", category: categories[4], portrait: true },
  { id: "11q8M93rqll_1v_7phi3DjNRrmox6bFek", title: "Cartoon Clip 1", category: categories[2], portrait: true },
  { id: "1Pu3m7Ix_BNfhY9xwCXQrCTezqBZ6LzoD", title: "Cartoon Clip 2", category: categories[2], portrait: true },
  { id: "1SltrZy1dHFTxb0k9dz8fCB-0HWFivYa1", title: "Cartoon Clip 3", category: categories[2], portrait: true },
  { id: "1Y6Ig__Q52Db6CGi2ffSOIHgj-Mivd9Jz", title: "Cartoon Clip 4", category: categories[2], portrait: true },
  { id: "1PS9fRvhGXREuq6-q8uHlNOvlNh77GDYa", title: "Cartoon Clip 5", category: categories[2], portrait: true },
  { id: "1oSdZ8dY7f4LwWYvLeJB8IfxsxqKWzXcR", title: "Cartoon Clip 6", category: categories[2], portrait: true },
  { id: "12D2VQv1tkBlluHl8uUxZU3yjUJQbPdaL", title: "Cartoon Clip 7", category: categories[2], portrait: true },
  { id: "1Q59YOu_8G1ynukmvTlrJTZlBh_8XFn_C", title: "Cartoon Clip 8", category: categories[2], portrait: true },
  { id: "1uousmBn_YuqqkzvVjUApEWSbvKUpFVdg", title: "Cartoon Clip 9", category: categories[2], portrait: true },
  { id: "1_KsXVLCdmGG2shUtKdCzAsDPsknyP8dG", title: "Cartoon Clip 10", category: categories[2], portrait: true },
  { id: "1UZLqs5TTN7-8_8Rbxei064_UOurajn-K", title: "Cartoon Clip 11", category: categories[2], portrait: true },
  { id: "1biHaqHCHAH4hTlv7wC04KxsEllOFKd8C", title: "Cartoon Clip 12", category: categories[2], portrait: true },
];

export const featured = [projects[0], projects[2], projects[3], projects[4], projects[5], projects[13], projects[1]];
