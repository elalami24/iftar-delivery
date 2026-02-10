import { useEffect, useState } from 'react';
import categoriesService from '@/data/categoriesService';
import { Category } from '@/data/packageOptions';

// Define a custom interface that extends Category to include tags
interface CategoryWithTags extends Category {
  tags?: string[];
}

interface FilterPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onFilter: (category: string, tags: string[]) => void;
}

const FilterPopup = ({ isOpen, onClose, onFilter }: FilterPopupProps) => {
  const [categories, setCategories] = useState<CategoryWithTags[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    const allCategories = categoriesService.getAllCategories() as CategoryWithTags[];
    setCategories(allCategories);
  }, []);

  const handleCategorySelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const category = event.target.value;
    setSelectedCategory(category);
    setSelectedTags([]); // Reset selected tags when category changes
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev: string[]) => 
      prev.includes(tag) ? prev.filter((t: string) => t !== tag) : [...prev, tag]
    );
  };

  const handleApplyFilters = () => {
    if (selectedCategory) {
      onFilter(selectedCategory, selectedTags);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-xl font-bold">Filter Products</h2>
        
        {/* Dropdown for selecting category */}
        <div className="mt-4">
          <label className="block mb-2">Select Category:</label>
          <select 
            value={selectedCategory || ''} 
            onChange={handleCategorySelect} 
            className="w-full p-2 border rounded"
          >
            <option value="" disabled>Select a category</option>
            {categories.map(category => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Display tags for the selected category */}
        {selectedCategory && (
          <div className="mt-4">
            <h3 className="font-semibold">Tags for {selectedCategory}:</h3>
            <div className="flex flex-wrap">
              {categories.find(cat => cat.name === selectedCategory)?.tags?.map((tag: string) => (
                <label key={tag} className="mr-4">
                  <input
                    type="checkbox"
                    checked={selectedTags.includes(tag)}
                    onChange={() => handleTagToggle(tag)}
                  />
                  {tag}
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end mt-4">
          <button onClick={onClose} className="mr-2 bg-gray-300 px-4 py-2 rounded">Cancel</button>
          <button onClick={handleApplyFilters} className="bg-blue-500 text-white px-4 py-2 rounded">Apply</button>
        </div>
      </div>
    </div>
  );
};

export default FilterPopup;