/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { FiColumns } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

function TableColumnCustomizer({ columns, visibleColumns, onChange }) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
        aria-expanded={open}
      >
        <FiColumns size={16} />
        {t("table.columns")}
      </button>
      {open && (
        <div className="absolute left-0 z-20 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-3 shadow-lg">
          {columns.map((column) => (
            <label
              key={column.id}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              <input
                type="checkbox"
                checked={visibleColumns.includes(column.id)}
                onChange={() => onChange(column.id)}
                disabled={column.id === "name" || column.id === "actions"}
                className="accent-blue-600"
              />
              {t(column.label)}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export default TableColumnCustomizer;
