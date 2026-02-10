import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs/promises';
import path from 'path';

const ordersFile = path.join(process.cwd(), 'data', 'orders.json');
interface Order {
  id: string;
  customerInfo: CustomerInfo;
  items: OrderItem[];
  totalPrice: number;
  orderDate: string;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "canceled"; // Statut possible
}

interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  deliveryTime: string; // Peut être Date si besoin de manipulation
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

// Helper functions
async function readOrders() {
  try {
    const data = await fs.readFile(ordersFile, 'utf8');
    return JSON.parse(data).orders;
  } catch (error) {
    console.log(error);
    return [];
  }
}

async function writeOrders(orders: Order[]) {
  await fs.writeFile(ordersFile, JSON.stringify({ orders }, null, 2));
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Add CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // Add cache control
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  try {
    switch (req.method) {
      case 'GET':
        const orders = await readOrders();
        res.status(200).json(orders as Order[]);
        break;

      case 'POST':
        const allOrders = await readOrders();
        const orderId = `order_${Date.now()}`;
        const newOrder = {
          id: orderId,
          ...req.body,
          orderDate: new Date().toISOString(),
          status: 'pending'
        };
        
        allOrders.push(newOrder);
        await writeOrders(allOrders);
        res.status(201).json(newOrder as Order);
        break;

      case 'PUT':
        const { id, ...updateData } = req.body;
        const existingOrders = await readOrders();
        const orderIndex = existingOrders.findIndex((order: Order) => order.id === id);

        if (orderIndex === -1) {
          return res.status(404).json({ error: 'Order not found' });
        }

        existingOrders[orderIndex] = {
          ...existingOrders[orderIndex],
          ...updateData
        };

        await writeOrders(existingOrders);
        res.status(200).json(existingOrders[orderIndex]);
        break;

      case 'DELETE':
        const { id: deleteId } = req.query;
        const ordersToUpdate = await readOrders();
        const filteredOrders = ordersToUpdate.filter((order: Order) => order.id !== deleteId);

        if (filteredOrders.length === ordersToUpdate.length) {
          return res.status(404).json({ error: 'Order not found' });
        }

        await writeOrders(filteredOrders);
        res.status(200).json({ message: 'Order deleted successfully' });
        break;

      default:
        res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Order operation failed:', error);
    res.status(500).json({ error: 'Failed to process order operation' });
  }
} 