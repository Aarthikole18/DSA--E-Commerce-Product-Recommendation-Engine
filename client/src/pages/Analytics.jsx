function Analytics() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Analytics Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="shadow p-5 rounded">
          Total Products
          <h2 className="text-2xl font-bold">150</h2>
        </div>

        <div className="shadow p-5 rounded">
          Categories
          <h2 className="text-2xl font-bold">12</h2>
        </div>

        <div className="shadow p-5 rounded">
          Avg Rating
          <h2 className="text-2xl font-bold">4.6</h2>
        </div>

        <div className="shadow p-5 rounded">
          Recommendations
          <h2 className="text-2xl font-bold">95%</h2>
        </div>
      </div>
    </div>
  );
}

export default Analytics;