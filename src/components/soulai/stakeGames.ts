import originalsSlotsPoster from "@/assets/originals-slots-poster.jpg";

export type StakeGameMedia = {
  id: string;
  name: string;
  provider: string;
  image: string;
  route?: "/mines" | "/crash" | "/blackjack" | "/moles" | "/stake-tools";
};

export const STAKE_ORIGINALS_MEDIA = {
  originalsAndSlots: originalsSlotsPoster,
  mines: "https://mediumrare.imgix.net/6440a832f5795b07874503b3c7f0722ba418ea8d2674bdb8e78b21be2e302db8?w=480&auto=format,compress",
  crash: "https://mediumrare.imgix.net/7dadf538f1982318c3baef1a1a9ea81a958fad3e3c4dd33959149ef9f21ee01c?w=480&auto=format,compress",
  blackjack: "https://mediumrare.imgix.net/04fffcba3ef6171c901573655c9335f222e6a194d95931bd267f72b7e7eaf241?w=480&auto=format,compress",
  moles: "https://mediumrare.imgix.net/b4397f1f1f9b8725df826e342694c8b71cf1acea0dffa0b54237a520edfe4030?w=480&auto=format,compress",
  plinko: "https://mediumrare.imgix.net/f8697c2d487acc156067df460d868c2281f01c3b7b881305439e85258075834b?w=480&auto=format,compress",
  dice: "https://mediumrare.imgix.net/03c15d2136d52690216929ca706d45cf12cfe376220b162f1959e7d0582a2aa3?w=480&auto=format,compress",
  limbo: "https://mediumrare.imgix.net/944149bf263667936bf21c58ef1b72ff51e27a8b9f1f06771a70d2fc447f20b8?w=480&auto=format,compress",
  keno: "https://mediumrare.imgix.net/da929613def8a8f909df1564dc44fed2d43b21b853e02452da9c4f7ecb03ee2f?w=480&auto=format,compress",
  pump: "https://mediumrare.imgix.net/1d388a4ef59f4702cbf81c76c74acbd0bc8678f45197f2d167b3a92c45515e79?w=480&auto=format,compress",
  dragonTower: "https://mediumrare.imgix.net/19429418ba279a1a205d53160da33205fb233c0cfbfd811d1614da9becd32a42?w=480&auto=format,compress",
  olympus1000: "https://mediumrare.imgix.net/fdf333e96a5e21555bbb4e9e04a3ee4e1986c9cca9aa75141597041cc8334d23?w=480&auto=format,compress",
  sweetBonanza: "https://mediumrare.imgix.net/f95b3adf9d28d57496dd8da909c0cb97515104194924c5abb4cc9ad792f35dfe?w=480&auto=format,compress",
  sugarRush1000: "https://mediumrare.imgix.net/14d5410c6cf4c303d291262a10e949dc14b0ac2eca2a7a730b0401919c01358e?w=480&auto=format,compress",
  wantedDeadOrAWild: "https://mediumrare.imgix.net/9ff267150fab30e5f0cff7f09456fa2e5e966015c7fe65969104f4c4c442a746?w=480&auto=format,compress",
  starlight1000: "https://mediumrare.imgix.net/9b33e65dac8fca557649b0e87eb60754a62cc9ba40abd415b68ddfde4d799997?w=480&auto=format,compress",
  bigBassBonanza: "https://mediumrare.imgix.net/713054d6e4d7a33d599e02ca3a53ff486c018b07def931e61b6b06fe94183d0f?w=480&auto=format,compress",
} as const;

export const STAKE_SHOWCASE_GAMES: StakeGameMedia[] = [
  {
    id: "mines",
    name: "Mines",
    provider: "Stake Originals",
    image: STAKE_ORIGINALS_MEDIA.mines,
    route: "/mines",
  },
  {
    id: "crash",
    name: "Crash",
    provider: "Stake Originals",
    image: STAKE_ORIGINALS_MEDIA.crash,
    route: "/crash",
  },
  {
    id: "blackjack",
    name: "Blackjack",
    provider: "Stake Originals",
    image: STAKE_ORIGINALS_MEDIA.blackjack,
    route: "/blackjack",
  },
  {
    id: "moles",
    name: "Moles",
    provider: "Stake Originals",
    image: STAKE_ORIGINALS_MEDIA.moles,
    route: "/moles",
  },
  {
    id: "plinko",
    name: "Plinko",
    provider: "Stake Originals",
    image: STAKE_ORIGINALS_MEDIA.plinko,
    route: "/stake-tools",
  },
  {
    id: "dice",
    name: "Dice",
    provider: "Stake Originals",
    image: STAKE_ORIGINALS_MEDIA.dice,
    route: "/stake-tools",
  },
  {
    id: "limbo",
    name: "Limbo",
    provider: "Stake Originals",
    image: STAKE_ORIGINALS_MEDIA.limbo,
    route: "/stake-tools",
  },
  {
    id: "keno",
    name: "Keno",
    provider: "Stake Originals",
    image: STAKE_ORIGINALS_MEDIA.keno,
    route: "/stake-tools",
  },
  {
    id: "olympus-1000",
    name: "Gates of Olympus 1000",
    provider: "Pragmatic Play",
    image: STAKE_ORIGINALS_MEDIA.olympus1000,
    route: "/stake-tools",
  },
  {
    id: "sugar-rush-1000",
    name: "Sugar Rush 1000",
    provider: "Pragmatic Play",
    image: STAKE_ORIGINALS_MEDIA.sugarRush1000,
    route: "/stake-tools",
  },
  {
    id: "wanted-dead",
    name: "Wanted Dead or a Wild",
    provider: "Hacksaw Gaming",
    image: STAKE_ORIGINALS_MEDIA.wantedDeadOrAWild,
    route: "/stake-tools",
  },
  {
    id: "sweet-bonanza",
    name: "Sweet Bonanza",
    provider: "Pragmatic Play",
    image: STAKE_ORIGINALS_MEDIA.sweetBonanza,
    route: "/stake-tools",
  },
  {
    id: "starlight-1000",
    name: "Starlight Princess 1000",
    provider: "Pragmatic Play",
    image: STAKE_ORIGINALS_MEDIA.starlight1000,
    route: "/stake-tools",
  },
  {
    id: "big-bass-bonanza",
    name: "Big Bass Bonanza",
    provider: "Pragmatic Play",
    image: STAKE_ORIGINALS_MEDIA.bigBassBonanza,
    route: "/stake-tools",
  },
];
