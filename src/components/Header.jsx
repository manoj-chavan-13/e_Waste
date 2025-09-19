import Icon from "./Icons";

export default function Header({ stats, onAddItem }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10 rounded-b-4xl">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-green-700">
              E-Waste Manager
            </h1>
            <p className="text-gray-500 mt-1">
              A dashboard to track and manage electronic waste.
            </p>
          </div>
          <button
            onClick={onAddItem}
            className="w-full md:w-auto bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-all duration-300 ease-in-out flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Icon name="plus" className="w-5 h-5" />
            Add New Item
          </button>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-green-600">Total Items</p>
            <p className="text-2xl font-bold text-green-800">{stats.total}</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-blue-600">Categories</p>
            <p className="text-2xl font-bold text-blue-800">
              {stats.categories}
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-yellow-600">
              Working Devices
            </p>
            <p className="text-2xl font-bold text-yellow-800">
              {stats.working}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
