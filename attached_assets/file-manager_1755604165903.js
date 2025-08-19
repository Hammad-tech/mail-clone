import Layout from '../components/Layout';

/**
 * File manager page.
 *
 * Provides a two‑column layout with import sources on the left and a
 * searchable, filterable file list on the right. When no files have been
 * uploaded the main panel displays a friendly placeholder.
 */
export default function FileManager() {
  const importSources = [
    'URL',
    'My device',
    'Google Drive',
    'Tenor',
    'Iconfinder'
  ];
  const fileFilters = [
    { label: 'All', count: 0 },
    { label: 'Images', count: 0 },
    { label: 'Files', count: 0 }
  ];
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">File manager</h1>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left sidebar */}
        <aside className="w-full lg:w-64 bg-gray-800 rounded-lg p-4">
          <h2 className="text-sm font-semibold mb-3">Import from</h2>
          <ul className="space-y-2 mb-6">
            {importSources.map((source) => (
              <li key={source} className="text-sm text-gray-200 hover:text-brand cursor-pointer">
                {source}
              </li>
            ))}
          </ul>
          <h2 className="text-sm font-semibold mb-3">Folders</h2>
          <button className="w-full mb-2 px-3 py-2 bg-gray-700 text-gray-200 text-sm rounded-md hover:bg-gray-600">New folder</button>
          <ul className="space-y-2 mb-6">
            <li className="text-sm text-gray-200">All (0)</li>
          </ul>
          <h2 className="text-sm font-semibold mb-3">Files</h2>
          <ul className="space-y-2">
            {fileFilters.map(({ label, count }) => (
              <li key={label} className="text-sm text-gray-200 hover:text-brand cursor-pointer flex justify-between">
                <span>{label}</span>
                <span className="text-xs text-gray-400">{count}</span>
              </li>
            ))}
          </ul>
        </aside>
        {/* Main panel */}
        <div className="flex-1 bg-gray-800 rounded-lg p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <input
              type="text"
              placeholder="Search files..."
              className="flex-1 bg-gray-700 border border-gray-600 text-sm text-gray-200 py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand"
            />
            <button className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Upload</button>
          </div>
          <div className="flex items-center justify-center flex-col border border-gray-700 rounded-lg h-64">
            <div className="w-10 h-10 mb-3 bg-gray-700 rounded-md flex items-center justify-center">
              {/* Placeholder icon for file */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V8a2 2 0 00-.586-1.414l-4-4A2 2 0 0011 2H5zm5 0v3a1 1 0 001 1h3v8a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1h5z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-gray-300 mb-1">No files yet</p>
            <p className="text-xs text-gray-500">Upload your first image</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}