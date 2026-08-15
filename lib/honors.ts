import honorsData from "../data/honors.json";

export type HonorPerson = {
  title?: string;
  winner?: string;
  image?: string;
  role?: string;
  name?: string;
  className?: string;
  rollNumber?: string;
};
export type CaptainRole = { id: string; title: string; name: string; image: string };
export type HouseLeadership = { id: string; name: string; captain: { name: string; image: string }; viceCaptain: { name: string; image: string } };
export type HonorsData = {
  highestHonor: HonorPerson;
  qualifyingHonors: HonorPerson[];
  bestHouse: HonorPerson;
  captainRoles: CaptainRole[];
  houses: HouseLeadership[];
};

export function getHonors(): HonorsData {
  return honorsData as HonorsData;
}
