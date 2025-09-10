export interface Asset {
    id: string;
    name: string;
    description?: string;
    quantity: number;
    condition?: 'Poor' | 'Good' | 'Excellent';
    goingConcernValue?: number;
    fireSaleValue?: number;
    purchaseDate?: string;
    purchasePrice?: number;
    currentValue?: number;
    location?: string;
    longitude?: string;
    latitude?: string;
    timestamp?: string;
    images: AssetImage[];
    manufacturer?: string;
    model?: string;
    serialNumber?: string;
    year?: string;
    colour?: string;
    estimatedGoingConcernValue?: number;
    estimatedFireSaleValue?: number;
}

export interface AssetImage {
    id: string;
    url: string;
    timestamp: string;
}

export interface AssetCategory {
    id: string;
    name: string;
    assets: Asset[];
}

export interface BusinessArea {
    id: string;
    name: string;
    assetCategories: AssetCategory[];
}

export interface BusinessType {
    id: string;
    name: string;
    areas: BusinessArea[];
}

export interface Industry {
    id: string;
    name: string;
    types: BusinessType[];
}

export type HierarchyLevel = 'industry' | 'businessType' | 'area' | 'assetCategory' | 'asset';
