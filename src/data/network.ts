// ✏️  The "Key collaboration networks" map at the bottom of the Our team page.
//
// To hide the map from the live site, change `published` to false. It then only
// shows in the local preview (npm run dev).
//
//   To add someone   put their name in the `people` list of their institution.
//                    The number on the map updates by itself.
//   To add a group   without naming anyone, use `group` instead of `people`
//                    (see Oxford). It counts as one.
//   To add a place   copy a whole { name: ... } block. For `lat` and `lon`,
//                    right-click the spot in Google Maps (it gives lat first).
//                    `label` is where the name sits: left, right or bottom.
//   Overseas places  the main map is Australia and New Zealand. Anywhere else
//                    needs `inset`: the centre of its own small map. `zoom`
//                    below 1 fits a bigger country in. Keep the name short.
export const network: Network = {
  published: true,
  heading: "Key collaboration networks",
  intro: "We work with research teams across Australia and overseas on inherited retinal disease and ocular genomics.",
  places: [
    {
      name: "Melbourne",
      lat: -37.8,
      lon: 144.96,
      label: "left",
      home: true, // where our team is: lines run from here
      institutions: [
        {
          name: "Centre for Eye Research Australia",
          people: ["Heather Mack", "Doron Hickey", "Robyn Guymer", "Rosie Dawkins", "Carla Abbott", "Jonathan Ruddle"],
        },
        { name: "The University of Melbourne", people: ["Joshua Schultz", "Mike Clark"] },
        { name: "The Royal Melbourne Hospital", people: ["Mark Cleghorn"] },
        { name: "Olivia Newton-John Cancer Research Institute", people: ["Quentin Gouil"] },
      ],
    },
    {
      name: "Sydney",
      lat: -33.8,
      lon: 151.0,
      label: "right",
      institutions: [
        { name: "Children's Medical Research Institute", people: ["Anai Gonzalez Cordero", "Eden Robertson"] },
        { name: "Save Sight Institute, The University of Sydney", people: ["John Grigg", "Robyn Jamieson"] },
      ],
    },
    {
      name: "Perth",
      lat: -31.95,
      lon: 115.86,
      label: "right",
      institutions: [
        { name: "Lions Eye Institute", people: ["Fred Chen"] },
        {
          name: "Australian Inherited Retinal Disease Registry and DNA Bank, Sir Charles Gairdner Hospital",
          people: ["John De Roach", "Tina Lamey", "Terri McLaren", "Jennifer Thompson"],
        },
      ],
    },
    {
      name: "Auckland",
      lat: -36.85,
      lon: 174.77,
      label: "bottom",
      institutions: [{ name: "The University of Auckland", people: ["Andrea Vincent"] }],
    },
    {
      name: "UK",
      lat: 52.1,
      lon: -0.7,
      label: "bottom",
      inset: { lat: 54.4, lon: -3.2, zoom: 1 },
      institutions: [
        { name: "UCL Institute of Ophthalmology, London", people: ["Nikolas Pontikos"] },
        { name: "University of Oxford", group: "Clinical Ophthalmology Research Group" },
        { name: "Jolly Vision Science, Cambridge", people: ["Jasleen Jolly"] },
      ],
    },
    {
      name: "USA",
      lat: 34.2,
      lon: -82.16,
      label: "bottom",
      inset: { lat: 39, lon: -96, zoom: 0.21 },
      institutions: [{ name: "Greenwood Genetic Center, South Carolina", people: ["Gavin Arno"] }],
    },
  ],
};

export interface Network {
  published: boolean;
  heading: string;
  intro: string;
  places: {
    name: string;
    lat: number;
    lon: number;
    label: "left" | "right" | "bottom";
    home?: boolean;
    inset?: { lat: number; lon: number; zoom: number };
    institutions: { name: string; people?: string[]; group?: string }[];
  }[];
}
