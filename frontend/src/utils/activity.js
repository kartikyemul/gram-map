export function buildActivity(requests) {
  return requests.slice(0, 5).map((request) => ({
    id: request.id,
    text: request.type + " request for plot " + request.plotId + " (" + request.status.toLowerCase() + ")",
    village: request.village,
    time: request.date,
  }));
}
