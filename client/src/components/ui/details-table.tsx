import React from "react";

type Row = { label: string; value: React.ReactNode };

export const DetailsTable: React.FC<{ rows: Row[] }> = ({ rows }) => {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="border-b px-4 py-3 text-sm font-semibold">Details</div>
      <dl className="divide-y text-sm">
        {rows.map((r) => (
          <div key={String(r.label)} className="grid grid-cols-12 px-4 py-3">
            <dt className="col-span-12 md:col-span-3 text-gray-500">{r.label}</dt>
            <dd className="col-span-12 md:col-span-9 text-gray-900">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};