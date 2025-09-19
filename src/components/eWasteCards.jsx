import Icon from "./Icons";

export default function EWasteCard({ item, onEdit, onDelete }) {
  const conditionColors = {
    working: "bg-green-100 text-green-800",
    "not working": "bg-red-100 text-red-800",
    "broken screen": "bg-yellow-100 text-yellow-800",
    "water damaged": "bg-blue-100 text-blue-800",
    outdated: "bg-gray-100 text-gray-800",
    mixed: "bg-purple-100 text-purple-800",
  };

  const getConditionColor = (condition) => {
    return (
      conditionColors[condition.toLowerCase()] || "bg-gray-100 text-gray-800"
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl duration-300 ease-in-out">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-semibold text-green-600">
              {item.category}
            </p>
            <h3 className="font-bold text-xl mt-1 text-gray-900">
              {item.name}
            </h3>
          </div>
          <div className="text-right">
            <p className="font-bold text-2xl text-green-700">{item.quantity}</p>
            <p className="text-xs text-gray-500">Unit(s)</p>
          </div>
        </div>

        <div className="mt-4">
          <span
            className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getConditionColor(
              item.condition
            )}`}
          >
            {item.condition}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Collected: {new Date(item.collectionDate).toLocaleDateString()}
        </p>
      </div>

      <div className="bg-gray-50 px-5 py-3 flex justify-end gap-3">
        <button
          onClick={() => onEdit(item)}
          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-100 rounded-full transition-colors"
        >
          <Icon name="edit" className="w-5 h-5" />
        </button>
        <button
          onClick={() => onDelete(item)}
          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors"
        >
          <Icon name="trash" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
