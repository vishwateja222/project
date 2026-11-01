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
