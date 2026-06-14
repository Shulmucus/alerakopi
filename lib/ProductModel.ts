import { Product } from '../data/products';
import { formatCurrency } from './utils';

/**
 * ProductModel encapsulates the raw product data and provides 
 * Object-Oriented methods to access formatted presentation data,
 * preventing spaghetti logic inside UI components.
 */
export class ProductModel {
  private data: Product;

  constructor(product: Product) {
    this.data = product;
  }

  // --- Getters for raw data ---
  get id(): string { return this.data.id; }
  get name(): string { return this.data.name; }
  get origin(): string { return this.data.origin; }
  get region(): string { return this.data.region; }
  get notes(): string[] { return this.data.notes; }
  get price(): number { return this.data.price; }
  get weight(): string { return this.data.weight; }
  get roast(): string { return this.data.roast; }
  get process(): string { return this.data.process; }
  get description(): string { return this.data.description; }
  get isBestSeller(): boolean { return !!this.data.isBestSeller; }
  get isNew(): boolean { return !!this.data.isNew; }
  get rawProduct(): Product { return this.data; }

  // --- Presentation Logic ---
  
  get formattedPrice(): string {
    return formatCurrency(this.data.price);
  }

  get fullLocation(): string {
    return `${this.data.origin} • ${this.data.region}`;
  }

  get joinedNotes(): string {
    return this.data.notes.join(', ');
  }

  get gradientStyle(): React.CSSProperties {
    return {
      background: `linear-gradient(135deg, ${this.data.gradientFrom}, ${this.data.gradientTo})`
    };
  }
}
