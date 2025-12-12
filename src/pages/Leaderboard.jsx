import { useEffect, useState } from "react";

const Leaderboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("leaderboard")) || [];
    setData(stored);
  }, []);

  const clearLeaderboard = () => {
    localStorage.removeItem("leaderboard");
    setData([]);
  };
  return (
    <div className="container text-center py-5">
      <h2 className="fw-bold mb-4">🏆 Leaderboard</h2>
      {data.length === 0 ? (
        <p className="text-muted">No data found</p>
      ) : (
        <>
          <table className="table table-striped shadow">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.score}</td>
                  <td>{item.percentage}</td>
                  <td>{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            className="btn btn-danger mt-3"
            onClick={() => clearLeaderboard()}
          >
            Clear Leaderboard
          </button>
        </>
      )}
    </div>
  );
};

export default Leaderboard;
