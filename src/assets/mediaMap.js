import heroClinicImg from './images/hero-clinic.jpg';
import aboutClinicImg from './images/about-clinic.jpg';

import dentist1Img from './images/dentist-1.jpg';
import dentist2Img from './images/dentist-2.svg';
import dentist3Img from './images/dentist-3.svg';

import serviceGeneralImg from './images/service-general.jpg';
import serviceCleaningImg from './images/service-cleaning.jpg';
import serviceWhiteningImg from './images/service-whitening.svg';
import serviceFillingsImg from './images/service-fillings.svg';
import serviceRootcanalImg from './images/service-rootcanal.svg';
import serviceImplantsImg from './images/service-implants.jpg';
import serviceOrthodonticsImg from './images/service-orthodontics.jpg';
import serviceExtractionImg from './images/service-extraction.svg';
import serviceCrownsImg from './images/service-crowns.svg';
import servicePediatricImg from './images/service-pediatric.svg';

export const clinicMedia = {
  hero: heroClinicImg,
  about: aboutClinicImg,
};

export const serviceMediaMap = {
  general: serviceGeneralImg,
  cleaning: serviceCleaningImg,
  whitening: serviceWhiteningImg,
  fillings: serviceFillingsImg,
  rootcanal: serviceRootcanalImg,
  implants: serviceImplantsImg,
  orthodontics: serviceOrthodonticsImg,
  extraction: serviceExtractionImg,
  crowns: serviceCrownsImg,
  pediatric: servicePediatricImg,
};

export const dentistMediaMap = {
  dentist1: { src: dentist1Img, isPlaceholderGraphic: false },
  dentist2: { src: dentist2Img, isPlaceholderGraphic: true },
  dentist3: { src: dentist3Img, isPlaceholderGraphic: true },
};
