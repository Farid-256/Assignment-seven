import React, { use, useState } from 'react';
import Ticket from '../Ticket/Ticket';
import { toast } from 'react-toastify';

const AllTickets = ({ fetchData, hundleTicketClick, hundleCompliteCount }) => {
  // ✅ Fetch data once and store in state (so it can update)
  const initialTickets = use(fetchData);
  const [allTickets, setAllTickets] = useState(initialTickets);
  const [clickCards, setClickCards] = useState([]);
  const [resolvedCards, setResolvedCards] = useState([]);

  // ✅ When a ticket is added to task status
  const hundleClickCards = (ticket) => {
    if (!clickCards.find((t) => t.id === ticket.id)) {
      setClickCards([...clickCards, ticket]);
    }
  };

  // ✅ When a ticket is completed
  const hundleComplite = (ticket) => {
    // Remove from in-progress (Task Status)
    const remaining = clickCards.filter((t) => t.id !== ticket.id);
    setClickCards(remaining);

    // ✅ Remove from main ticket list
    setAllTickets(allTickets.filter((t) => t.id !== ticket.id));

    // ✅ Add to resolved list
    setResolvedCards([...resolvedCards, { ...ticket, status: 'Resolved' }]);

    // ✅ Update banner counts
    hundleCompliteCount();

    // ✅ Toast message
    toast.success(`"${ticket.title}" moved to Resolved ✅`);
  };

  return (
    <div className="bg-gray-100 px-20 mx-auto p-5">
      <div className="py-5">
        <h1 className="text-xl font-bold">Customer Tickets</h1>
      </div>

      <div className="flex justify-between gap-2">
        {/* ===== All Customer Tickets ===== */}
        <div className="w-[75%] grid grid-cols-2 gap-4">
          {allTickets.map((ticket) => (
            <Ticket
              key={ticket.id}
              ticket={ticket}
              hundleTicketClick={hundleTicketClick}
              hundleClickCards={hundleClickCards}
            ></Ticket>
          ))}
        </div>

        {/* ===== Sidebar ===== */}
        <div className="bg-white w-[22%] rounded-lg p-3">
          {/* Task Status */}
          <aside className="border-b border-yellow-400 py-3">
            <h1 className="font-bold mb-2">Task Status</h1>
            <h5 className="text-xs mb-3 text-gray-400">
              Select a ticket to add to Task Status
            </h5>
            <ol className="space-y-2">
              {clickCards.map((ticket) => (
                <li
                  key={ticket.id}
                  className="flex justify-between items-center bg-gray-300 p-2 py-1 border-2 border-yellow-500 rounded-xl"
                >
                  <span className="text-sm">{ticket.title}</span>
                  <button
                    onClick={() => hundleComplite(ticket)}
                    className="bg-green-800 px-6 py-1 rounded-xl w-full hover:bg-green-600 text-white hover:text-yellow-200"
                  >
                    Complete
                  </button>
                </li>
              ))}
            </ol>
          </aside>

          {/* Resolved Tasks */}
          <aside className="mt-5">
            <h1 className="font-bold mb-2">Resolved Task</h1>
            {resolvedCards.length === 0 ? (
              <h1 className="text-sm text-gray-400">No resolved tasks yet</h1>
            ) : (
              <ul className="space-y-1 bg-gray-300 px-2 py-1 rounded-xl border-2 border-yellow-500">
                {resolvedCards.map((ticket) => (
                  <li key={ticket.id}>{ticket.title}</li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

export default AllTickets;
