import React from 'react';

export function Checkbox({ id, checked, onCheckedChange, ...props }) {
  return (
    <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500"
        {...props}
      />
    </div>
  );
}

export default Checkbox;