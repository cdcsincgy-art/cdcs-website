import { homepageHeroImage, projectImageByFile } from "@/lib/project-images";
import { DimensionalCarousel } from "@/components/DimensionalCarousel";

const slides = [
  {image:homepageHeroImage,label:"Commercial facility cleaning",href:"/services/commercial-facility-cleaning/"},
  {image:projectImageByFile("commercial-carpet-large-area-machine"),label:"Commercial carpet care",href:"/services/carpet-cleaning/"},
  {image:projectImageByFile("fleet-washing-truck-covered-in-foam"),label:"Fleet & equipment washing",href:"/services/fleet-washing/"},
];


export function DimensionalHero(){return <DimensionalCarousel slides={slides}/>;}
