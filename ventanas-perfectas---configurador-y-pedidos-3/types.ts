export enum WindowType {
    Sliding = 'Corredera',
    Casement = 'Abatible',
    Fixed = 'Fija',
    TiltAndTurn = 'Oscilobatiente',
    OsciloParalela = 'Osciloparalela',
}

export enum Profile {
    VekaSoftline70 = 'Veka Softline 70',
    VekaSoftline82 = 'Veka Softline 82',
}

export enum Material {
    PVC = 'PVC',
    Aluminum = 'Aluminio',
    Wood = 'Madera',
}

export enum GlassType {
    Triple = 'Triple',
    Double = 'Doble',
    Tempered = 'Templado',
    Laminated = 'Laminado',
}

export interface WindowConfig {
    type: WindowType;
    width: number; // in cm
    height: number; // in cm
    material: Material;
    profile: Profile;
    glass: GlassType;
    color: string;
    hasGrilles: boolean;
}

export interface CartItem {
    id: number;
    config: WindowConfig;
    price: number;
}

export interface OrderDetails {
    orderNumber: string;
    orderDate: string;
    customerName: string;
    email: string;
    phone: string;
    deliveryAddress: string;
    items: CartItem[];
    totalCost: number;
    subtotal: number;
    vatAmount: number;
}

export enum AppStep {
    Configure = 'Configuración',
    Checkout = 'Datos y Envío',
    Invoice = 'Factura y Pago',
    Confirmation = 'Confirmación',
}

export enum AppView {
    Configurator,
    TechnicalInfo,
    FAQ,
}
