import categoriesData from './categories.json';

interface Category {
  name: string;
  tags: string[];
}

class CategoriesService {
  private categories: Category[];

  constructor() {
    this.categories = categoriesData.categories;
  }

  // Read all categories
  getAllCategories(): Category[] {
    return this.categories;
  }

  // Read a category by name
  getCategoryByName(name: string): Category | undefined {
    return this.categories.find(category => category.name === name);
  }

  // Create a new category
  createCategory(newCategory: Category): void {
    this.categories.push(newCategory);
  }

  // Update an existing category
  updateCategory(name: string, updatedCategory: Category): boolean {
    const index = this.categories.findIndex(category => category.name === name);
    if (index !== -1) {
      this.categories[index] = updatedCategory;
      return true;
    }
    return false;
  }

  // Delete a category
  deleteCategory(name: string): boolean {
    const index = this.categories.findIndex(category => category.name === name);
    if (index !== -1) {
      this.categories.splice(index, 1);
      return true;
    }
    return false;
  }
}

const categoriesService = new CategoriesService();
export default categoriesService; 