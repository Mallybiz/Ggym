// src/components/ClassCard.js
export function ClassCard({ cls, onBook }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <img 
        src={cls.image_url || '/default-class.jpg'} 
        alt={cls.name}
        className="w-full h-48 object-cover rounded-t-lg"
      />
      <div className="p-4">
        <h3 className="text-xl font-bold">{cls.name}</h3>
        <p className="text-gray-600">Trainer: {cls.trainer_name}</p>
        <p className="text-gray-600">Time: {cls.time}</p>
        <p className="text-gray-600">
          Slots: {cls.available_slots}/{cls.total_slots}
        </p>
        <button
          onClick={() => onBook(cls)}
          disabled={cls.available_slots <= 0}
          className={`mt-2 w-full py-2 rounded-md ${
            cls.available_slots > 0 
              ? 'bg-blue-600 hover:bg-blue-700 text-white' 
              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
          }`}
        >
          {cls.available_slots > 0 ? 'Book Now' : 'Fully Booked'}
        </button>
      </div>
    </div>
  )
}