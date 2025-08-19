export interface BillItem {
  id: string;
  name: string;
  price: number;
}

export interface ItemAssignment {
  itemId: string;
  personId: string;
  quantity: number;
}

export interface Person {
  id: string;
  name: string;
  paid: boolean;
}

export interface Discount {
  type: 'percentage' | 'fixed';
  value: number;
  forType: 'person' | 'item';
}

export interface ShippingCost {
  amount: number;
  forType?: 'person' | 'item';
}

export interface OtherFeeCost {
  amount: number;
  forType?: 'person' | 'item';
}

export interface PersonSummary {
  items: Array<{
    name: string;
    price: number;
    quantity: number;
    total: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  otherFee: number;
  total: number;
}

export interface CalculationSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  otherFee: number;
  total: number;
  perPersonBreakdown: Record<string, PersonSummary>;
}

export interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  personName: string;
  items: PersonSummary['items'];
  discount?: number;
  shippingCost?: number;
  otherFee?: number;
}
