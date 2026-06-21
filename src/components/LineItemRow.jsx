import React from 'react';

const LineItemRow = ({ item, catalog, onChange, onRemove, error }) => {
  return (
    <div
      className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl space-y-3 relative group"
    >
      <div className="flex gap-3 items-start">
        <div className="flex-1 space-y-3">
          <input
            placeholder="Description"
            list={`service-catalog-${item.id}`}
            value={item.description}
            onChange={(e) => onChange(item.id, 'description', e.target.value)}
            autoComplete="off"
            className={`w-full px-3 py-2 rounded-lg border bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white ${
              error
                ? 'border-error-red ring-1 ring-error-red'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          />
          {error && (
            <p className="text-[10px] text-error-red font-bold mt-1 ml-1">
              {error}
            </p>
          )}
          <datalist id={`service-catalog-${item.id}`}>
            {catalog.map((catItem, idx) => (
              <option key={idx} value={catItem.name} />
            ))}
          </datalist>

          <div className="flex gap-3">
            <div className="w-20">
              <label
                htmlFor={`qty-${item.id}`}
                className="text-[10px] text-gray-500 uppercase font-bold mb-1 block"
              >
                Qty
              </label>
              <input
                id={`qty-${item.id}`}
                type="number"
                value={item.quantity}
                onChange={(e) => onChange(item.id, 'quantity', e.target.value)}
                autoComplete="off"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white text-center"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor={`price-${item.id}`}
                className="text-[10px] text-gray-500 uppercase font-bold mb-1 block"
              >
                Unit Price
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>
                <input
                  id={`price-${item.id}`}
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) => onChange(item.id, 'unitPrice', e.target.value)}
                  autoComplete="off"
                  className="w-full pl-6 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white"
                />
              </div>
            </div>
            <div className="w-24 text-right">
              <span className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">
                Total
              </span>
              <p className="py-2 font-bold text-gray-900 dark:text-white">
                $
                {(
                  (parseFloat(item.quantity) || 0) * (parseFloat(item.unitPrice) || 0)
                ).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
        {onRemove && (
          <button
            onClick={() => onRemove(item.id)}
            className="p-2 -mr-2 rounded-lg text-gray-400 hover:text-error-red hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors self-start mt-1"
            title="Remove Item"
          >
            <span className="material-symbols-outlined text-xl">delete</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default LineItemRow;
