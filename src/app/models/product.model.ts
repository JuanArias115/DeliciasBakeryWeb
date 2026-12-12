export type ProductCategory =
  | 'cheesecakes-tiramisu'
  | 'brownies'
  | 'tortas-mini-cakes'
  | 'postres-detalles'
  | 'fechas-especiales'
  | 'desayunos'
  | 'linea-fit'
  | 'catering';

export interface ProductSizeOption {
  id: string;
  label: string;
  price: number;
  serves?: string;
  note?: string;
  image?: string;
  mixCount?: number;
}

export interface ProductFlavorOption {
  id: string;
  label: string;
  surcharge?: number;
  tier?: 'classic' | 'premium';
}

export interface ProductToppingOption {
  id: string;
  label: string;
  surcharge?: number;
}

export interface ProductCoatingOption {
  id: string;
  label: string;
  surcharge?: number;
}

export interface ProductMixOption {
  id: string;
  label: string;
  surcharge?: number;
}

export interface ProductCustomOption {
  id: string;
  label: string;
  surcharge?: number;
}

export interface ProductCustomOptionGroup {
  id: string;
  label: string;
  selection: 'single' | 'multiple';
  options: ProductCustomOption[];
  helperText?: string;
  required?: boolean;
}

export interface Product {
  name: string;
  slug: string;
  category: ProductCategory;
  occasion: string[];
  description: string;
  details?: string[];
  autoRotateImages?: boolean;
  detailImageFrame?: 'default' | 'portrait';
  detailImageFit?: 'cover' | 'contain';
  detailImagePosition?: string;
  detailImagePositions?: string[];
  cardImagePosition?: string;
  flavorOptions?: ProductFlavorOption[];
  defaultFlavorId?: string;
  coatingOptions?: ProductCoatingOption[];
  defaultCoatingId?: string;
  toppingOptions?: ProductToppingOption[];
  defaultToppingId?: string;
  mixOptions?: ProductMixOption[];
  mixTotal?: number;
  mixLabel?: string;
  customOptionGroups?: ProductCustomOptionGroup[];
  priceLabelMode?: 'fixed' | 'from';
  priceFrom?: number;
  sizes?: ProductSizeOption[];
  defaultSizeId?: string;
  images: string[];
  tags: string[];
  featured?: boolean;
  christmas?: boolean;
  quoteOnly?: boolean;
}
