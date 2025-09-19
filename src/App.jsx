import React, { useState, useEffect, useMemo } from "react";
import EWasteCard from "./components/eWasteCards";
import Icon from "./components/Icons";
import DeleteConfirmationModal from "./components/DeleteConfirm";
import ItemModal from "./components/AddItemModal";
import Header from "./components/Header";

const initialEwasteData = [
  {
    id: 1,
    name: "Old Smartphone",
    category: "Mobile Devices",
    condition: "Broken Screen",
    quantity: 1,
    collectionDate: "2025-08-15",
  },
  {
    id: 2,
    name: "Desktop PC Tower",
    category: "Computers",
    condition: "Working",
    quantity: 1,
    collectionDate: "2025-08-20",
  },
  {
    id: 3,
    name: "CRT Monitor",
    category: "Monitors",
    condition: "Not Working",
    quantity: 2,
    collectionDate: "2025-08-18",
  },
  {
    id: 4,
    name: "Laser Printer",
    category: "Peripherals",
    condition: "Working",
    quantity: 1,
    collectionDate: "2025-09-01",
  },
  {
    id: 5,
    name: "Damaged Laptop",
    category: "Computers",
    condition: "Water Damaged",
    quantity: 1,
    collectionDate: "2025-09-05",
  },
  {
    id: 6,
    name: "Bag of Cables",
    category: "Accessories",
    condition: "Mixed",
    quantity: 5,
    collectionDate: "2025-09-10",
  },
  {
    id: 7,
    name: "Tablet",
    category: "Mobile Devices",
    condition: "Working",
    quantity: 3,
    collectionDate: "2025-09-12",
  },
  {
    id: 8,
    name: "Old Routers",
    category: "Networking",
    condition: "Outdated",
    quantity: 4,
    collectionDate: "2025-09-15",
  },
];

export default function App() {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  useEffect(() => {
    setItems(initialEwasteData);
  }, []);

  const filteredItems = useMemo(
    () =>
      items
        .filter(
          (item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.condition.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort(
          (a, b) => new Date(b.collectionDate) - new Date(a.collectionDate)
        ),
    [items, searchTerm]
  );

  const handleAddItem = () => {
    setCurrentItem(null);
    setIsModalOpen(true);
  };

  const handleEditItem = (item) => {
    setCurrentItem(item);
    setIsModalOpen(true);
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
    setShowDeleteConfirm(null);
  };

  const handleConfirmDelete = (item) => {
    setShowDeleteConfirm(item);
  };

  const handleSaveItem = (itemData) => {
    if (currentItem) {
      setItems(
        items.map((item) =>
          item.id === currentItem.id ? { ...item, ...itemData } : item
        )
      );
    } else {
      const newItem = {
        id: Date.now(),
        ...itemData,
      };
      setItems([...items, newItem]);
    }
    setIsModalOpen(false);
    setCurrentItem(null);
  };

  const categories = useMemo(
    () => [...new Set(items.map((i) => i.category))],
    [items]
  );

  const stats = useMemo(
    () => ({
      total: items.reduce((sum, item) => sum + item.quantity, 0),
      categories: categories.length,
      working: items.filter((i) => i.condition.toLowerCase() === "working")
        .length,
    }),
    [items, categories]
  );

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <Header stats={stats} onAddItem={handleAddItem} />

      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <EWasteCard
                key={item.id}
                item={item}
                onEdit={handleEditItem}
                onDelete={handleConfirmDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Icon name="box" className="mx-auto w-16 h-16 text-gray-300" />
            <h3 className="mt-4 text-xl font-semibold text-gray-700">
              No Items Found
            </h3>
            <p className="mt-1 text-gray-500">
              {searchTerm
                ? "Try adjusting your search terms."
                : "Click 'Add New Item' to get started."}
            </p>
          </div>
        )}
      </main>

      {isModalOpen && (
        <ItemModal
          item={currentItem}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveItem}
          categories={categories}
        />
      )}

      {showDeleteConfirm && (
        <DeleteConfirmationModal
          item={showDeleteConfirm}
          onCancel={() => setShowDeleteConfirm(null)}
          onConfirm={() => handleDeleteItem(showDeleteConfirm.id)}
        />
      )}
    </div>
  );
}
