export interface Trip {
  name: string;
  code: string;
  length: string;
  start: string;
  resort: string;
  perPerson: string;
  image: string;
  description: string;
}

export const trips: Trip[] = [
  {
    "name": "Gale Reef",
    "code": "GR001",
    "length": "3 nights / 4 days",
    "start": "2027-02-15",
    "resort": "Gale Reef Resort",
    "perPerson": "$799",
    "image": "reef1.jpg",
    "description": "Gale Reef: Sed et augue lorem. In sit amet placerat arcu. Mauris volutpat ipsum ac justo mollis vel vestibulum orci gravida."
  },
  {
    "name": "Dawson's Reef",
    "code": "DR001",
    "length": "4 nights / 5 days",
    "start": "2027-03-10",
    "resort": "Dawson's Reef Resort",
    "perPerson": "$999",
    "image": "reef2.jpg",
    "description": "Dawson's Reef: Integer magna leo, posuere et dignissim vitae, porttitor at odio. Pellentesque a metus nec magna placerat volutpat."
  },
  {
    "name": "Claire's Reef",
    "code": "CR001",
    "length": "5 nights / 6 days",
    "start": "2027-04-20",
    "resort": "Claire's Reef Resort",
    "perPerson": "$1199",
    "image": "reef3.jpg",
    "description": "Claire's Reef: Donec sed felis risus. Nulla facilisi. Donec a orci tellus, et auctor odio."
  }
];