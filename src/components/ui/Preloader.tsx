const Preloader = () => {
  return (
    // Pełnoekranowy overlay, bardzo ciemny, lekko przezroczysty
    <div className="fixed inset-0 bg-dark/90 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div className="relative">
        {/* Ciemny pierścień tła */}
        <div className="w-16 h-16 border-4 border-gray rounded-full"></div>
        {/* Rotujący fioletowy segment */}
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="mt-6 text-gray-300 text-sm font-medium tracking-wide">
        Loading your session...
      </p>
    </div>
  );
};

export default Preloader;
