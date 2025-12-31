
export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  year: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
}

export enum PageRoute {
  Home = '/',
  Work = '/work',
  Services = '/services',
  About = '/about',
  Contact = '/contact'
}
