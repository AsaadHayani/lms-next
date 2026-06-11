const Error = () => (
  <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
    <div className="text-center bg-red-100 text-red-600 rounded-md text-lg px-4 py-3">
      <span>Something went wrong!</span>
      <span
        onClick={() => window.location.reload()}
        className="font-bold cursor-pointer"
      >
        {" "}
        Reload page
      </span>
    </div>
  </div>
);

export default Error;
