import React, { useState } from 'react';

const DealsTable = () => {
  const [deals] = useState([
    {
      id: 1,
      productName: 'hot dog',
      productImage: '/public/productImages/hot1.png',
      location: 'mourouj',
      dateTime: '12.09.2019 - 12.53 PM',
      piece: 423,
      amount: 534295,
      status: 'Delivered'
    },
    // You can add more deals data here
  ]);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US').format(amount);
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'status-delivered';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-default';
    }
  };

  return (
    <div className="deals-table-container">
      <div className="table-header">
        <h3>Deals Details</h3>
        <select className="table-period">
          <option value="october">October</option>
          <option value="november">November</option>
          <option value="december">December</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table className="deals-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Location</th>
              <th>Date - Time</th>
              <th>Piece</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal) => (
              <tr key={deal.id}>
                <td className="product-cell">
                  <div className="product-info">
                    <img 
                      src={deal.productImage} 
                      alt={deal.productName}
                      className="product-image"
                      onError={(e) => {
                        e.target.src = '/public/productImages/burger.png';
                      }}
                    />
                    <span className="product-name">{deal.productName}</span>
                  </div>
                </td>
                <td className="location-cell">{deal.location}</td>
                <td className="datetime-cell">{deal.dateTime}</td>
                <td className="piece-cell">{deal.piece}</td>
                <td className="amount-cell">{formatAmount(deal.amount)}</td>
                <td className="status-cell">
                  <span className={`status-badge ${getStatusClass(deal.status)}`}>
                    {deal.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {deals.length === 0 && (
          <div className="no-data">
            <p>No deals data available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DealsTable;