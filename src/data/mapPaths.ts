/**
 * Geographically calibrated SVG path data and centers for all 28 Indian States and 8 Union Territories.
 * ViewBox: 0 0 800 920
 */

export interface MapRegionPath {
  id: string; // matches StateData.id
  name: string;
  d: string;
  center: [number, number]; // [x, y] for label/marker
  defaultColor?: string;
}

export const INDIA_MAP_VIEWBOX = "0 0 800 920";

export const INDIA_MAP_PATHS: MapRegionPath[] = [
  // 1. JAMMU & KASHMIR
  {
    id: "JK",
    name: "Jammu and Kashmir",
    d: "M 200,90 L 235,95 L 260,110 L 265,145 L 230,170 L 195,175 L 180,145 L 175,115 Z",
    center: [215, 130],
    defaultColor: "#38bdf8"
  },
  // 2. LADAKH
  {
    id: "LA",
    name: "Ladakh",
    d: "M 235,95 L 305,65 L 350,90 L 370,140 L 320,165 L 265,145 L 260,110 Z",
    center: [305, 115],
    defaultColor: "#0284c7"
  },
  // 3. HIMACHAL PRADESH
  {
    id: "HP",
    name: "Himachal Pradesh",
    d: "M 230,170 L 265,145 L 320,165 L 300,210 L 265,225 L 240,205 L 230,175 Z",
    center: [270, 185],
    defaultColor: "#0d9488"
  },
  // 4. PUNJAB
  {
    id: "PB",
    name: "Punjab",
    d: "M 180,175 L 230,170 L 240,205 L 225,245 L 175,230 L 170,195 Z",
    center: [205, 210],
    defaultColor: "#f59e0b"
  },
  // 5. CHANDIGARH (UT)
  {
    id: "CH",
    name: "Chandigarh",
    d: "M 233,205 L 241,205 L 241,213 L 233,213 Z",
    center: [237, 209],
    defaultColor: "#dc2626"
  },
  // 6. UTTARAKHAND
  {
    id: "UK",
    name: "Uttarakhand",
    d: "M 265,225 L 300,210 L 345,230 L 335,275 L 295,270 L 280,240 Z",
    center: [305, 245],
    defaultColor: "#10b981"
  },
  // 7. HARYANA
  {
    id: "HR",
    name: "Haryana",
    d: "M 225,245 L 240,205 L 265,225 L 280,240 L 275,295 L 240,300 L 220,280 Z",
    center: [248, 265],
    defaultColor: "#fbbf24"
  },
  // 8. DELHI (UT)
  {
    id: "DL",
    name: "Delhi",
    d: "M 264,268 L 274,268 L 275,278 L 265,278 Z",
    center: [270, 273],
    defaultColor: "#ef4444"
  },
  // 9. RAJASTHAN
  {
    id: "RJ",
    name: "Rajasthan",
    d: "M 130,250 L 225,245 L 240,300 L 255,345 L 240,400 L 195,430 L 140,410 L 110,340 L 115,285 Z",
    center: [180, 330],
    defaultColor: "#ea580c"
  },
  // 10. UTTAR PRADESH
  {
    id: "UP",
    name: "Uttar Pradesh",
    d: "M 280,240 L 295,270 L 335,275 L 420,300 L 440,345 L 390,395 L 320,390 L 275,370 L 255,345 L 275,295 Z",
    center: [350, 330],
    defaultColor: "#d97706"
  },
  // 11. BIHAR
  {
    id: "BR",
    name: "Bihar",
    d: "M 420,300 L 495,305 L 515,355 L 465,380 L 440,345 Z",
    center: [465, 335],
    defaultColor: "#b45309"
  },
  // 12. SIKKIM
  {
    id: "SK",
    name: "Sikkim",
    d: "M 525,275 L 545,270 L 550,295 L 530,300 Z",
    center: [537, 285],
    defaultColor: "#059669"
  },
  // 13. WEST BENGAL
  {
    id: "WB",
    name: "West Bengal",
    d: "M 520,305 L 540,305 L 530,360 L 545,435 L 520,490 L 485,465 L 485,410 L 515,355 Z",
    center: [515, 410],
    defaultColor: "#16a34a"
  },
  // 14. JHARKHAND
  {
    id: "JH",
    name: "Jharkhand",
    d: "M 440,345 L 465,380 L 485,410 L 480,455 L 430,450 L 415,400 Z",
    center: [450, 415],
    defaultColor: "#84cc16"
  },
  // 15. ODISHA
  {
    id: "OD",
    name: "Odisha",
    d: "M 430,450 L 480,455 L 520,490 L 480,560 L 430,570 L 400,520 L 415,470 Z",
    center: [460, 510],
    defaultColor: "#0891b2"
  },
  // 16. CHHATTISGARH
  {
    id: "CG",
    name: "Chhattisgarh",
    d: "M 370,410 L 415,400 L 430,450 L 415,470 L 400,520 L 390,600 L 350,580 L 350,490 L 370,450 Z",
    center: [385, 495],
    defaultColor: "#65a30d"
  },
  // 17. MADHYA PRADESH
  {
    id: "MP",
    name: "Madhya Pradesh",
    d: "M 240,400 L 255,345 L 275,370 L 320,390 L 390,395 L 415,400 L 370,410 L 370,450 L 350,490 L 285,490 L 235,460 Z",
    center: [310, 435],
    defaultColor: "#f97316"
  },
  // 18. GUJARAT
  {
    id: "GJ",
    name: "Gujarat",
    d: "M 90,390 L 140,410 L 195,430 L 235,460 L 205,520 L 175,510 L 160,470 L 115,475 L 85,440 Z",
    center: [150, 455],
    defaultColor: "#eab308"
  },
  // 19. MAHARASHTRA
  {
    id: "MH",
    name: "Maharashtra",
    d: "M 175,510 L 205,520 L 285,490 L 350,490 L 370,550 L 330,620 L 250,640 L 200,620 L 170,565 Z",
    center: [265, 560],
    defaultColor: "#f59e0b"
  },
  // 20. GOA
  {
    id: "GA",
    name: "Goa",
    d: "M 195,655 L 210,650 L 208,675 L 193,670 Z",
    center: [202, 663],
    defaultColor: "#14b8a6"
  },
  // 21. KARNATAKA
  {
    id: "KA",
    name: "Karnataka",
    d: "M 200,620 L 250,640 L 270,630 L 290,690 L 285,760 L 235,765 L 210,720 L 195,655 Z",
    center: [245, 700],
    defaultColor: "#ca8a04"
  },
  // 22. TELANGANA
  {
    id: "TG",
    name: "Telangana",
    d: "M 270,630 L 330,620 L 370,550 L 350,580 L 360,650 L 305,675 Z",
    center: [320, 625],
    defaultColor: "#c2410c"
  },
  // 23. ANDHRA PRADESH
  {
    id: "AP",
    name: "Andhra Pradesh",
    d: "M 360,650 L 400,520 L 430,570 L 390,680 L 330,760 L 285,760 L 290,690 L 305,675 Z",
    center: [350, 705],
    defaultColor: "#0284c7"
  },
  // 24. TAMIL NADU
  {
    id: "TN",
    name: "Tamil Nadu",
    d: "M 235,765 L 285,760 L 330,760 L 305,830 L 270,890 L 245,860 L 240,800 Z",
    center: [280, 815],
    defaultColor: "#b91c1c"
  },
  // 25. KERALA
  {
    id: "KL",
    name: "Kerala",
    d: "M 210,720 L 235,765 L 240,800 L 245,860 L 230,850 L 215,790 Z",
    center: [228, 790],
    defaultColor: "#15803d"
  },
  // 26. ASSAM
  {
    id: "AS",
    name: "Assam",
    d: "M 570,310 L 640,300 L 685,320 L 670,350 L 620,345 L 590,360 L 560,340 Z",
    center: [620, 330],
    defaultColor: "#15803d"
  },
  // 27. ARUNACHAL PRADESH
  {
    id: "AR",
    name: "Arunachal Pradesh",
    d: "M 620,250 L 700,240 L 745,290 L 685,320 L 640,300 L 610,285 Z",
    center: [675, 275],
    defaultColor: "#047857"
  },
  // 28. MEGHALAYA
  {
    id: "ML",
    name: "Meghalaya",
    d: "M 560,345 L 615,345 L 610,375 L 555,370 Z",
    center: [585, 360],
    defaultColor: "#0284c7"
  },
  // 29. NAGALAND
  {
    id: "NL",
    name: "Nagaland",
    d: "M 685,320 L 715,335 L 705,370 L 675,355 Z",
    center: [695, 345],
    defaultColor: "#c2410c"
  },
  // 30. MANIPUR
  {
    id: "MN",
    name: "Manipur",
    d: "M 675,365 L 705,370 L 695,415 L 665,405 Z",
    center: [685, 390],
    defaultColor: "#a21caf"
  },
  // 31. MIZORAM
  {
    id: "MZ",
    name: "Mizoram",
    d: "M 645,410 L 675,410 L 665,465 L 640,460 Z",
    center: [655, 435],
    defaultColor: "#be185d"
  },
  // 32. TRIPURA
  {
    id: "TR",
    name: "Tripura",
    d: "M 615,405 L 640,405 L 635,445 L 610,435 Z",
    center: [625, 422],
    defaultColor: "#d97706"
  },
  // 33. PUDUCHERRY (UT)
  {
    id: "PY",
    name: "Puducherry",
    d: "M 320,790 L 327,790 L 327,797 L 320,797 Z",
    center: [323, 793],
    defaultColor: "#dc2626"
  },
  // 34. DADRA & NAGAR HAVELI AND DAMAN & DIU (UT)
  {
    id: "DNHDD",
    name: "Dadra & Nagar Haveli and Daman & Diu",
    d: "M 165,510 L 175,510 L 175,520 L 165,520 Z",
    center: [170, 515],
    defaultColor: "#dc2626"
  },
  // 35. LAKSHADWEEP (UT)
  {
    id: "LD",
    name: "Lakshadweep",
    d: "M 140,780 L 150,780 L 150,790 L 140,790 Z M 145,810 L 153,810 L 153,818 L 145,818 Z M 142,835 L 150,835 L 150,843 L 142,843 Z",
    center: [145, 810],
    defaultColor: "#0284c7"
  },
  // 36. ANDAMAN & NICOBAR ISLANDS (UT)
  {
    id: "AN",
    name: "Andaman and Nicobar Islands",
    d: "M 690,690 L 702,690 L 700,740 L 690,740 Z M 695,765 L 704,765 L 703,810 L 694,810 Z M 700,825 L 708,825 L 707,855 L 699,855 Z",
    center: [698, 770],
    defaultColor: "#0369a1"
  }
];

/**
 * Geographically calibrated external national boundary outline of India.
 * Traces the complete external perimeter of India in 800x920 SVG coordinate space:
 * - Northern Himalayan Crown (Jammu & Kashmir, Karakoram, Siachen, and Ladakh peaks)
 * - Northwestern & Western desert borders of Punjab, Rajasthan, and Great Rann of Kutch
 * - Kathiawar / Saurashtra peninsula, Gulf of Kutch, and Gulf of Khambhat in Gujarat
 * - Arabian Sea coastline (Konkan Maharashtra, Goa, Karavali Karnataka, and Malabar Kerala)
 * - Southern peninsular apex at Kanyakumari (Cape Comorin)
 * - Bay of Bengal coastline (Coromandel Tamil Nadu, Palk Strait, Andhra Pradesh, and Odisha)
 * - Bengal delta & Sundarbans estuarine mouth
 * - Siliguri corridor (Chicken's Neck) & Sikkim Himalayan notch (Kangchenjunga)
 * - Arunachal Pradesh northern Himalayan ridge (McMahon Line) to Dong / Kibithu eastern frontier
 * - Indo-Myanmar eastern borders of Nagaland, Manipur, and Mizoram
 * - Tripura enclave and Meghalaya Shillong plateau
 * - Northern international boundary along Nepal and Tibet back to Uttarakhand and Ladakh
 */
export const INDIA_EXTERNAL_OUTLINE_PATH = 
  // 1. NORTHERN HIMALAYAN CROWN (Jammu & Kashmir & Ladakh)
  "M 198,92 " +
  "C 205,82 220,70 236,64 " +
  "C 255,56 278,50 298,52 " + // Northernmost apex of India (Siachen / Karakoram / Indira Col)
  "C 318,54 338,62 352,78 " +
  "C 365,92 376,112 378,135 " + // Eastern Ladakh / Aksai Chin border
  "C 378,150 365,160 345,165 " +
  // 2. HIMACHAL & UTTARAKHAND FRONTIER WITH TIBET
  "C 332,168 335,198 344,228 " +
  "C 348,245 342,262 334,272 " + // Lipulekh / Nepal trijunction
  // 3. NORTHERN NEPAL FRONTIER (along UP & Bihar)
  "C 320,270 305,270 295,270 " +
  "C 335,285 378,308 430,332 " +
  "C 468,340 495,342 515,340 " + // Border reaching Mechi river / Siliguri
  // 4. SIKKIM HIMALAYAN NOTCH
  "C 515,322 520,300 524,278 " + // Western Sikkim ridge (Kangchenjunga)
  "C 528,272 536,272 540,278 " + // Northern Sikkim crest
  "C 542,298 538,308 540,312 " + // Eastern Sikkim border with Bhutan
  // 5. BHUTAN BORDER & ARUNACHAL PRADESH CREST (McMahon Line)
  "C 555,306 575,288 592,272 " + // Tawang entrance
  "C 620,258 655,254 688,262 " + // Central Arunachal Himalayan spine
  "C 712,272 728,292 736,312 " + // Easternmost tip of India (Dong / Kibithu)
  // 6. INDO-MYANMAR EASTERN MOUNTAIN BORDER (Nagaland, Manipur, Mizoram)
  "C 730,322 720,328 715,332 " +
  "C 712,348 708,362 705,372 " + // Naga Hills
  "C 702,388 698,405 695,416 " + // Manipur ridges
  "C 686,438 676,458 665,472 " + // Southern tip of Mizoram (Tuipang)
  // 7. MIZORAM-BANGLADESH & TRIPURA ENCLAVE
  "C 652,464 642,452 638,446 " +
  "C 626,442 612,438 608,432 " + // Southern Tripura
  "C 606,418 610,408 615,402 " + // Western Tripura (Agartala border)
  "C 626,402 636,402 640,402 " + // Northern Tripura
  // 8. MEGHALAYA SHILLONG PLATEAU
  "C 630,380 620,368 615,364 " +
  "C 602,368 592,370 588,370 " + // Southern Khasi/Garo hills rising over Surma
  "C 578,362 570,358 568,355 " + // Western Garo hills (Dalu)
  // 9. BENGAL DELTA & SUNDARBANS (Bay of Bengal Coast begins)
  "C 552,348 544,342 540,340 " +
  "C 538,368 542,402 545,432 " +
  "C 536,462 528,480 522,492 " + // Sundarbans delta mouth
  // 10. EAST COAST: ODISHA & ANDHRA PRADESH
  "C 506,478 492,464 485,466 " + // Digha / Balasore
  "C 475,488 458,512 444,536 " + // Mahanadi delta / Konark & Puri
  "C 428,552 418,556 412,562 " + // Chilika / Ganjam
  "C 398,586 382,618 368,652 " + // Visakhapatnam / Godavari delta
  "C 354,682 344,716 338,746 " + // Krishna delta / Ongole / Nellore
  // 11. TAMIL NADU COROMANDEL COAST & PALK STRAIT
  "C 332,762 328,788 322,812 " + // Chennai & Puducherry
  "C 316,832 308,848 296,862 " + // Kaveri delta down to Gulf of Mannar
  "C 285,876 274,882 265,882 " + // KANYAKUMARI (Cape Comorin - Iconic Southern Apex)
  // 12. MALABAR COAST OF KERALA (Arabian Sea begins)
  "C 255,872 245,845 238,822 " + // Kovalam & Thiruvananthapuram
  "C 230,798 222,768 216,742 " + // Kochi & Kozhikode
  // 13. KARNATAKA KARAVALI & GOA COAST
  "C 210,715 204,680 198,654 " + // Mangaluru, Udupi & Gokarna
  "C 195,644 192,636 190,628 " + // Goa (Panaji & Mormugao)
  // 14. KONKAN COAST OF MAHARASHTRA
  "C 184,600 178,570 174,545 " + // Ratnagiri & Raigad
  "C 168,524 165,514 162,508 " + // Mumbai Harbour & Daman
  // 15. GUJARAT COAST: KATHIAWAR / SAURASHTRA PENINSULA
  "C 148,504 130,498 114,504 " + // Gulf of Khambhat head
  "C 95,496 82,482 72,465 " +    // Somnath & Porbandar coast
  "C 62,448 60,432 64,424 " +    // Dwarka / Okha northwestern cape of Saurashtra
  "C 75,422 92,428 102,424 " +   // Gulf of Kutch inner waters
  // 16. KUTCH PENINSULA & GREAT RANN OF KUTCH
  "C 82,416 64,412 55,408 " +    // Kori Creek & Sir Creek westernmost frontier
  "C 62,392 78,384 95,382 " +    // Great Rann of Kutch northern salt border
  "C 114,382 128,380 140,380 " + // Connecting to Thar desert
  // 17. WESTERN THAR DESERT FRONTIER (Rajasthan)
  "C 125,340 115,315 105,300 " + // Barmer & Jaisalmer
  "C 115,275 122,254 130,240 " + // Bikaner & Sri Ganganagar
  // 18. PUNJAB PLAINS FRONTIER
  "C 148,236 162,232 172,228 " + // Fazilka & Ferozepur
  "C 170,212 168,202 168,194 " + // Wagah & Amritsar
  // 19. JAMMU & KASHMIR SOUTHWESTERN CREST
  "C 174,168 176,152 178,144 " + // Pathankot / Jammu
  "C 176,132 174,120 174,112 " + // Pir Panjal foothills
  "C 184,102 190,96 198,92 Z";   // Closing back to J&K western crown

/**
 * Geographically calibrated outer boundaries for Island archipelagos:
 * 1. Andaman & Nicobar Islands (North Andaman, Middle Andaman, South Andaman, Little Andaman, Car Nicobar, Great Nicobar)
 * 2. Lakshadweep Islands (Chetlat, Kiltan, Kadmat, Amini, Agatti, Bangaram, Kavaratti, Kalpeni, Minicoy)
 */
export const INDIA_ISLANDS_OUTLINE_PATH =
  // Andaman & Nicobar Archipelago (Southeast Bay of Bengal)
  "M 690,686 C 696,682 706,682 706,690 L 704,736 C 702,742 692,742 690,736 Z " + // North & Middle Andaman
  "M 694,756 C 698,752 708,752 708,760 L 706,804 C 704,810 694,810 692,804 Z " + // South Andaman & Havelock
  "M 695,816 C 698,814 705,814 705,820 L 704,834 C 703,838 696,838 695,834 Z " + // Little Andaman
  "M 698,844 C 702,842 709,842 709,848 L 707,870 C 705,874 698,874 697,870 Z " + // Nicobar Group (Great Nicobar)
  // Lakshadweep Archipelago (Southwest Arabian Sea)
  "M 138,776 C 142,772 152,772 152,780 L 151,794 C 149,798 139,798 138,793 Z " + // Amindivi & Kadmat
  "M 142,806 C 146,802 156,802 156,810 L 155,824 C 153,828 144,828 143,822 Z " + // Agatti, Bangaram & Kavaratti
  "M 140,836 C 144,832 153,832 153,838 L 152,852 C 150,856 142,856 141,850 Z";   // Kalpeni & Minicoy

