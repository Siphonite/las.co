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

export const PROJECTS: Project[] = [
    {
        id: '01',
        title: 'Oak & Iron Furnishings',
        category: 'E-commerce',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070',
        year: '2024'
    },
    {
        id: '02',
        title: 'Summit Law Group',
        category: 'Professional Services',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069',
        year: '2023'
    },
    {
        id: '03',
        title: 'Harbor Dental Care',
        category: 'Healthcare',
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2068',
        year: '2024'
    },
    {
        id: '04',
        title: 'Blue Sage Culinary',
        category: 'Hospitality',
        image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=2070',
        year: '2023'
    }
];

export const SERVICES: Service[] = [
    {
        id: '01',
        title: 'Web Design',
        description: 'We create visually stunning, user-friendly designs that reflect your brand identity and build instant trust with your local audience.'
    },
    {
        id: '02',
        title: 'Development',
        description: 'Fast, secure, and reliable websites built with modern technology. We focus on performance and SEO to ensure your business is found and chosen.'
    },
    {
        id: '03',
        title: 'Consultancy',
        description: 'Practical digital strategy for established businesses. No hype, just clear steps to help you scale your online presence.'
    }
];
