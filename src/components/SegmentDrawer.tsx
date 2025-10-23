import  { useState } from "react";
import { X, ChevronDown, Plus } from "lucide-react";

interface SchemaOption {
  label: string;
  value: string;
}

interface SegmentDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SCHEMA_OPTIONS: SchemaOption[] = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

export default function SegmentDrawer({ open, onClose }: SegmentDrawerProps) {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState<SchemaOption[]>([]);
  const [currentSelection, setCurrentSelection] = useState("");

  const getAvailableOptions = (): SchemaOption[] => {
    const selectedValues = selectedSchemas.map((s) => s.value);
    return SCHEMA_OPTIONS.filter((opt) => !selectedValues.includes(opt.value));
  };

  const handleAddSchema = () => {
    if (currentSelection) {
      const selected = SCHEMA_OPTIONS.find((opt) => opt.value === currentSelection);
      if (selected) setSelectedSchemas([...selectedSchemas, selected]);
      setCurrentSelection("");
    }
  };

  const handleRemoveSchema = (index: number) => {
    setSelectedSchemas(selectedSchemas.filter((_, i) => i !== index));
  };

  const handleSchemaChange = (index: number, newValue: string) => {
    const selected = SCHEMA_OPTIONS.find((opt) => opt.value === newValue);
    if (!selected) return;
    const newSchemas = [...selectedSchemas];
    newSchemas[index] = selected;
    setSelectedSchemas(newSchemas);
  };

  const handleSaveSegment = () => {
    const data = {
      segment_name: segmentName,
      schema: selectedSchemas.map((s) => ({ [s.value]: s.label })),
    };

    console.log("Sending data to server:", JSON.stringify(data, null, 2));
    alert("Segment saved successfully!\n\n" + JSON.stringify(data, null, 2));

    setSegmentName("");
    setSelectedSchemas([]);
    setCurrentSelection("");
    onClose();
  };

  const getAvailableOptionsForDropdown = (currentIndex: number): SchemaOption[] => {
    const selectedValues = selectedSchemas
      .map((s, i) => (i !== currentIndex ? s.value : null))
      .filter(Boolean) as string[];
    return SCHEMA_OPTIONS.filter((opt) => !selectedValues.includes(opt.value));
  };

  return (
    <>
      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 z-50 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          
          <div className="bg-teal-600 text-white px-6 py-4 flex items-center justify-between">
            <h2 className="text-lg font-medium">Saving Segment</h2>
            <button onClick={onClose} className="hover:bg-teal-700 p-1 rounded">
              <X size={20} />
            </button>
          </div>

        
          <div className="flex-1 overflow-y-auto p-6">
            <div className="mb-6">
              <label className="block text-sm text-gray-700 mb-2">
                Enter the Name of the Segment
              </label>
              <input
                type="text"
                value={segmentName}
                onChange={(e) => setSegmentName(e.target.value)}
                placeholder="Name of the segment"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <p className="text-sm text-gray-700 mb-4">
              To save your segment, you need to add the schemas to build the query
            </p>

            {selectedSchemas.length > 0 && (
              <div className="bg-blue-50 border-2 border-blue-200 rounded p-4 mb-4">
                {selectedSchemas.map((schema, index) => (
                  <div key={index} className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0"></div>
                    <div className="flex-1 relative">
                      <select
                        value={schema.value}
                        onChange={(e) => handleSchemaChange(index, e.target.value)}
                        className="w-full px-3 py-2 pr-10 border border-gray-300 rounded bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                      >
                        <option value={schema.value}>{schema.label}</option>
                        {getAvailableOptionsForDropdown(index).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                        size={20}
                      />
                    </div>
                    <button
                      onClick={() => handleRemoveSchema(index)}
                      className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ))}
              </div>
            )}

          
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-gray-300 flex-shrink-0"></div>
              <div className="flex-1 relative">
                <select
                  value={currentSelection}
                  onChange={(e) => setCurrentSelection(e.target.value)}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                >
                  <option value="">Add schema to segment</option>
                  {getAvailableOptions().map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={20}
                />
              </div>
            </div>

            <button
              onClick={handleAddSchema}
              disabled={!currentSelection}
              className="text-teal-600 hover:text-teal-700 text-sm font-medium flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={16} />
              Add new schema
            </button>
          </div>

          <div className="border-t px-6 py-4 flex justify-start gap-3">
            <button
              onClick={handleSaveSegment}
              disabled={!segmentName || selectedSchemas.length === 0}
              className="px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Save the Segment
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 text-red-500 hover:text-red-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/20 z-40"
          onClick={onClose}
        ></div>
      )}
    </>
  );
}
