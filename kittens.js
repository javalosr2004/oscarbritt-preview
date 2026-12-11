/*
  Kittens for sale. This is the only file to edit when kittens change.

  To add one: put its photos in img/kittens/<slug>/ as 01.jpg, 02.jpg, ...
  A video sits beside a photo with the same number (02.mp4 + 02.jpg); the
  photo is its poster. Then copy an entry below and change it.
  Reserved: set status to "reserved". Sold: delete the entry.
  Dates are year-month-day. Optional fields: eyes, mom, dad, about.
*/
const KITTENS = [
  {
    slug: "dominic",
    name: "Dominic",
    sex: "boy",
    price: 3500,
    status: "available",
    born: "2026-10-29",
    color: "Black silver chinchilla",
    eyes: "Green",
    mom: "Phoebe",
    dad: "Amiral",
    ready: "Around New Year",
    about: "A chubby white bear. Confident and playful. Short coat.",
    comesWith: [
      "Potty trained",
      "Vaccinated for his age, dewormed and flea treated",
      "Eating canned and dry food",
      "Neutered and microchipped",
      "TICA breeder slip for registration",
      "Health warranty",
      "1 month of free health insurance (once activated)"
    ],
    media: [
      { src: "01.jpg", alt: "Dominic sitting in the wicker chair, wearing a mint ribbon" },
      { src: "02.mp4", alt: "Video of Dominic in the wicker chair" },
      { src: "03.mp4", alt: "Video of Dominic nuzzling a hand" },
      { src: "04.jpg", alt: "Dominic sitting in the corner of the wicker chair, looking at the camera" },
      { src: "05.jpg", alt: "Dominic facing the camera, his round white face and dark eyes" },
      { src: "06.jpg", alt: "Dominic sitting with his tail curled around him" },
      { src: "07.jpg", alt: "Dominic tilting his head" },
      { src: "08.jpg", alt: "Dominic sitting with his paws together" },
      { src: "09.jpg", alt: "Dominic looking up, the mint ribbon around his neck" },
      { src: "10.jpg", alt: "Dominic seen from the side, showing his thick coat" },
      { src: "11.jpg", alt: "Dominic sitting up straight, looking at the camera" },
      { src: "12.jpg", alt: "Dominic sitting in the wicker chair with his head tilted" }
    ]
  },
  {
    slug: "daniel",
    name: "Daniel",
    sex: "boy",
    price: 3000,
    status: "available",
    born: "2026-10-29",
    color: "Black silver chinchilla",
    eyes: "Green",
    mom: "Phoebe",
    dad: "Amiral",
    ready: "Around New Year 2027",
    about: "Young, but his playful personality already shows.",
    comesWith: [
      "Potty trained",
      "Vaccinated for his age, dewormed and flea treated",
      "Eating canned and dry food",
      "Neutered and microchipped",
      "TICA breeder slip for registration",
      "Health warranty",
      "1 month of free health insurance (once activated)"
    ],
    media: [
      { src: "01.jpg", alt: "Daniel standing in the wicker chair with his tail up, wearing a blue ribbon" },
      { src: "02.mp4", alt: "Video of Daniel playing with a yellow toy" },
      { src: "03.jpg", alt: "Daniel walking towards the camera" },
      { src: "04.jpg", alt: "Daniel with his tail up, looking at the camera" },
      { src: "05.jpg", alt: "Daniel sitting in the middle of the wicker chair" }
    ]
  },
  {
    slug: "orange",
    name: "Orange",
    sex: "girl",
    price: 3000,
    status: "available",
    born: "2026-10-04",
    color: "Black golden chinchilla",
    ready: "Around New Year",
    comesWith: [
      "Vaccinated for her age",
      "Spayed",
      "TICA registered"
    ],
    media: [
      { src: "01.jpg", alt: "Orange, a golden kitten with a red collar, standing up on her hind legs" },
      { src: "02.jpg", alt: "Orange sitting on a rug, wearing a red collar with a bell" }
    ]
  },
  {
    slug: "felix",
    name: "Felix",
    sex: "boy",
    price: 1000,
    status: "available",
    born: "2023-05-05",
    color: "Black golden chinchilla",
    ready: "Around New Year",
    comesWith: [
      "Vaccinated",
      "Neutered",
      "TICA registration"
    ],
    media: [
      { src: "01.jpg", alt: "Felix, an adult golden British Shorthair, sitting on a red patterned rug" },
      { src: "02.jpg", alt: "Felix standing on his hind legs, reaching up to play" },
      { src: "03.jpg", alt: "Felix sitting with one paw raised" },
      { src: "04.jpg", alt: "Felix lying on the carpet" },
      { src: "05.jpg", alt: "Felix walking towards the camera" },
      { src: "06.jpg", alt: "Felix sitting on the carpet" },
      { src: "07.jpg", alt: "Felix playing with a feather toy in a living room" }
    ]
  }
];
