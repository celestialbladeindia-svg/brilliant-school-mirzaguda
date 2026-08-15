import honorsData from "../data/honors.json";

export type HonorPerson = { title?: string; winner?: string; image?: string; role?: string; name?: string };
export type HonorsData = {
  highestHonor: HonorPerson;
  qualifyingHonors: HonorPerson[];
  bestHouse: HonorPerson;
  captains: HonorPerson[];
};

export function getHonors(): HonorsData {
  return honorsData as HonorsData;
}
