interface StorePlaceholderPageProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const StorePlaceholderPage = ({ title, description, icon }: StorePlaceholderPageProps) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-8 sm:py-12 lg:py-16">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
            <div className="text-indigo-600 scale-75 sm:scale-100">{icon}</div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">{title}</h1>
          <p className="text-base sm:text-xl text-gray-600 mb-6 sm:mb-8 px-4">{description}</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Coming Soon
          </div>
        </div>
      </div>
    </div>
  );
};

