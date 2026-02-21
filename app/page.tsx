import Image from "next/image";

export default function Home() {
  const sampleData = [ 
    { 
      "id": 1, 
      "amount": 5000, 
      "type": "credit", 
      "status": "success", 
      "date": "2026-02-15" 
    }, 
    { 
      "id": 2, 
      "amount": 2000, 
      "type": "debit", 
      "status": "failed", 
      "date": "2026-02-16" 
    }, 
    { 
      "id": 3, 
      "amount": 12000, 
      "type": "credit", 
      "status": "success", 
      "date": "2026-02-17" 
    } 
  ]

  return (
    <div className="">
      <header className="border-b-black bg-gray-600 h-20">
        <p className="text-2xl text-white font-inter pt-6 px-6 font-semibold">Wragby Transaction Dashboard</p>
      </header>

      <div className="flex justify-center p-40 items-center mx-40">
        <table>
          <thead className="bg-gray-200 py-2 grid grid-cols-5 gap-10">
            <th>ID</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Status</th>
            <th>Date</th>
          </thead>
          <tbody>
            {sampleData.map((i, data) => 
            <div key={data} className="bg-gray-100 grid space-y-4 pt-6 pr-6 grid-cols-5 gap-10">
            <th>{i.id}</th>
            <th>{i.amount}</th>
            <th>{i.type}</th>
            <th>{i.status}</th>
            <th>{i.date}</th>
            </div>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
