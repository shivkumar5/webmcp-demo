export type Product = {
    id: string;
    title: string;
    price: number;
    image: string;
    filter?: string;
};

export type CartItem = {
    product: Product;
    quantity: number;
};

export type Address = {
    name: string;
    street: string;
    city: string;
    zip: string;
};

export type Payment = {
    method: string;
    cardNumber?: string;
};

// WebMCP Tool Schema definitions for the Agent
export type McpToolDefinition = {
    name: string;
    description: string;
    inputSchema: any;
    handler: (args: any) => Promise<{ success: boolean; message: string; data?: any }>;
};
