export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Collection extends CosmicObject {
  type: 'collections';
  metadata: {
    name?: string;
    description?: string;
    cover_image?: CosmicImage;
  };
}

export interface Photo extends CosmicObject {
  type: 'photos';
  metadata: {
    description?: string;
    image?: CosmicImage;
    camera_details?: string;
    collection?: Collection;
  };
}

export interface About extends CosmicObject {
  type: 'about';
  metadata: {
    name?: string;
    bio?: string;
    portrait?: CosmicImage;
    contact_email?: string;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    client_name?: string;
    quote?: string;
    project?: string;
    rating?: number;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}