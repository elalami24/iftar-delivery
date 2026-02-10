import type { NextApiRequest, NextApiResponse } from 'next';
import categoriesService from '@/data/categoriesService';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  switch (req.method) {
    case 'GET':
      // Get all categories
      const categories = categoriesService.getAllCategories();
      res.status(200).json(categories);
      break;

    case 'POST':
      // Create a new category
      const newCategory = req.body;
      categoriesService.createCategory(newCategory);
      res.status(201).json({ message: 'Category created', category: newCategory });
      break;

    case 'PUT':
      // Update an existing category
      const { name, updatedCategory } = req.body;
      const updated = categoriesService.updateCategory(name, updatedCategory);
      if (updated) {
        res.status(200).json({ message: 'Category updated' });
      } else {
        res.status(404).json({ message: 'Category not found' });
      }
      break;

    case 'DELETE':
      // Delete a category
      const { categoryName } = req.body;
      const deleted = categoriesService.deleteCategory(categoryName);
      if (deleted) {
        res.status(200).json({ message: 'Category deleted' });
      } else {
        res.status(404).json({ message: 'Category not found' });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
} 