export interface Home {
    site_name: string;
    tech_name: string;
    tagline: string;
    availability: string;
    primary_color: string;
}

export interface Service {
    id: number;
    name: string;
    description: string;
    price: number | null;
    is_on_quote: boolean;
    icon?: string;
}

export interface Software {
    id: number;
    name: string;
    price: number;
    description:string;
    image?: string ;
    version: string;
    icon?: string;
}

export interface Hardware {
    id: number;
    name: string;
    price: number;
    description:string;
    image?: string;
    warranty: string;
    icon?: string;
}

export interface Contact {
    phone:string;
    email:string;
}

export interface About {
    title: string;
    content: string;
    image?: string;
}