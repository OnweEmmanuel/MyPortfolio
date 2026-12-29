// An announcement shows once, then stays away until there's a newer one.
export const shouldShow = (latestId, dismissedId) => latestId !== null && latestId !== dismissedId;
