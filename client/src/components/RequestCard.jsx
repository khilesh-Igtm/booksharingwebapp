import "./RequestCard.css";

const UPLOADS_BASE_URL = import.meta.env.VITE_UPLOADS_BASE_URL;

const RequestCard = ({ request, type, onStatusUpdate }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "status-pending";
      case "accepted":
        return "status-accepted";
      case "declined":
        return "status-declined";
      default:
        return "";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleStatusChange = (status) => {
    onStatusUpdate(request._id, status);
  };

  return (
    <div className="request-card">
      <div className="request-book-info">
        <div className="request-book-image">
          <img
            src={`${UPLOADS_BASE_URL}/${request.book.image}`}
            alt={request.book.title}
            onError={(e) => {
              e.target.src =
                "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300";
            }}
          />
        </div>
        <div className="request-book-details">
          <h3>{request.book.title}</h3>
          <p>by {request.book.author}</p>
          <span className={`status-badge ${getStatusClass(request.status)}`}>
            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
          </span>
        </div>
      </div>

      <div className="request-details">
        <div className="request-user">
          {type === "received" ? (
            <p>
              <strong>Requested by:</strong> {request.requester.name}
            </p>
          ) : (
            <p>
              <strong>Owner:</strong> {request.owner.name}
            </p>
          )}
        </div>

        {request.message && (
          <div className="request-message">
            <p>
              <strong>Message:</strong>
            </p>
            <p className="message-text">{request.message}</p>
          </div>
        )}

        <div className="request-date">
          <p>Requested on: {formatDate(request.createdAt)}</p>
        </div>

        {type === "received" && request.status === "pending" && (
          <div className="request-actions">
            <button
              className="accept-btn"
              onClick={() => handleStatusChange("accepted")}
            >
              Accept
            </button>
            <button
              className="decline-btn"
              onClick={() => handleStatusChange("declined")}
            >
              Decline
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestCard;
