export default function EventDetails({ event }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{event.name}</h1>
      <div className="space-y-3 text-gray-700">
        <p className="flex items-center gap-2">
          <span className="text-xl">📅</span>
          <span>{new Date(event.date).toLocaleDateString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
          })}</span>
        </p>
        <p className="flex items-center gap-2">
          <span className="text-xl">📍</span>
          <span>{event.venue}</span>
        </p>
      </div>
      {event.description && (
        <p className="mt-4 text-gray-600 border-t pt-4">{event.description}</p>
      )}
    </div>
  );
}
