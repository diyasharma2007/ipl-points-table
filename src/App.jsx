import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {

    async function fetchData() {

      try {

        let response = await fetch(
          "https://my-json-server.typicode.com/FreSauce/json-ipl/data"
        );

        if (!response.ok) {
          throw new Error("API is unavailable");
        }

        let data = await response.json();

        setTeams(data);
        setMessage("Data fetched from the original API");

      } catch (error) {

        console.log("Original API failed. Loading backup data.");

        try {

          let response = await fetch("/ipl-data.json");

          if (!response.ok) {
            throw new Error("Backup data could not be loaded");
          }

          let data = await response.json();

          setTeams(data);
          setMessage("Showing backup data because the original API is unavailable.");

        } catch (backupError) {

          setMessage("Unable to load IPL data.");

        }

      } finally {

        setLoading(false);

      }
    }

    fetchData();

  }, []);

  const sortedTeams = [...teams].sort(
    (a, b) => Number(a.NRR) - Number(b.NRR)
  );

  if (loading) {
    return <h2>Loading IPL Points Table...</h2>;
  }

  return (

    <div className="container">

      <h1>IPL Season 2022 Points Table</h1>

      <p className="message">{message}</p>

      <table>

        <thead>
          <tr>
            <th>No.</th>
            <th>Team</th>
            <th>Matches</th>
            <th>Won</th>
            <th>Lost</th>
            <th>Tied</th>
            <th>NRR</th>
            <th>Points</th>
          </tr>
        </thead>

        <tbody>

          {sortedTeams.map((team, index) => (

            <tr key={team.No ?? index}>

              <td>{team.No}</td>
              <td>{team.Team}</td>
              <td>{team.Matches}</td>
              <td>{team.Won}</td>
              <td>{team.Lost}</td>
              <td>{team.Tied}</td>
              <td>{Number(team.NRR).toFixed(3)}</td>
              <td>{team.Points}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default App;