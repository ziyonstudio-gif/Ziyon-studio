interface QuotePageTestProps {
  onPageChange?: (page: string) => void;
}

export function QuotePageTest({ onPageChange }: QuotePageTestProps) {
  console.log("QuotePageTest: Component rendered successfully!");
  
  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          🎯 Quote Page Test - Working!
        </h1>
        
        <div className="bg-green-100 border border-green-300 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-green-800 mb-4">
            ✅ Navigation Success!
          </h2>
          <p className="text-green-700">
            If you can see this page, the navigation is working correctly. 
            The issue might be with the main QuotePage component.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => onPageChange?.('home')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            ← Back to Home
          </button>
          
          <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Debug Info:</h3>
            <ul className="text-yellow-700 space-y-1">
              <li>• QuotePage navigation is functional</li>
              <li>• Check browser console for additional logs</li>
              <li>• Main QuotePage component may have rendering issues</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}