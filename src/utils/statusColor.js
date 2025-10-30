export const getStatusColor = (status) => {
  switch (status) {
    case 'WaitingForPayment':
      return 'bg-warning text-dark' // Yellow
    case 'Paid':
      return 'bg-success' // Green
    case 'Preparing':
      return 'bg-primary' // Blue
    case 'Delivering':
      return 'bg-info' // Light blue
    case 'Completed':
      return 'bg-success' // Green
    case 'Cancelled':
      return 'bg-danger' // Red
    default:
      return 'bg-secondary' // Gray (unknown)
  }
}
